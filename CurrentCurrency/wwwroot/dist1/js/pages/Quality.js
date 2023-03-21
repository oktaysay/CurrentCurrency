"use strict";
let formNo = '';
var dokumanlarLoad = false;
var videoLoad = false;
var roleIsOk = '';
var filter;

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('Objid');
    if (objId != null) {
        filter = {
            Objid: objId
        };
        //FormNoSelected(objId);
        LoadQuality(filter);
    }
    MakeDatePicker("_SFilterStartDate");
    MakeDatePicker("_SFilterEndDate");
    //$('#_SContract').select2();
    LoadBiggestSelect('/general/searchPartNo', '_SStokKodu', 3, 'Seçiniz');
});

function LoadQuality(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divQuality");
    $.ajax({
        url: "/Quality/FilterQuality",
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
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/Quality/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("ObjId").value = result.ObjId;
                document.getElementById("ObjVersion").value = result.ObjVersion;
                document.getElementById("CommodityCode").value = result.CommodityCode;

                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                formNo = result.FormNo;
                document.getElementById("qYears").value = result.Years;
                document.getElementById("qContract").value = result.Contract;
                document.getElementById("qDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("qState").value = result.State;
                document.getElementById("qLocalState").value = result.LocalState;
                document.getElementById("qIsSpecialCustomer").checked = result.IsSpecialCustomer;
                document.getElementById("qCafeId").value = result.CafeId;
                document.getElementById("qServisKabulNo").value = result.ServisKabulNo != 0 ? result.ServisKabulNo : '';
                document.getElementById("qVID").value = result.Vid;
                //#region Elements
                document.getElementById("qUrunGrubu").value = result.qModel.UrunGrubu;
                document.getElementById("qUrunModel").value = result.qModel.UrunModel;
                document.getElementById("qPartNo").value = result.qModel.PartNo;
                document.getElementById("qPartCatalogDescription").value = result.qModel.PartCatalogDescription;
                document.getElementById("qImeiNo").value = result.qModel.ImeiNo;
                document.getElementById("qSerialNo").value = result.qModel.SerialNo;
                document.getElementById("qKilit").value = result.qModel.Kilit;
                document.getElementById("qHw").value = result.qModel.Hw;
                document.getElementById("qKrc").value = result.qModel.Krc;
                document.getElementById("qPYear").value = result.qModel.PYear;
                document.getElementById("qPWeek").value = result.qModel.PWeek;
                document.getElementById("qIrsTarihi").value = result.qModel.IrsTarihi;
                document.getElementById("qWarrantyType").value = result.qModel.WarrantyType;
                document.getElementById("qKaydiAlan").value = result.KaydiAlan;
                document.getElementById("qLabaAktaran").value = result.LabaAktaran;
                document.getElementById("qTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("qNetPriceKdvInclude").value = result.NetPriceKdvInclude;
                document.getElementById("qLd").checked = result.qModel.Ld;
                document.getElementById("qSikayet").value = result.qModel.Sikayet;
                document.getElementById("qTse").checked = result.qModel.Tse;
                document.getElementById("qTseCertificate").checked = result.qModel.TseCertificate;
                if (result.qModel.Gd) {
                    document.getElementById("qGd").value = "Garanti Dahil";
                    $('#qGd').removeClass("red darken-4 text-white");
                    $('#qGd').addClass("green darken-1 text-white");
                } else {
                    document.getElementById("qGd").value = "Garanti Hariç";
                    $('#qGd').removeClass("green darken-1 text-white");
                    $('#qGd').addClass("red darken-4 text-white");
                }

                document.getElementById("qKKQualityController").value = result.qModel.QualityController;
                document.getElementById("qKKQualityResult").value = result.qModel.QualityResult;
                document.getElementById("qKKQualitySubResult").value = result.qModel.QualitySubResult;
                //$('#qKKQualityResult').val(result.qModel.QualityResult).trigger('change');
                //$('#qKKQualitySubResult').val(result.qModel.QualitySubResult).trigger('change');
                document.getElementById("qKKQualityDesc").value = result.qModel.QualityDesc;


                document.getElementById("qKKQualityMainResult").value = result.qModel.QualityMainResult;


                if (result.qModel.IndiriDiscountmTutari) {
                    document.getElementById("qDiscount").value = result.qModel.IndiriDiscountmTutari.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qDiscount").value = result.qModel.IndiriDiscountmTutari;
                }

                if (result.qModel.LabourPrice) {
                    document.getElementById("qLabourPrice").value = result.qModel.LabourPrice.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qLabourPrice").value = result.qModel.LabourPrice;
                }

                if (result.qModel.ComponentPrice) {
                    document.getElementById("qComponentPrice").value = result.qModel.ComponentPrice.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qComponentPrice").value = result.qModel.ComponentPrice;
                }

                if (result.qModel.TotalPrice) {
                    document.getElementById("qTotalPrice").value = result.qModel.TotalPrice.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qTotalPrice").value = result.qModel.TotalPrice;
                }

                if (result.qModel.NetPrice) {
                    document.getElementById("qNetPrice").value = result.qModel.NetPrice.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qNetPrice").value = result.qModel.NetPrice;
                }

                if (result.qModel.NetPriceKdvInclude) {
                    document.getElementById("qNetPriceKdvInclude").value = result.qModel.NetPriceKdvInclude.toLocaleString("tr-TR");
                }
                else {
                    document.getElementById("qNetPriceKdvInclude").value = result.qModel.NetPriceKdvInclude;
                }
                //#endregion
                if (result.qModel.CommodityCode == "NOKIA") {
                    $("#btnVID").prop("disabled", false);
                }
                else {
                    $("#btnVID").prop("disabled", true);
                }
                if (roleIsOk=='True') {
                    LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.qModel.CommodityCode, true, false, false);
                    LoadServiceRepair(result.Years, result.FormNo, result.qModel.CommodityCode, true, false, true, false);
                    LoadServiceComplaint(result.Years, result.FormNo, true, false, false);
                }
                else {
                    LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.qModel.CommodityCode);
                    LoadServiceRepair(result.Years, result.FormNo, result.qModel.CommodityCode);
                    LoadServiceComplaint(result.Years, result.FormNo);
                }
                LoadReceivedItem(result.Years, result.FormNo);                
                LoadServiceComplaintOlds(result.qModel.ImeiNo, result.FormNo);
                LoadServiceSpecialNote(result.Years, result.FormNo);
                LoadServiceRepairSerialSwapInfo(result.Years, result.FormNo);
                LoadServiceTransactionHistoryHigh(result.Years, result.FormNo);
                LoadServiceTransHist(result.Years, result.FormNo);
                LoadServiceDeliveryDescription(result.Years, result.FormNo, true, false, true);
                LoadServiceBackQuality(result.Years, result.FormNo, true, true, true);
                LoadQualityQuest(result.Years, result.FormNo, false, true);
                //reloadDocuments(result.Years, result.FormNo);
                LoadSurvey(result.Years, result.FormNo);
                filter = {
                    ObjId: result.ObjId,
                    Years: result.Years,
                    FormNo: result.FormNo,
                    CommodityCode: result.qModel.CommodityCode,
                    QualityResult: result.qModel.QualityResult,
                    ImeiNo: result.qModel.ImeiNo,
                    QualityMainResult: result.qModel.QualityMainResult,
                    PartNo: result.qModel.PartNo,
                    Contract: result.Contract
                };
                $('#dokumanlar').html("");
                $('#video').html("");
                dokumanlarLoad = false;
                videoLoad = false;
                DoubleClickDiv("divQualityController", filter, UpdateQualityController, null, null);
                LoadRightClick();

            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                ClearAll("divQuality");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        ClearAll("divQuality");
    }
    setTimeout(() => {
        ShowPopup("divQuality");
    }, 1000);
};


$("#dokumanlar-tab").click(function () {
    if (dokumanlarLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#qYears').val().trim();
            reloadDocuments(Years, FormNo);
            dokumanlarLoad = true;
        }
    }
});
$("#video-tab").click(function () {
    if (videoLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#qYears').val().trim();
            reloadVideos(Years, FormNo);
            videoLoad = true;
        }
    }
});
function LoadRightClick() {
    var ifObjid = false;
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != null && Objid != 0) {
        ifObjid = true;
    }
    var QualityMenu = new BootstrapMenu('#divQuality', {
        actionsGroups: [
            ['BurnInTest'], ['SentDelivery'], ['ChangeAccessories'], ['SendToLab', 'SendToLevel', 'OzelNotModal'], ['ReturnStates'], ['PrintQrCode']
        ],
        actions: {
            BurnInTest: {
                name: 'İşlem Görüyor - Burn in Test',
                onClick: function () {
                    InitBurnInTest();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkBurnInTest();
                    //}
                    //else {
                    //    return false;
                    //}
                    if (ifObjid) {
                        if (filter.CommodityCode == "HTC") {
                            return true;
                        }
                        else {
                            return false;
                        }
                    }
                    else {
                        return false;
                    }
                }
            },
            SentDelivery: {
                name: 'Teslimata Gönder',
                onClick: function () {
                    InitSentDelivery();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkSentDelivery();
                    //}
                    //else {
                    //    return false;
                    //}
                    if (ifObjid) {
                        if (filter.QualityMainResult == "GEÇTİ") {
                            return checkSentDelivery();
                        }
                        else {
                            return false;
                        }
                    }
                    else {
                        return false;
                    }
                }
            },
            ChangeAccessories: {
                name: 'Tamir Tamamlandı Aksesuar Değişimi Bekleniyor',
                onClick: function () {
                    InitChangeAccessories();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkAccesoryChange();
                    //}
                    //else {
                    //    return false;
                    //}
                    if (ifObjid) {
                        if (filter.QualityMainResult == "GEÇTİ") {
                            return checkAccesoryChange();
                        }
                        else {
                            return false;
                        }
                    }
                    else {
                        return false;
                    }
                }
            },
            SendToLab: {
                name: 'Laboratuvara Geri Gönder',
                onClick: function () {
                    InitSendToLab();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkSendLab();
                    //}
                    //else {
                    //    return false;
                    //}
                    if (ifObjid) {
                        if (filter.QualityMainResult == "KALDI") {
                            return true;
                        }
                        else {
                            return false;
                        }
                    }
                    else {
                        return false;
                    }
                }
            },
            SendToLevel: {
                name: 'Bölgeye Gönder',
                onClick: function () {
                    InitSendToLevel();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkSendHighLevel();
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            OzelNotModal: {
                name: 'Özel Not Tanımlama',
                onClick: function () {
                    InitOzelNotModal();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkSpecialNote();
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            ReturnStates: {
                name: 'İade Bekleniyor',
                onClick: function () {
                    InitReturnStates();
                },
                isEnabled: function () {
                    //var Objid = $("#drpFormNo").val().trim();
                    //if (Objid != null && Objid != 0) {
                    //    return checkReturnState();
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            PrintQrCode: {
                name: 'Qr Barcode Bas',
                onClick: function () {
                    printQrBarcode();
                },
                isEnabled: function () {
                    return ifObjid;
                }
            }
        }
    });
}

function checkBurnInTest() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckBurnInTest',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hBurnInTest").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hBurnInTest").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
}

function CheckKvkSpecialNote() {
    $.ajax({
        url: '/Quality/CheckKvkSpecialNote',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                $("#qSpecialNote").removeAttr("hidden", '');
                document.getElementById("qSpecialNote").value = "OZEL";
                $('#qSpecialNote').addClass("red darken-4 text-white");
                document.getElementById("qSpecialNote").classList.remove('bg-success');
            } else {
                $("#qSpecialNote").attr("hidden", '');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}


function checkReturnState() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckReturnState',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hReturnState").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hReturnState").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkSendLab() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckSendLab',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hSendLab").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hSendLab").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkSpecialNote() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckSpecialNote',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hSpecialNote").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hSpecialNote").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkSentDelivery() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckSentDelivery',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hSentDelivery").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hSentDelivery").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkAccesoryChange() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckAccesoryChange',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hAccesoryChange").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hAccesoryChange").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkSendHighLevel() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckSendHighLevel',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hSendToLevel").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hSendToLevel").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkOppoIsOk() {
    var response = false;
    $.ajax({
        async: false,
        url: '/Quality/CheckOppoIsOk',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == true) {
                response = true;
            }
            else {
                response = false;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function UpdateQualityController(divId, filter) {
    if (filter.ObjId != "") {
        if (filter.CommodityCode == 'OPPO') {
            var oppoIsOk = checkOppoIsOk();
            console.dir(oppoIsOk);
            if (oppoIsOk) {
                $.ajax({
                    url: '/Quality/CheckQualityControl',
                    method: "post",
                    data: filter,
                    success: function (result) {
                        if (result.Success == 'false') {
                            ScreenMessage("error", "Hata Oluştu", result.Message);
                        }
                        $("#" + divId).html("");
                        $("#" + divId).append(result);
                    },
                    error: function (err) {
                        ScreenMessage("error", "Hata Oluştu", err.Message);
                    }
                });
            }
            else {
                ScreenMessage("info", "Uygun Değil", "Bu form Oppo Entegrasyon Kodundan geçmediği için kalite kontrol sonucunu güncelleyemezsiniz.");
                LoadPartial("divQualityController", "~/Views/Quality/Partial/_KaliteKontrolBilgisi.cshtml");
                FormNoSelected();
            }
        }
        else {
            $.ajax({
                url: '/Quality/CheckQualityControl',
                method: "post",
                data: filter,
                success: function (result) {
                    if (result.Success == 'false') {
                        ScreenMessage("error", "Hata Oluştu", result.Message);
                    }
                    $("#" + divId).html("");
                    $("#" + divId).append(result);
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function NewQualityController(divId, filter) {
    if (filter.CommodityCode == 'OPPO') {
        var oppoIsOk = checkOppoIsOk();
        if (oppoIsOk) {
            $.ajax({
                url: '/Quality/NewQualityControl',
                method: "post",
                data: filter,
                success: function (result) {
                    $("#" + divId).html("");
                    $("#" + divId).append(result);
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
        else {
            ScreenMessage("info", "Uygun Değil", "Bu form Oppo Entegrasyon Kodundan geçmediği için kalite kontrol sonucunu giremezsiniz.");
        }
    }
}

function InitBurnInTest() {


    $.ajax({
        url: '/Quality/BurnInTest',
        method: "post",
        data: filter,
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

function InitSentDelivery() {
    if (filter.CommodityCode == 'OPPO') {
        var oppoIsOk = checkOppoIsOk();
        if (oppoIsOk) {
            filter = {
                Objid: $('#ObjId').val().trim(),
                ObjVersion: $('#ObjVersion').val().trim()
            };

            if (filter.PartNo == 'CTZTE005' || filter.PartNo == 'CTZTE006' || filter.PartNo == 'CTZTET11' ||
                filter.PartNo == 'CTZTET12' || filter.PartNo == 'CTZTET10' || filter.PartNo == 'CTZTE001' ||
                filter.PartNo == 'CTZTE002' || filter.PartNo == 'CTZTE003' || filter.PartNo == 'CTZTE004' ||
                filter.PartNo == 'CTZTE011' || filter.PartNo == 'CTZTE012') {
                Swal.fire({
                    text: 'İşlemler bitmeden cihazı DISS sistemine kayıt yapmalısınız!',
                    title: "Dikkat",
                    icon: "alert",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
            $.ajax({
                url: '/Quality/SentDelivery',
                method: "post",
                data: filter,
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        window.location.reload();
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
        else {
            ScreenMessage("info", "Uygun Değil", "Bu form Oppo Entegrasyon Kodundan geçmediği için teslim edemezsiniz.");
        }
    }
    else {
        filter = {
            Objid: $('#ObjId').val().trim(),
            ObjVersion: $('#ObjVersion').val().trim()
        };

        if (filter.PartNo == 'CTZTE005' || filter.PartNo == 'CTZTE006' || filter.PartNo == 'CTZTET11' ||
            filter.PartNo == 'CTZTET12' || filter.PartNo == 'CTZTET10' || filter.PartNo == 'CTZTE001' ||
            filter.PartNo == 'CTZTE002' || filter.PartNo == 'CTZTE003' || filter.PartNo == 'CTZTE004' ||
            filter.PartNo == 'CTZTE011' || filter.PartNo == 'CTZTE012') {
            Swal.fire({
                text: 'İşlemler bitmeden cihazı DISS sistemine kayıt yapmalısınız!',
                title: "Dikkat",
                icon: "alert",
                showCancelButton: false,
                confirmButtonText: "Evet",
                cancelButtonText: "Hayır",
                reverseButtons: true
            });
        }
        $.ajax({
            url: '/Quality/SentDelivery',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    window.location.reload();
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
}

function InitOzelNotModal() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: filter,
            success: function (result) {
                if (result) {
                    $("#divOzelNotModal").html(result);
                    LoadServiceSpecialNote(filter.Years, filter.FormNo, false, true, 5, true);
                    LoadServiceSpecialNote2(filter.Years, filter.FormNo, false, false, 5, true);
                    $("#modalOzelNot").modal("show");
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function SaveOzelNot(isForKVK) {
    var data = {
        Note: $("#onDescription").val().trim(),
        OzelOnay: $("#onOzelOnay").is(":checked") ? "TRUE" : "FALSE",
        FormNo: formNo,
        Years: $("#qYears").val().trim(),
        isForKVK: isForKVK
    };

    $.ajax({
        url: '/Repair/SaveOzelNot',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                $("#onDescription").val('');
                $("#onOzelOnay").removeAttr('checked');

                dtServiceSpecialNote.ajax.reload();
                dtServiceSpecialNote2.ajax.reload();

                ScreenMessage("success", "İşlem Başarılı", result.Message);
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

function InitSendToLab() {

    $.ajax({
        url: '/Quality/SendToLab',
        method: "post",
        data: filter,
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

function InitChangeAccessories() {

    $.ajax({
        url: '/Quality/ChangeAccessories',
        method: "post",
        data: filter,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                window.location.reload();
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

function InitSendToLevel() {
    var isOk = checkSendHighLevel();
    if (isOk == true) {
        if (filter.PartNo == 'CTZTET11' || filter.PartNo == 'CTZTET12' || filter.PartNo == 'CTZTET10' || filter.PartNo == 'CTZTE001' ||
            filter.PartNo == 'CTZTE002' || filter.PartNo == 'CTZTE003' || filter.PartNo == 'CTZTE004' || filter.PartNo == 'CTZTE011' ||
            filter.PartNo == 'CTZTE012' || filter.PartNo == 'CTZTE005') {
            Swal.fire({
                text: 'İşlemler bitmeden cihazı DISS sistemine kayıt yapmalısınız!',
                title: "Dikkat",
                icon: "alert",
                showCancelButton: false,
                confirmButtonText: "Evet",
                cancelButtonText: "Hayır",
                reverseButtons: true
            });
            //return;
        }
        $.ajax({
            url: '/Quality/SendToLevel',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    window.location.reload();
                }
                else {
                    ScreenMessage("error", "İşlem Başarısız.", result.Message);
                }

            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("info", "Uygun Değil", "Bu form yüksek seviye için uygun değil");
    }
}

function InitReturnStates() {
    if (filter.CommodityCode == 'OPPO') {
        var oppoIsOk = checkOppoIsOk();
        if (oppoIsOk) {
            var isOk = checkReturnState();
            if (isOk == true) {
                $.ajax({
                    url: '/Quality/ReturnStates',
                    method: "post",
                    data: filter,
                    success: function (result) {
                        $("#divReturnStates").html(result);
                        $("#modalReturnStates").modal("show");
                    },
                    error: function (err) {
                        ScreenMessage("error", "Hata Oluştu", err.Message);
                    }
                });
            }
            else {
                ScreenMessage("info", "Uygun Değil", "Bu form iade bekliyor için uygun değil");
            }
        }
        else {
            ScreenMessage("info", "Uygun Değil", "Bu form Oppo Entegrasyon Kodundan geçmediği için iade edemezsiniz.");
        }
    }
    else {
        var isOk = checkReturnState();
        if (isOk == true) {
            $.ajax({
                url: '/Quality/ReturnStates',
                method: "post",
                data: filter,
                success: function (result) {
                    $("#divReturnStates").html(result);
                    $("#modalReturnStates").modal("show");
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
        else {
            ScreenMessage("info", "Uygun Değil", "Bu form iade bekliyor için uygun değil");
        }
    }
}

function CallWaitingReturn() {
    filter = {
        FormNo: $('#FormNo').val().trim(),
        Years: $('#Years').val().trim(),
        ReturnState: $('#drpReturnState').val().trim()
    };
    $.ajax({
        url: '/Quality/WaitingReturn',
        method: "post",
        data: filter,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                window.location.reload();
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

function ModifyVID(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/Quality/ModifyVID',
        type: "POST",
        dataType: "json",
        data: data,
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

function ModifyLd(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/Quality/ModifyLd',
        type: "POST",
        dataType: "json",
        data: data,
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


var dtOppoControl;

function LoadOppoControl() {
    var i = 0;
    $('#dtOppoControl').dataTable().fnDestroy();
    dtOppoControl = $('#dtOppoControl').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            },
            {
                extend: 'pdfHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            },
            {
                extend: 'print',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            }
        ],
        ajax: {
            url: "/Quality/OppoControlList",
            method: "post"
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'QualityController' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Sikayet' },
            { data: 'UrunModel' },
            { data: 'DetayKodu' },
            { data: 'DetayTanimi' },
            { data: 'ArizaKodu' },
            { data: 'ArizaTanimi' },
            { data: 'TamirKodu' },
            { data: 'TamirTanimi' },
            { data: 'ParcaKodu' },
            { data: 'ParcaTanimi' },
            { data: 'YuksekSeviyeNote' },
            { data: 'OppoIsOk', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },            
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="ChangeOppoState(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Onayla" onclick="ApproveOppoState(\'' + row['Years'] + '\',\'' + row['FormNo'] + '\')"> <i class="fas fa-check-circle"></i></button>';
                    return columnResult;
                },
            }
        ], order: [[1, "desc"]]
    });

    $('#oc_export_excel').on('click', function (e) {
        e.preventDefault();
        dtOppoControl.button(0).trigger();
    });

    $('#oc_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtOppoControl.button(1).trigger();
    });

    $('#oc_export_print').on('click', function (e) {
        e.preventDefault();
        dtOppoControl.button(2).trigger();
    });
}

function ChangeOppoState(Objid) {
    window.open('/Quality?Objid=' + encodeURIComponent(Objid), "_blank");
}

function ApproveOppoState(years, formNo) {
    $.ajax({
        url: '/Quality/ModifyOppoQuestion',
        type: "POST",
        dataType: "json",
        data: { 'years': years, 'formNo': formNo },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOppoControl.ajax.reload();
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