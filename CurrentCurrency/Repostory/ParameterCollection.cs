using Dapper;
using System.Text;

namespace CurrentCurrency.Repostory
{
    public class ParameterCollection : DynamicParameters
    {
        public ParameterCollection()
        {
        }

        public ParameterCollection(object parameters)
            : base(parameters)
        {
        }

        public override string ToString()
        {
            return ToParameterString();
        }

        public string ToParameterString()
        {
            StringBuilder stringBuilder = new StringBuilder();
            bool flag = true;
            foreach (string parameterName in base.ParameterNames)
            {
                if (!flag)
                {
                    stringBuilder.Append(", ");
                }

                flag = false;
                stringBuilder.Append(parameterName);
                stringBuilder.Append(" => ");
                stringBuilder.Append(':');
                stringBuilder.Append(parameterName);
            }

            return stringBuilder.ToString();
        }
    }
}
