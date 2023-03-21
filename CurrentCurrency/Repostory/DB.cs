using System.Data.Common;
using System.Data.SqlClient;
using System.Data;
using System.Text;
using ConfigurationManager = System.Configuration.ConfigurationManager;
using Segment.Model;
using WebGrease;
using System.Data.Odbc;
using System.Data.OleDb;
using Oracle.ManagedDataAccess.Client;
using OpenQA.Selenium;

namespace CurrentCurrency.Repostory
{

    public class DB : IDisposable
    {
        private const string Sid = "DefaultConnection";

        private DbProviderFactory _factory;

        public DbConnection Connection { get; private set; }

        public DbCommand Command { get; private set; }

        public bool HandleErrors { get; set; }

        public string LastError { get; private set; }

        public bool LogErrors { get; set; }

        public void Dispose()
        {
            if (Connection != null && Connection.State != 0)
            {
                Connection.Close();
            }

            GC.SuppressFinalize(this);
        }

        public void CreateDBObjects(string connectionString, Providers provider)
        {
            switch (provider)
            {
                case Providers.SqlServer:
                    _factory = SqlClientFactory.Instance;
                    break;
                case Providers.Oracle:
                    _factory = OracleClientFactory.Instance;
                    break;
                case Providers.OleDB:
                    _factory = OleDbFactory.Instance;
                    break;
                case Providers.ODBC:
                    _factory = OdbcFactory.Instance;
                    break;
                case Providers.ConfigDefined:
                    {
                        string providerName = ConfigurationManager.ConnectionStrings["DefaultConnection"].ProviderName;
                        _factory = DbProviderFactories.GetFactory(providerName);
                        break;
                    }
            }

            Connection = _factory.CreateConnection();
            if (Connection != null)
            {
                Connection.ConnectionString = connectionString;
                Command = _factory.CreateCommand();
                if (Command != null)
                {
                    Command.Connection = Connection;
                }
            }
        }

        public void CreateDBObjects(string userId, string password)
        {
            CreateDBObjects(new SqlConnectionStringBuilder(ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString)
            {
                UserID = userId,
                Password = password
            }.ToString(), Providers.ConfigDefined);
        }

        public void HandleExceptions(Exception exception, string sqlText = null, object parameters = null)
        {
            StringBuilder stringBuilder = new StringBuilder();
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.AppendLine("Message :");
            stringBuilder.Append(exception.Message);
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.AppendLine("Sql :");
            stringBuilder.Append(sqlText ?? Command.CommandText);
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.AppendLine("Parameters");
            stringBuilder.Append(parameters?.ToString());
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.AppendLine("Source");
            stringBuilder.Append(exception.Source);
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append("----------------------------------");
            if (HandleErrors)
            {
                LastError = exception.Message;
                return;
            }

            throw exception;
        }

        internal void EnsureConnectionOpen()
        {
            int num = 3;
            if (Connection.State != ConnectionState.Open)
            {
                while (num >= 0 && Connection.State != ConnectionState.Open)
                {
                    Connection.Open();
                    num--;
                }
            }
        }

        public void EnsureConnectionClosed()
        {
            if (Connection.State == ConnectionState.Open)
            {
                Connection.Close();
            }
        }

        public DB(Providers provider)
            : this("Server=OKTAYIDA\\SQLEXPRESS; Database=local; Trusted_Connection=True; MultipleActiveResultSets=true;Integrated Security=true", provider)
        {
        }

        public DB(string connectionstring)
            : this(connectionstring, Providers.SqlServer)
        {
        }

        public DB()
            : this("Server=OKTAYIDA\\SQLEXPRESS; Database=local; Trusted_Connection=rTue; MultipleActiveResultSets=true;Integrated Security=true", Providers.SqlServer)
        {
        }

        public DB(string userId, string password)
            : this(new SqlConnectionStringBuilder("Server=OKTAYIDA\\SQLEXPRESS; Database=local; Trusted_Connection=True; MultipleActiveResultSets=true;Integrated Security=true")
            {
                UserID = userId,
                Password = password
            }.ToString(), Providers.SqlServer)
        {
        }

        public DB(string connectionString, Providers provider)
        {
            CreateDBObjects(connectionString, provider);
        }

        public int AddParameter(string name, object value)
        {
            DbParameter dbParameter = _factory.CreateParameter();
            if (dbParameter == null)
            {
                return -1;
            }

            dbParameter.ParameterName = name;
            dbParameter.Value = value;
            return Command.Parameters.Add(dbParameter);
        }

        public int AddParameter(DbParameter parameter)
        {
            return Command.Parameters.Add(parameter);
        }

        public void ClearParameters()
        {
            Command.Parameters.Clear();
        }

