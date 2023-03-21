// #region Ajax
$.fn.ajaxProcess = function (sendUrl, sendData, postType, isViewRender, isAsync, afterCallFunction) {
        var element = this[0] === window ? $("body") : $(this);
        var isButtonElement = element.is("button");
        var returnData = null;
        isViewRender = isViewRender !== null ? isViewRender : false;
        isAsync = isAsync !== null ? isAsync : false;
        afterCallFunction = afterCallFunction !== null ? afterCallFunction : false;
        postType = postType !== null ? postType : "POST";
        $.ajax({
            contentType: "application/json",
            type: postType,
            url: sendUrl,
            data: JSON.stringify(sendData),
            async: isAsync,
            cache: false,
            global: false,
            complete: function() {
            },
            beforeSend: function() {
            },
            error: function(jqXHR, exception, settings) {
                returnData = errorParse(jqXHR.status, exception);
            },
            success: function(data, textStatus, jqXHR) {
                returnData = data;
                if (returnData["Succeed"] !== null) {
                    if (returnData.Succeed === false) {
                        alertify.alert(returnData.Message);
                    }
                }

                if (isAsync) {
                    executeFunctionByName(afterCallFunction, returnData, element);
                }
            }
        });
        return returnData;
};
$.fn.asyncAjaxProcess = function (sendUrl, sendData, afterCallFunction) {
    var element = this[0] === window ? $("body") : $(this);
    element.ajaxProcess(sendUrl, sendData, "POST", false, true, afterCallFunction);
};
$.fn.postAjaxProcess = function (sendUrl, sendData) {
    var element = this[0] === window ? $("body") : $(this);
    return element.ajaxProcess(sendUrl, sendData, "POST", false, false, null);
};

$.fn.viewRenderAjaxProcess = function (sendUrl, sendData) {
    var element = this[0] === window ? $("body") : $(this);
    return element.ajaxProcess(sendUrl, sendData, "POST", true, false, null);
};
$.fn.getAjaxProcess = function (sendUrl) {
    var element = this[0] === window ? $("body") : $(this);
    return element.ajaxProcess(sendUrl, null, "GET", false, false, null);
};
var checkJSON = function (m) {

    if (typeof m === "object") {
        try {
            m = JSON.stringify(m);
        } catch (err) {
            return false;
        }
    }

    if (typeof m === "string") {
        try {
            m = JSON.parse(m);
        } catch (err) {
            return false;
        }
    }

    if (typeof m !== "object") {
        return false;
    }
    return true;

};

function errorParse(status, exception) {
    var messageReturnData = { Succed: false, Content: "", Code: -1 };
    var returnMessage = "Lütfen sistem yöneticisisine sorunu aşağıdaki hata kodu ve açıklama ile iletin";
    if (status === 0) {
        returnMessage += "Hata Kodu :" + status + " - Servis'e bağlanılamadı";
    } else if (status === 404) {
        returnMessage += "Hata Kodu :" + status + " - Servis bağlantısı bulunamadı";
    } else if (status === 500) {
        returnMessage += "Hata Kodu :" + status + " - Servis'den hata alındı";
    } else if (exception === "parsererror") {
        returnMessage += + "Servis'den alınan değer işlenirken sorun oluştu";
    } else if (exception === "timeout") {
        returnMessage += "Servis' ulaşmak için belirtilen süre dolduğu için işlem iptal edildi";
    } else {
        returnMessage += "Bilinmeyen hata";
    }
    returnMessage += "</br>Url : " + window.location + "</br>";
    messageReturnData = {
        Succed: false,
        Content: returnMessage
    };
    //   alertify.alert("Bir sorun ile karşılaşıldı", returnMessage);
    return messageReturnData;
}
// #endregion Ajax