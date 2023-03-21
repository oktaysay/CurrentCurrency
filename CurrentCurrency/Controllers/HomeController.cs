using Amazon.Runtime.Internal;
using CurrentCurrency.Models;
using CurrentCurrency.Repostory;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Web.Mvc;
using System.Xml;
using System;
using System.Collections.Generic;
using System.Data;
using System.Web;
using HttpPostAttribute = Microsoft.AspNetCore.Mvc.HttpPostAttribute;
using JsonResult = Microsoft.AspNetCore.Mvc.JsonResult;
using Controller = Microsoft.AspNetCore.Mvc.Controller;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Data.SqlClient;
using Tavis.UriTemplates;
using Microsoft.Graph.Models;
using ParameterCollection = CurrentCurrency.Repostory.ParameterCollection;
using System.Data.Entity.Core.Common.CommandTrees.ExpressionBuilder;
using Message = CurrentCurrency.Models.Message;
using Newtonsoft.Json.Linq;

namespace CurrentCurrency.Controllers
{
    public class HomeController : Controller
    {

        CurrencyRepostory _repo;

        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger) 
        {
            _logger = logger;
            _repo = new CurrencyRepostory();
        }

        public IActionResult Index()
        {
            var model = _repo.getCurrency();
            return View(model);
        }

        public IActionResult Privacy()
        {
            return View();
        }
     
        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
        [HttpPost]
        public JsonResult GetAllCurrencyData()
        {
            var data = _repo.getCurrency();
            return Json(data);
        }
        [HttpPost]
        public JsonResult InsertCurrency()
        {

            if (_repo.CheckExist()==0)
            {
                var now = DateTime.Now.Date;
               var model = GetCurrency();

                var curencies = new[] { "USD", "EUR", "GBP", "CNY" };
               var succeed = _repo.InsertRate(_repo.getMaxKey(), now, curencies.ToArray(), model);


                return Json(new ResultBase() { Succeed = succeed.Status, Message = succeed.Content });

            }
            return Json(new ResultBase() { Succeed = false, Message = "Veriler Güncel" });
        }

        public CurrencyModel GetCurrency()
        {
            var model = new CurrencyModel();

            var currencyNode = "Tarih_Date/Currency[@Kod='{0}']";
            try
            {
                var xmlDocument = new XmlDocument();
                xmlDocument.Load("https://www.tcmb.gov.tr/kurlar/today.xml");
                {
                     model = new CurrencyModel
                    {
                        ForexBuyingUSD = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexBuying", "USD")).InnerText.Replace('.', ',')),
                        ForexBuyingEUR = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexBuying", "EUR")).InnerText.Replace('.', ',')),
                        ForexBuyingGBP = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexBuying", "GBP")).InnerText.Replace('.', ',')),
                        ForexBuyingCNY = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexBuying", "CNY")).InnerText.Replace('.', ',')),

                         ForexSellingUSD = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexSelling", "USD")).InnerText.Replace('.', ',')),
                         ForexSellingEUR = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexSelling", "EUR")).InnerText.Replace('.', ',')),
                         ForexSellingGBP = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexSelling", "GBP")).InnerText.Replace('.', ',')),
                         ForexSellingCNY = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/ForexSelling", "CNY")).InnerText.Replace('.', ',')),

                         BanknoteBuyingUSD = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteBuying", "USD")).InnerText.Replace('.', ',')),
                         BanknoteBuyingEUR = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteBuying", "EUR")).InnerText.Replace('.', ',')),
                         BanknoteBuyingGBP = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteBuying", "GBP")).InnerText.Replace('.', ',')),
                         BanknoteBuyingCNY = xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteBuying", "CNY")).InnerText == "" ? 0
                        : Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteBuying", "CNY")).InnerText.Replace('.', ',')),

                         BanknoteSellingUSD = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteSelling", "USD")).InnerText.Replace('.', ',')),
                         BanknoteSellingEUR = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteSelling", "EUR")).InnerText.Replace('.', ',')),
                         BanknoteSellingGBP = Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteSelling", "GBP")).InnerText.Replace('.', ',')),
                         BanknoteSellingCNY = xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteSelling", "CNY")).InnerText == "" ? 0 :
                        Convert.ToDecimal(xmlDocument.SelectSingleNode(string.Format(currencyNode + "/BanknoteSelling", "CNY")).InnerText.Replace('.', ','))
                     };
                    return model;
                }
            }
            catch (Exception ex)
            {
                ex.Message.ToString();
            }
            return null;

        }

    }

}