        private void beginTransaction()
        {
            if (Connection.State == ConnectionState.Closed)
            {
                Connection.Open();
            }

            Command.Transaction = Connection.BeginTransaction();
        }

        private void commitTransaction()
        {
            Command.Transaction.Commit();
            Connection.Close();
        }

        private void rollbackTransaction()
        {
            Command.Transaction.Rollback();
            Connection.Close();
        }

        public int ExecuteNonQuery(string query, CommandType commandtype, ConnectionState connectionstate)
        {
            Command.CommandText = query;
            Command.CommandType = commandtype;
            int result = -1;
            try
            {
                if (Connection.State == ConnectionState.Closed)
                {
                    Connection.Open();
                }

                result = Command.ExecuteNonQuery();
                return result;
            }
            catch (Exception exception)
            {
                HandleExceptions(exception);
                return result;
            }
            finally
            {
                Command.Parameters.Clear();
                if (Connection.State == ConnectionState.Open)
                {
                    Dispose();
                }
            }
        }

        public int ExecuteNonQuery(string query)
        {
            return ExecuteNonQuery(query, CommandType.Text, ConnectionState.Open);
        }

        public int ExecuteNonQuery(string query, CommandType commandtype)
        {
            return ExecuteNonQuery(query, commandtype, ConnectionState.Open);
        }

        public int ExecuteNonQuery(string query, ConnectionState connectionstate)
        {
            return ExecuteNonQuery(query, CommandType.Text, connectionstate);
        }

        public object ExecuteScaler(string query, CommandType commandtype, ConnectionState connectionstate)
        {
            Command.CommandText = query;
            Command.CommandType = commandtype;
            object result = null;
            try
            {
                if (Connection.State == ConnectionState.Closed)
                {
                    Connection.Open();
                }

                result = Command.ExecuteScalar();
                return result;
            }
            catch (Exception exception)
            {
                HandleExceptions(exception);
                return result;
            }
            finally
            {
                Command.Parameters.Clear();
                if (Connection.State == ConnectionState.Open)
                {
                    Dispose();
                }
            }
        }

        public object ExecuteScaler(string query)
        {
            return ExecuteScaler(query, CommandType.Text, ConnectionState.Open);
        }

        public object ExecuteScaler(string query, CommandType commandtype)
        {
            return ExecuteScaler(query, commandtype, ConnectionState.Open);
        }

        public object ExecuteScaler(string query, ConnectionState connectionstate)
        {
            return ExecuteScaler(query, CommandType.Text, connectionstate);
        }

        public DbDataReader ExecuteReader(string query, CommandType commandtype, ConnectionState connectionstate)
        {
            Command.CommandText = query;
            Command.CommandType = commandtype;
            DbDataReader result = null;
            try
            {
                if (Connection.State == ConnectionState.Closed)
                {
                    Connection.Open();
                }

                if (connectionstate == ConnectionState.Open)
                {
                    result = Command.ExecuteReader(CommandBehavior.CloseConnection);
                }

                result = Command.ExecuteReader();
                return result;
            }
            catch (Exception exception)
            {
                HandleExceptions(exception);
                return result;
            }
            finally
            {
                Command.Parameters.Clear();
            }
        }

        public DbDataReader ExecuteReader(string query)
        {
            return ExecuteReader(query, CommandType.Text, ConnectionState.Open);
        }

        public DbDataReader ExecuteReader(string query, CommandType commandtype)
        {
            return ExecuteReader(query, commandtype, ConnectionState.Open);
        }

        public DbDataReader ExecuteReader(string query, ConnectionState connectionstate)
        {
            return ExecuteReader(query, CommandType.Text, connectionstate);
        }

        public DataTable GetDataTable(string query, CommandType commandtype, ConnectionState connectionstate)
        {
            DbDataAdapter dbDataAdapter = _factory.CreateDataAdapter();
            Command.CommandText = query;
            Command.CommandType = commandtype;
            dbDataAdapter.SelectCommand = Command;
            dbDataAdapter.ReturnProviderSpecificTypes = true;
            DataTable dataTable = new DataTable();
            try
            {
                dbDataAdapter.Fill(dataTable);
                return dataTable;
            }
            catch (Exception exception)
            {
                HandleExceptions(exception);
                return dataTable;
            }
            finally
            {
                Command.Parameters.Clear();
                if (Connection.State == ConnectionState.Open)
                {
                    Dispose();
                }
            }
        }

        public DataTable GetDataTable(string query)
        {
            return GetDataTable(query, CommandType.Text, ConnectionState.Open);
        }

        public DataTable GetDataTable(string query, CommandType commandtype)
        {
            return GetDataTable(query, commandtype, ConnectionState.Open);
        }

        public DataTable GetDataTable(string query, ConnectionState connectionstate)
        {
            return GetDataTable(query, CommandType.Text, connectionstate);
        }
    }
}
