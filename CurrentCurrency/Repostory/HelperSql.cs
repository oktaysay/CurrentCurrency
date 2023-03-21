
    using Microsoft.Graph.Models;
    using Microsoft.Kiota.Abstractions;
    using Microsoft.VisualStudio.TestTools.UnitTesting;
    using System;
    using System.Collections.Generic;
    using System.Data;
    using System.Data.Entity.Core.Common.CommandTrees.ExpressionBuilder;
    using System.Data.SqlClient;
    using System.Drawing;
    using System.Linq;
    using System.Text;
    using System.Threading.Tasks;
    using static System.Net.Mime.MediaTypeNames;
    using Tavis.UriTemplates;

namespace CurrentCurrency.Repostory
{
    public class HelperSQL
        {

            public static SqlConnection mySqlCon;

            public static void VeritabaninaBaglan(string Connection)
            {
                if (mySqlCon == null)
                {
                    try
                    {
                        mySqlCon = new SqlConnection(System.Configuration.ConfigurationManager.AppSettings[Connection].ToString());
                        mySqlCon.Open();

                    }
                    catch (SqlException ex)
                    {
                        //Genel.LocalHataYaz("vbaglan-1", ex.Source,  ex.Message);
                        mySqlCon = null;
                    }
                }
                else if (mySqlCon.State != ConnectionState.Open)
                {
                    try
                    {
                        mySqlCon.Open();
                    }
                    catch (SqlException ex)
                    {
                        //Genel.LocalHataYaz("vbaglan-2", ex.Source, ex.Message);
                        mySqlCon = null;
                    }
                }
            }

            private static SqlCommand GetCommand(string CmdText, SqlParameter[] Parameters)
            { //kontrol edilmeli ??
              //VeritabaninaBaglan();
              //if (mySqlCon == null)
              //    return null;


                SqlCommand cmd = new SqlCommand();
                cmd.CommandText = CmdText;

                if (CmdText.ToUpper().Trim().StartsWith("SP") == true)
                    cmd.CommandType = CommandType.StoredProcedure;

                if (Parameters != null)
                {
                    cmd.Parameters.AddRange(Parameters);
                }
                return cmd;
            }

            internal static SqlDataAdapter GetAdapter(string cmdText, SqlParameter[] Parameters, string Connection)
            {
                //VeritabaninaBaglan();
                //if (mySqlCon == null)
                //{
                //    VeritabaninaBaglan();
                //    if (mySqlCon == null)
                //        return null;
                //}

                SqlConnection SQLTemp = new SqlConnection(System.Configuration.ConfigurationManager.AppSettings[Connection].ToString());
                try
                {

                    if (SQLTemp.State != ConnectionState.Open)
                        SQLTemp.Open();

                    SqlCommand cmd = GetCommand(cmdText, Parameters);
                    cmd.Connection = SQLTemp;
                    SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                    //cmd.Connection.Close();
                    if (SQLTemp.State != ConnectionState.Closed)
                        SQLTemp.Close();
                    cmd.Dispose();
                    SQLTemp.Dispose();
                    return adapter;
                }
                catch (Exception exp)
                {
                    //Genel.BilgiYaz("Mako", "SQL(Getadapter)", "" + exp.Message, 2);
                    return null;
                }

            }

            internal static int GetNonQuery(string CmdText, SqlParameter[] Parameters, string Connection)
            {
                //VeritabaninaBaglan();
                //if (mySqlCon == null)
                //    return -2;

                SqlConnection SQLTemp = new SqlConnection(System.Configuration.ConfigurationManager.AppSettings[Connection].ToString());
                try
                {

                    if (SQLTemp.State != ConnectionState.Open)
                        SQLTemp.Open();
                }
                catch (Exception exp)
                {
                    //Genel.BilgiYaz("Mako", "SQL(nonquery)-1", "" + exp.Message, 2);
                }

                try
                {
                    SqlCommand cmd = GetCommand(CmdText, Parameters);
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Connection = SQLTemp;
                    int durum = cmd.ExecuteNonQuery();
                    //cmd.Connection.Close();
                    if (SQLTemp.State != ConnectionState.Closed)
                        SQLTemp.Close();
                    cmd.Dispose();
                    SQLTemp.Dispose();

                    return durum;
                }
                catch (Exception exp)
                {
                    //Genel.BilgiYaz("Mako", "SQL(nonquery)-2", "" + exp.Message, 2);
                    return -1;

                }
            }

            internal static object GetScalar(string CmdText, SqlParameter[] Parameters, string Connection)
            {
                object durum = null;

                SqlConnection SQLTemp = new SqlConnection(System.Configuration.ConfigurationManager.AppSettings[Connection].ToString());
                try
                {

                    if (SQLTemp.State != ConnectionState.Open)
                        SQLTemp.Open();
                }
                catch (Exception exp)
                {
                    //Genel.BilgiYaz("DBASE", "SQL(getscalar)-1", "" + exp.Message, 2);
                }

                try
                {
                    SqlCommand cmd = GetCommand(CmdText, Parameters);
                    cmd.Connection = SQLTemp;
                    durum = cmd.ExecuteScalar();

                    if (SQLTemp.State != ConnectionState.Closed)
                        SQLTemp.Close();
                    cmd.Dispose();
                    SQLTemp.Dispose();

                }
                catch (Exception ex)
                {
                    //Genel.BilgiYaz("Mako", "SQL(getScalar)", "" + ex.Message, 2);
                    //cmd.Connection.Close();
                    //mySqlCon.Close();
                    //mySqlCon = null;
                    return null;
                }

                return durum;
            }
            internal static DataTable GetDataTable(string cmdtext, SqlParameter[] Parameters)
            {
                DataTable dt = new DataTable();


                SqlConnection SQLTemp = new SqlConnection(System.Configuration.ConfigurationManager.AppSettings["ConnectionStrings"].ToString());
                try
                {

                    if (SQLTemp.State != ConnectionState.Open)
                        SQLTemp.Open();

                    SqlCommand cmd = GetCommand(cmdtext, Parameters);
                    cmd.Connection = SQLTemp;
                    SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                    adapter.Fill(dt);
                    //cmd.Connection.Close();
                    if (SQLTemp.State != ConnectionState.Closed)
                        SQLTemp.Close();
                    cmd.Dispose();
                    SQLTemp.Dispose();
                }
                catch (Exception exp)
                {
                    return dt;
                }

                return dt;

            }

            public DataTable Result()
            {
                DataTable dtResult = new DataTable();
                try
                {
                    string Query = @"select ForexBuyingEUR from currency";
                    dtResult = GetDataTable(Query, null);

                }
                catch (Exception)
                {

                    throw;
                }
                return dtResult;
            }
        }
    }

