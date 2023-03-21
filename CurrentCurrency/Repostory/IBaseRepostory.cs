using Amazon.Runtime.Internal;

using System.Collections.Generic;

namespace CurrentCurrency.Repostory
{
    public interface IBaseRepository<T, F> where T : IModel where F : IFilterParameter
    {
      //  DB DBO { get; }

        string SelectQuery { get; set; }

        int Execute(string sql, ParameterCollection parameters = null);

        int Execute<Tmodel>(string procedure, Tmodel model);

        Ttype Execute<Ttype>(string functionName, ParameterCollection parameters, bool isClob = false);

        IEnumerable<Tmodel> Get<Tmodel, Tfilter>(Tfilter filter) where Tmodel : ICompactModel, new() where Tfilter : IFilterParameter;

        IEnumerable<Ttype> Query<Ttype>(string sql, object parameters = null);

        IEnumerable<Tmodel> Query<Tmodel, Tfilter>(string sql, Tfilter filter);

        IEnumerable<Tmodel> Select<Tmodel>(object filter = null) where Tmodel : ICompactModel, new();

        IEnumerable<Tmodel> Select<Tmodel>(string sql, object filter = null);

        IEnumerable<C> Select<C, D>(string sql, D filter) where C : IModel, ICompactModel where D : IFilterParameter;

        Tmodel SelectOne<Tmodel>(object filter = null) where Tmodel : ICompactModel, new();

        Tmodel SelectOne<Tmodel>(string sql, object filter = null);

        void InitDBObjects(List<string> objects);
    }
}

