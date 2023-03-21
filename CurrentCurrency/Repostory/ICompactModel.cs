namespace CurrentCurrency.Repostory
{

    public interface ICompactModel : IModel
    {
        string SelectQuery { get; }
    }
}
