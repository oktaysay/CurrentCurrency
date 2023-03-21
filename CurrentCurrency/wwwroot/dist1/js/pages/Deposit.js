"use strict";

var deposit;
var ddObjId = document.getElementById("ddObjId");
var ddObjVersion = document.getElementById("ddObjVersion");
var ddGelenImeiNo = document.getElementById("ddGelenImeiNo");
var ddEmanetImeiNo = document.getElementById("ddEmanetImeiNo");
var ddEmanetVerilisTrh = document.getElementById("ddEmanetVerilisTrh");
var ddEmanetGeriAlisTrh = document.getElementById("ddEmanetGeriAlisTrh");
var ddAciklama = document.getElementById("ddAciklama");
var ddAlanKullanici = document.getElementById("ddAlanKullanici");
var ddPartNo = document.getElementById("ddPartNo");
var ddPartCatalogDescription = document.getElementById("ddPartCatalogDescription");

var btnNewEmanet = document.getElementById("btnNewEmanet");
var btnInsertEmanet = document.getElementById("btnInsertEmanet");
var btnUpdateEmanet = document.getElementById("btnUpdateEmanet");
var btnIptalEmanet = document.getElementById("btnIptalEmanet");


$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const formNo = urlParams.get('FormNo');
    if (formNo) {
        var filter = {
            FormNo: formNo
        };
        LoadDeposit(filter);
    }
});


function LoadDeposit(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divDeposit");
    $.ajax({
        url: "/Deposit/FilterDeposit",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpFormNo', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                $('#drpFormNo').val($('#drpFormNo option:eq(1)').val().trim()).trigger('change.select2');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function FormNoSelected() {
    ClearAll('divDeposit');
    btnNewEmanet.classList.add('d-none');
    btnInsertEmanet.classList.add('d-none');
    btnUpdateEmanet.classList.add('d-none');
    btnIptalEmanet.classList.add('d-none');
    $('#ddAlanKullanici').val('').trigger('change');

    var Objid = $("#drpFormNo").val().trim().trim();

    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/Deposit/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                deposit = result;

                document.getElementById("dObjId").value = result.ObjId;
                document.getElementById("dObjVersion").value = result.ObjVersion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                document.getElementById("dYears").value = result.Years;
                document.getElementById("dContract").value = result.Contract;
                document.getElementById("dDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("dState").value = result.State;
                document.getElementById("dLocalState").value = result.LocalState;
                document.getElementById("dDepartmanKodu").value = result.DepartmanKodu;
                document.getElementById("dImeiNo").value = result.ImeiNo;
                document.getElementById("dPartNo").value = result.PartNo;
                document.getElementById("dPartCatalogDescription").value = result.PartCatalogDescription;

                if (result.Detail) {
                    ddObjId.value = result.Detail.Objid;
                    ddObjVersion.value = result.Detail.Objversion;
                    ddEmanetImeiNo.value = result.Detail.EmanetImeiNo;
                    if (result.Detail.EmanetImeiNo) {
                        getImeiValues(result.Detail.EmanetImeiNo);
                    }
                    if (result.Detail.EmanetVerilisTrh) {
                        ddEmanetVerilisTrh.value = moment(result.Detail.EmanetVerilisTrh).format('DD.MM.YYYY hh:mm');
                    }
                    if (result.Detail.EmanetGeriAlisTrh) {
                        ddEmanetGeriAlisTrh.value = moment(result.Detail.EmanetGeriAlisTrh).format('DD.MM.YYYY hh:mm');
                    }

                    ddAciklama.value = result.Detail.Aciklama;
                    $('#ddAlanKullanici').val(result.Detail.AlanKullanici).trigger('change');

                    ddGelenImeiNo.removeAttribute('readonly');
                    ddEmanetGeriAlisTrh.removeAttribute('readonly');
                    ddAciklama.removeAttribute('readonly');
                    ddGelenImeiNo.focus();

                    btnUpdateEmanet.classList.remove('d-none');
                }
                else {
                    btnNewEmanet.classList.remove('d-none');
                }
                btnIptalEmanet.classList.remove('d-none');

            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                ClearAll("divDelivery");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        ClearAll("divDeposit");
    }
};

btnNewEmanet.onclick = function () {
    if (!deposit.Detail) {
        //ddGelenImeiNo.removeAttribute('readonly');
        ddEmanetImeiNo.removeAttribute('readonly');
        ddEmanetVerilisTrh.removeAttribute('readonly');
        //ddEmanetGeriAlisTrh.removeAttribute('readonly');
        ddAciklama.removeAttribute('readonly');
        ddAlanKullanici.removeAttribute('disabled');

        if (currentUser) {
            $('#ddAlanKullanici').val(currentUser).trigger('change');
            ddEmanetVerilisTrh.value = moment(new Date()).format('DD.MM.YYYY hh:mm');
        }

        ddEmanetImeiNo.focus();

        btnNewEmanet.classList.add('d-none');
        btnInsertEmanet.classList.remove('d-none');
    }
}

btnInsertEmanet.onclick = function () {
    var data = {
        Years: deposit.Years,
        FormNo: deposit.FormNo,
        Aciklama: ddAciklama.value,
        EmanetImeiNo: ddEmanetImeiNo.value,
        EmanetVerilisTrh: ddEmanetVerilisTrh.value,
        EmanetGeriAlisTrh: $('#ddEmanetGeriAlisTrh').val().trim(),
        AlanKullanici: $('#ddAlanKullanici option:selected').val()
    };

    $.ajax({
        url: '/Deposit/InsertEmanet',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                FormNoSelected();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

btnUpdateEmanet.onclick = function () {
    if (deposit.Detail.EmanetImeiNo.trim() !== ddGelenImeiNo.value.trim()) {
        ScreenMessage("warning", "Uyarı", 'Gelen imei ile verilen imei bilgisi eşleşmemektedir');
        return;
    }
    var data = {
        Objid: ddObjId.value,
        Objversion: ddObjVersion.value,
        Years: deposit.Years,
        FormNo: deposit.FormNo,
        Aciklama: ddAciklama.value,
        GelenImeiNo: ddGelenImeiNo.value,
        EmanetGeriAlisTrh: $('#ddEmanetGeriAlisTrh').val().trim()
    };

    $.ajax({
        url: '/Deposit/UpdateEmanet',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                FormNoSelected();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

btnIptalEmanet.onclick = function () {
    window.location.reload();
}

ddEmanetImeiNo.onblur = function () {
    getImeiValues(ddEmanetImeiNo.value);
}

function getImeiValues(imeiNo) {
    $.get('/Function/GetImeiValues?ImeiNo=' + imeiNo, function (result) {
        console.log(result);
        if (result) {
            var partNo = result[1].Value;
            var partDesc = result[3].Value;
            ddPartNo.value = partNo;
            ddPartCatalogDescription.value = partDesc;
        }
    });
}