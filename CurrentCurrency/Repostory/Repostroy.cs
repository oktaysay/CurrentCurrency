using Amazon.Runtime.Internal;
using Dapper;
using Sitecore.FakeDb;
using System.ComponentModel.DataAnnotations.Schema;
using System.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace CurrentCurrency.Repostory
{
    public abstract class Repository<T, TF> : IBaseRepository<T, TF> where T : IModel where TF : IFilterParameter
    {
        private const string ReturnParameterName = "RESULT";

        private string _selectQuery;

        public DB DBO { get; private set; }


        public string SelectQuery
        {
            get
            {
                return _selectQuery.ToSqlier();
            }
            set
            {
                _selectQuery = value;
            }
        }

        public Repository()
        {
            DBO = new DB
            {
                HandleErrors = true
            };
            DefaultTypeMap.MatchNamesWithUnderscores = true;
        }

        public Repository(string userId, string password)
        {
            DBO = new DB(userId, password)
            {
                HandleErrors = true
            };
            DefaultTypeMap.MatchNamesWithUnderscores = true;
        }

        public void InitDBObjects(List<string> objects)
        {
            if (objects == null || objects.Count == 0)
            {
                return;
            }

            foreach (string @object in objects)
            {
                if (@object.ToUpper().EndsWith("_API"))
                {
                    string sql = "IFSAPP." + @object + ".INIT";
                    Execute(sql);
                }
                else
                {
                    string sql2 = "SELECT 1 FROM IFSAPP." + @object + " WHERE ROWNUM = 1";
                    SelectOne<int>(sql2);
                }
            }
        }

        public void SetDBO(string userId, string password)
        {
            DBO = new DB(userId, password)
            {
                HandleErrors = true
            };
            DefaultTypeMap.MatchNamesWithUnderscores = true;
        }

        public IEnumerable<TType> Query<TType>(string sql, object parameters = null)
        {
            try
            {
                DBO.EnsureConnectionOpen();
                return DBO.Connection.Query<TType>(sql.ToSqlier(), parameters);
            }
            catch (Exception exception)
            {
                DBO.HandleExceptions(exception, sql, parameters);
                return null;
            }
            finally
            {
                DBO.EnsureConnectionClosed();
            }
        }

        public IEnumerable<TModel> Query<TModel, TFilter>(string sql, TFilter filter)
        {
            return Query<TModel>(sql, filter);
        }

        public T First(TF filter)
        {
            return Query<T>(SelectQuery, filter).First();
        }

        public TType First<TType, TFilter>(TFilter filter)
        {
            return Query<TType>(SelectQuery, filter).First();
        }

        public virtual IEnumerable<T> Get(TF filter)
        {
            return Query<T>(SelectQuery, filter);
        }

        public IEnumerable<TModel> Get<TModel, TFilter>(TFilter filter) where TModel : ICompactModel, new() where TFilter : IFilterParameter
        {
            return Query<TModel>(new TModel().SelectQuery, filter);
        }

        public IEnumerable<T> Select(string sql, TF filter)
        {
            return Query<T>(sql, filter);
        }

        public IEnumerable<TC> Select<TC, TD>(string sql, TD filter) where TC : IModel, ICompactModel where TD : IFilterParameter
        {
            return Query<TC>(sql, filter);
        }

        public IEnumerable<TModel> Select<TModel>(string sql, object filter = null)
        {
            return Query<TModel>(sql, filter);
        }

        public IEnumerable<TModel> Select<TModel>(object filter = null) where TModel : ICompactModel, new()
        {
            return Query<TModel>(new TModel().SelectQuery, filter);
        }

        public TModel SelectOne<TModel>(string sql, object filter = null)
        {
            return Query<TModel>(sql.ToSqlier(), filter).FirstOrDefault();
        }

        public TModel SelectOne<TModel>(object filter = null) where TModel : ICompactModel, new()
        {
            return SelectOne<TModel>(new TModel().SelectQuery.ToSqlier(), filter);
        }

        public int Execute<TModel>(string procedure, TModel model)
        {
            ParameterCollection parameterCollection = new ParameterCollection();
            try
            {
                DBO.EnsureConnectionOpen();
                foreach (var item in from pi in model.GetType().GetProperties()
                                     where pi.CanRead && pi.CanWrite
                                     select new
                                     {
                                         Name = (((ColumnAttribute[])pi.GetCustomAttributes(typeof(ColumnAttribute), inherit: false)).Any() ? ((ColumnAttribute[])pi.GetCustomAttributes(typeof(ColumnAttribute), inherit: false)).First().Name : pi.Name),
                                         Value = pi.GetGetMethod().Invoke(model, null)
                                     })
                {
                    parameterCollection.Add(item.Name, item.Value);
                }

                return DBO.Connection.Execute(procedure, parameterCollection, null, null, CommandType.StoredProcedure);
            }
            catch (Exception exception)
            {
                DBO.HandleExceptions(exception, procedure, string.Concat(model, "\n\r", parameterCollection.ToParameterString()));
                return -1;
            }
            finally
            {
                DBO.EnsureConnectionClosed();
            }
        }

        public int Execute(string sql, ParameterCollection parameters = null)
        {
            try
            {
                DBO.EnsureConnectionOpen();
                return DBO.Connection.Execute(sql, parameters, null, null, CommandType.StoredProcedure);
            }
            catch (Exception exception)
            {
                DBO.HandleExceptions(exception, sql, parameters);
                return -1;
            }
            finally
            {
                DBO.EnsureConnectionClosed();
            }
        }

        public TType Execute<TType>(string functionName, ParameterCollection parameters, bool isClob = false)
        {
            if (isClob)
            {
                return SelectOne<TType>("SELECT " + functionName + "(" + parameters.ToParameterString() + ") FROM DUAL", parameters);
            }

            parameters.Add("RESULT", null, null, ParameterDirection.ReturnValue, 4000, null, null);
            Execute(functionName, parameters);
            return parameters.Get<TType>("RESULT");
        }
    }
}

