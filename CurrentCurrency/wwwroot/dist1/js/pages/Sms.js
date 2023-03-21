"use strict";

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const formNo = urlParams.get('PhoneNo');
    if (formNo!=null) {
        $('#PhoneNumber').val(formNo);
    }
});

function SmsKategoriSelected() {
    var SmsMetni = $("#drpSmsKategorisi").val().trim();
    if (SmsMetni != "" && SmsMetni != 0) {
        document.getElementById("Message").innerText = SmsMetni;
    }
};

function SmsSend() {
    var data = {
        PhoneNumber: $("#PhoneNumber").val().trim(),
        Message: $("#Message").val().trim()
    };
    console.dir(data);
    $.ajax({
        url: "/Sms/SendSms",
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {            
            if (result.Success) {
                ScreenMessage("success", "Sms Gönderildi", result.Message);
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};