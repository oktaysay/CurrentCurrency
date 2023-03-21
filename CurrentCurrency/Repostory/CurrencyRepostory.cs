using CurrentCurrency.Models;

using Message = CurrentCurrency.Models.Message;

namespace CurrentCurrency.Repostory
{
    public class CurrencyRepostory : Repository<CurrencyModel, CurrencyFilter>
    {
        public CurrencyRepostory() : base()
        {
            SelectQuery = @"select  _Key,
	_Date,
    ForexBuyingUSD,
	ForexBuyingEUR ,
	ForexBuyingGBP ,
	ForexBuyingCNY ,
	ForexSellingUSD,
	ForexSellingEUR,
	ForexSellingGBP,
	ForexSellingCNY,
	BanknoteBuyingUSD ,
	BanknoteBuyingEUR ,
	BanknoteBuyingGBP ,
	BanknoteBuyingCNY ,
	BanknoteSellingUSD ,
	BanknoteSellingEUR ,
	BanknoteSellingGBP ,
	BanknoteSellingCNY from currency order by _Key asc";
        }

        public IEnumerable<CurrencyModel> getCurrency()
        {
            var model = Select<CurrencyModel>();
            return model.ToList();
        }

        public Message InsertRate(int sequence, DateTime validDate, string[] currencyCode, CurrencyModel model)
        {
                ParameterCollection parameters = new ParameterCollection();
                parameters.Add("@_Key", sequence);
                parameters.Add("@_Date", validDate);
                if (currencyCode[0] == "USD")
                {
                    parameters.Add("@_ForexBuyingUSD", model.ForexBuyingUSD);
                    parameters.Add("@_ForexSellingUSD", model.ForexSellingUSD);
                    parameters.Add("@_BanknoteBuyingUSD", model.BanknoteBuyingUSD);
                    parameters.Add("@_BanknoteSellingUSD", model.BanknoteSellingUSD);
                }
                if (currencyCode[1] == "EUR")
                {
                    parameters.Add("@_ForexBuyingEUR", model.ForexBuyingEUR);
                    parameters.Add("@_ForexSellingEUR", model.ForexSellingEUR);
                    parameters.Add("@_BanknoteBuyingEUR", model.BanknoteBuyingEUR);
                    parameters.Add("@_BanknoteSellingEUR", model.BanknoteSellingEUR);
                }
                if (currencyCode[2] == "GBP")
                {
                    parameters.Add("@_ForexBuyingGBP", model.ForexBuyingGBP);
                    parameters.Add("@_ForexSellingGBP", model.ForexSellingGBP);
                    parameters.Add("@_BanknoteBuyingGBP", model.BanknoteBuyingGBP);
                    parameters.Add("@_BanknoteSellingGBP", model.BanknoteSellingGBP);
                }
                if (currencyCode[3] == "CNY")
                {
                    parameters.Add("@_ForexBuyingCNY", model.ForexBuyingCNY);
                    parameters.Add("@_ForexSellingCNY", model.ForexSellingCNY);
                    parameters.Add("@_BanknoteBuyingCNY", model.BanknoteBuyingCNY);
                    parameters.Add("@_BanknoteSellingCNY", model.BanknoteSellingCNY);
                }
                 Execute("NEW_CURRENCY", parameters); 
            if (string.IsNullOrEmpty(DBO.LastError))
            {
                return new Message { Status = true, Content = "Kayıt başarıyla oluşturuldu" };
            }
            return new Message { Status = false, Content = DBO.LastError };
        
        }

        public int CheckExist()
        {
             var count = SelectOne<int>(@"SELECT COUNT(_Key) COUNT FROM currency x WHERE convert(date,x._Date) = convert(date,GETDATE())");
            return count;
        }

        public int getMaxKey()
        {
            return SelectOne<int>("select isnull(max(_key),0) +1  from currency");
        }


    }
}
