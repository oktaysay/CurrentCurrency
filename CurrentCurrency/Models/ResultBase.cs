namespace CurrentCurrency.Models
{
    public class ResultBase
    {
        /// <summary>
        /// </summary>
        public bool Succeed { get; set; }

        /// <summary>
        /// </summary>
        public string Message { get; set; }

        /// <summary>
        /// </summary>
        public int Code { get; set; }

        /// <summary>
        /// </summary>
        public string ErrorCode { get; set; }

        public ResultBase(string message, bool succeed, int code = 0)
        {
            this.Succeed = succeed;
            this.Message = message;
            this.Code = code;
        }

        public ResultBase()
        {
        }
    }

}
