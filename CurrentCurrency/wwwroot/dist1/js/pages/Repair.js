"use strict";
let formNo = '';
var filter;

var ifSendHighLevel;
var ifPriceApprove;
var ifcheckDiss;

var resimlerLoad = false;
var dokumanlarLoad = false;
var videoLoad = false;

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('Objid');
    if (objId != null) {
        filter = {
            Objid: objId
        };
        //FormNoSelected(objId);
        LoadRepair(filter);
    }
    MakeDatePicker("dBtar");
    MakeDatePicker("_SFilterStartDate");
    MakeDatePicker("_SFilterEndDate");
    //$('#_SContract').select2();

});


function LoadRepair(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divRepair");
    $.ajax({
        url: "/Repair/FilterRepair",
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

function FormNoSelected(callback) {
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/Repair/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("ObjId").value = result.ObjId;
                document.getElementById("ObjVersion").value = result.ObjVersion;

                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                formNo = result.FormNo;
                document.getElementById("dYears").value = result.Years;
                document.getElementById("dContract").value = result.Contract;
                document.getElementById("dDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("dLabaAktaran").value = result.LabaAktaran;
                document.getElementById("dImeiNo").value = result.ImeiNo;
                document.getElementById("dTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("dState").value = result.State;
                document.getElementById("dLocalState").value = result.LocalState;
                document.getElementById("dServisKabulNo").value = result.ServisKabulNo != 0 ? result.ServisKabulNo : '';

                //#region Elements
                document.getElementById("dCustomerNo").value = result.dModel.CustomerNo;
                document.getElementById("dCustomerName").value = result.dModel.CustomerName;
                document.getElementById("dTse").checked = result.dModel.Tse;
                document.getElementById("dTseCertificate").checked = result.dModel.TseCertificate;
                document.getElementById("dEndUser").value = result.dModel.EndUser;
                document.getElementById("dEndUserPhone").value = result.dModel.EndUserPhone;
                document.getElementById("dContactPhone").value = result.dModel.ContactPhone;
                document.getElementById("dUrunGrubu").value = result.dModel.UrunGrubu;
                document.getElementById("dUrunModel").value = result.dModel.UrunModel;
                document.getElementById("dPartNo").value = result.dModel.PartNo;
                document.getElementById("ddImeiNo").value = result.dModel.ImeiNo;
                document.getElementById("dPartCatalogDescription").value = result.dModel.PartCatalogDescription;
                document.getElementById("dSikayet").value = result.dModel.Sikayet;
                if (result.dModel.Btar != null) {
                    document.getElementById("dBtar").value = moment(result.dModel.Btar);
                }
                else {
                    document.getElementById("dBtar").value = result.dModel.Btar;

                }
                document.getElementById("dBF").value = result.dModel.BF;
                document.getElementById("dGRef").value = result.dModel.GRef;
                document.getElementById("dKilit").value = result.dModel.Kilit;
                document.getElementById("dLhubStatu").value = result.dModel.LhubStatu;
                document.getElementById("dHizmet10Gun").checked = result.dModel.Hizmet10Gun;
                document.getElementById("dIsSpecialCustomer").checked = result.dModel.IsSpecialCustomer;
                document.getElementById("dSigorta").checked = result.dModel.Sigorta;
                //document.getElementById("rLatestRev").value = result.dModel.LatestRev;
                $.get('/Function/GetLatestRev?CommodityCode=' + result.dModel.CommodityCode + '&PartNo=' + result.dModel.PartNo, function (latestRev) {
                    document.getElementById("rLatestRev").value = latestRev;
                });
                document.getElementById("rRevisionNo").value = result.dModel.RevisionNo;
                document.getElementById("rSerialNo").value = result.dModel.SerialNo;
                document.getElementById("rRmaNo").value = result.dModel.RmaNo;
                document.getElementById("rIscilikId").value = result.dModel.IscilikId;
                //$('#rIscilikId').val(result.dModel.IscilikId).trigger('change');
                //document.getElementById("rIscilikId2").value = result.dModel.IscilikId;
                document.getElementById("rPrevContract").value = result.dModel.PrevContract;
                if (result.dModel.YuksekDate != null) {
                    document.getElementById("rYuksekDate").value = moment(result.dModel.YuksekDate).format('DD.MM.YYYY HH:mm');
                }
                else {
                    document.getElementById("rYuksekDate").value = '';
                }

                //document.getElementById("rYuksekSeviyeSebep").value = result.dModel.YuksekSeviyeSebep;
                //document.getElementById("rWrt").value = result.dModel.Wrt;
                $('#rWrt').val(result.Wrt).trigger('change');
                document.getElementById("rWpt").checked = result.dModel.Wpt;
                document.getElementById("rLd").checked = result.dModel.Ld;
                document.getElementById("rSegment").value = result.dModel.Segment;
                document.getElementById("rBbPoNumber").value = result.dModel.BbPoNumber;
                if (result.dModel.Hw != null) {
                    document.getElementById("rHw").value = result.dModel.Hw;
                }
                else {
                    document.getElementById("rHw").value = '';
                }
                document.getElementById("rSonySwapAciklama").value = result.dModel.SonySwapAciklama;
                //$('#rSonySwapAciklama').val(result.dModel.SonySwapAciklama).trigger('change');
                document.getElementById("rMsnNo").checked = Boolean(result.dModel.MsnNo);
                document.getElementById("rAgSwapAciklama").value = result.dModel.AgSwapAciklama;
                //$('#rAgSwapAciklama').val(result.dModel.AgSwapAciklama).trigger('change');
                document.getElementById("rServisKabulNo").value = result.dModel.ServisKabulNo;

                document.getElementById("ROthTk").checked = result.dModel.Tk;
                document.getElementById("ROthFormatOnay").checked = result.dModel.FormatOnay;
                document.getElementById("ROthBackup").checked = result.dModel.Backup;
                document.getElementById("ROthKargo2").checked = result.dModel.Kargo2;
                document.getElementById("ROthOzelGarantiBilgisi").value = result.dModel.OzelGarantiBilgisi;
                document.getElementById("ROthYuksekSeviyeNote").value = result.dModel.YuksekSeviyeNote;
                document.getElementById("ROthYuksekSeviyeSebep").value = result.dModel.YuksekSeviyeSebep;

                document.getElementById("rKKQualityController").value = result.dModel.QualityController;
                document.getElementById("rKKQualityResult").value = result.dModel.QualityResult;
                //$('#rKKQualityResult').val(result.dModel.QualityResult).trigger('change');
                document.getElementById("rKKQualitySubResult").value = result.dModel.QualitySubResult;
                //$('#rKKQualitySubResult').val(result.dModel.QualitySubResult).trigger('change');
                document.getElementById("rKKQualityDesc").value = result.dModel.QualityDesc;
                document.getElementById("rKKQualityMainResult").value = result.dModel.QualityMainResult;

                document.getElementById("dWarrantyType").value = result.dModel.WarrantyType;
                document.getElementById("dCafeId").value = result.dModel.CafeId;
                document.getElementById("dEmanetImei2").value = result.dModel.EmanetImei2;
                document.getElementById("dGrms").value = result.dModel.Grms;
                document.getElementById("rGeriDonusSebebi").value = result.dModel.ReasonCode;

                //$('#rGeriDonusSebebi').val(result.dModel.ReasonCode).trigger('change');

                //#endregion                
                LoadServiceComplaint(result.Years, result.FormNo, true, true, true);
                LoadServiceRepair(result.Years, result.FormNo, result.CommodityCode, true, true, true,true);
                LoadLhubRepair(result.Years, result.FormNo, true, true, true);
                LoadServiceComplaintOlds(result.dModel.ImeiNo, result.FormNo, false, false);
                LoadServiceBackQuality(result.Years, result.FormNo, true, true, true);
                LoadImeiDescription(result.ImeiNo, false, false);
                LoadQualityQuest(result.Years, result.FormNo, false, true);
                LoadServiceAccidentAssurance(result.Years, result.FormNo, true, true);
                LoadServiceSpecialNote(result.Years, result.FormNo, false, false);
                LoadProjectInformation(result.Years, result.FormNo, true, false);
                LoadServiceProjectRepair(result.Years, result.FormNo, true, true, true);
                LoadServiceReasonCode(result.Years, result.FormNo, true, true, true);
                LoadServiceFileManager(result.Years, result.FormNo, false, false);
                LoadServiceKozmetik(result.Years, result.FormNo, false, false);
                LoadServiceStates(result.Years, result.FormNo, false, true);
                LoadServiceTransHist(result.Years, result.FormNo, false, false);
                LoadStokHariciKullMlz(result.Years, result.FormNo, true, true);
                LoadServiceRepairSerialSwapInfo(result.Years, result.FormNo, false, false);
                LoadReceivedItem(result.Years, result.FormNo, true, false, false);
                LoadServiceDeliveryDescription(result.Years, result.FormNo, true, false, true);
                LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.dModel.CommodityCode, true, true, true);
                //reloadFiles(result.Years, result.FormNo);
                //reloadDocuments(result.Years, result.FormNo);
                //reloadVideos(result.Years, result.FormNo);
                LoadSurvey(result.Years, result.FormNo);
                filter = {
                    ObjId: result.ObjId,
                    Years: result.Years,
                    FormNo: result.FormNo,
                    LocalState: result.LocalState,
                    Contract: result.Contract,
                    UrunModel: result.dModel.UrunModel,
                    CommodityCode: result.dModel.CommodityCode,
                    ImeiNo: result.ImeiNo,
                    ImeiNo2: result.dModel.ImeiNo2,
                    PartNo: result.dModel.PartNo
                };

                if (result.dModel.Gd) {
                    document.getElementById("dWarranty").value = "Garanti Dahil";
                    $('#dWarranty').removeClass("red darken-4 text-white");
                    $('#dWarranty').addClass("green darken-1 text-white");
                } else {
                    document.getElementById("dWarranty").value = "Garanti Hariç";
                    $('#dWarranty').removeClass("green darken-1 text-white");
                    $('#dWarranty').addClass("red darken-4 text-white");
                }

                DoubleClickDiv("diger", filter, UpdateGenelBilgilerDiger, null, null);
                DoubleClickDiv("divGenelBilgilerLeft", filter, UpdateGenelBilgilerLeft, null, null);
                DoubleClickDiv("divGenelBilgilerBottom", filter, UpdateGenelBilgilerBottom, null, null);
                filter.Contract = result.Contract;
                DoubleClickDiv("divGenelBilgilerTop", filter, UpdateGenelBilgilerTop, null, null);
                DoubleClickDiv("divRepairKaliteKontrol", filter, UpdateRepairKaliteKontrol, null, null);
                $('#resimler').html("");
                $('#dokumanlar').html("");
                $('#video').html("");
                resimlerLoad = false;
                dokumanlarLoad = false;
                videoLoad = false;
                LoadRightClick();

                if (result.dModel.CommodityCode == "ZEBRA" || result.dModel.CommodityCode == "ALCTL") {
                    $.get('/General/GetServicePopup?Marka=' + result.dModel.CommodityCode + '&Model=' + result.dModel.UrunModel + '&MalzemeNo=' + result.dModel.PartNo, function (result) {
                        if (result != "") {
                            var messageText;
                            for (var i = 0; i < result.length; i++) {
                                if (result[i].RootLink.length > 0) {
                                    messageText = result[i].Note + '\n' + result[i].RootLink;
                                }
                                else {
                                    messageText = result[i].Note;
                                }
                                Swal.fire({
                                    text: messageText,
                                    title: "Bilgi",
                                    icon: "info",
                                    showCancelButton: false,
                                    confirmButtonText: "Evet",
                                    cancelButtonText: "Hayır",
                                    reverseButtons: true
                                });
                            }
                        }
                    });
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                ClearAll("divRepair");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        ClearAll("divRepair");
    }
    setTimeout(() => {
        ShowPopup("divRepair");
    }, 1000);
    //ifSendHighLevel = checkSendHighLevel(filter);
    //ifPriceApprove = checkPriceApprove(filter);
    //ifcheckDiss = checkDiss(filter);
};


$("#resimler-tab").click(function () {
    if (resimlerLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#dYears').val().trim();
            reloadFiles(Years, FormNo);
            resimlerLoad = true;
        }
    }
});

$("#dokumanlar-tab").click(function () {
    if (dokumanlarLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#dYears').val().trim();
            reloadDocuments(Years, FormNo);
            dokumanlarLoad = true;
        }
    }    
});

$("#video-tab").click(function () {
    if (videoLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#dYears').val().trim();
            reloadVideos(Years, FormNo);
            videoLoad = true;
        }
    }    
});

function LoadRightClick() {
    var ifObjid=false;
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != null && Objid != 0) {
        ifObjid= true;
    }
    var RepairMenu = new BootstrapMenu('#divRepair', {
        actionsGroups: [
            ['GspnParcaGetir'], ['YuksekSeviyeModal', 'OzelNotModal'], ['FiyatUcretModal'], ['KaliteKontrolModal', 'SubPartQty', 'Diss'], ['OnarimModal'],
            ['NokiaGeriDonusModal'],//[''],
            ['DiagnosisControl'], ['PersonalDeliverRepair', 'ApplePersDeliverRepair'], ['PostageRepair', 'ApplePostRepair'], ['OutWarrPostage'], ['OutWarrPostHigh'],
            ['InWarrScreenPost'], ['OutWarrBatteryPost'], ['GebzeTag']
        ],
        actions: {
            GspnParcaGetir: {
                name: 'Gspn Parça Getir',
                onClick: function () {
                    GspnParcaGetir();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return true;
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            YuksekSeviyeModal: {
                name: 'Yüksek Seviye',
                onClick: function () {
                    InitYuksekSeviyeModal();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkSendHighLevel(filter);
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
                    //if (Objid != null && Objid != 0) {
                    //    return checkSpecialNote(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            FiyatUcretModal: {
                name: 'Fiyat Onayına Gönder',
                onClick: function () {
                    InitFiyatUcretModal();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkPriceApprove(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            KaliteKontrolModal: {
                name: 'Kalite Kontrole Aktar',
                onClick: function () {
                    InitKaliteKontrolModal();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkQualityControl(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    if (ifObjid) {
                        if (filter.LocalState.indexOf('Fiyat Onay Bekliyor') === -1) {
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
            SubPartQty: {
                name: 'Yedek Parça Miktarları',
                onClick: function () {
                    InitSubPartQty();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkSubPartQty(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            Diss: {
                name: 'DISS Bekliyor',
                onClick: function () {
                    InitDiss();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkDiss(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            OnarimModal: {
                name: 'Onarıma Başla',
                onClick: function () {
                    InitOnarimModal();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkRepairStart(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            NokiaGeriDonusModal: {
                name: 'Nokia Geri Dönüş Detay Formu',
                onClick: function () {
                    InitNokiaGeriDonusModal();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkNokiaRespond(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            /*Yeni Apple Entegrasyon*/
            DiagnosisControl: {
                name: 'Tanı Testi Kontrol',
                onClick: function () {
                    InitDiagnosisControl();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return true;
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            PersonalDeliverRepair: {
                name: 'Bizzat Teslim Onarım Oluştur',
                onClick: function () {
                    InitPersonalDeliverRepair();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return true;
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            ApplePersDeliverRepair: {
                name: 'Apple İncelemesi İle Bizzat Teslim Onarım Oluştur',
                onClick: function () {
                    InitApplePersDeliverRepair();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkApplePersDeliverRepair(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            PostageRepair: {
                name: 'Posta İle Onarım Oluştur',
                onClick: function () {
                    InitPostageRepair();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkPostageRepair(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            ApplePostRepair: {
                name: 'Apple İncelemesi İle Posta Onarım Oluştur',
                onClick: function () {
                    InitApplePostRepair();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkApplePostRepair(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            OutWarrPostage: {
                name: 'Garanti Hariç - Posta İle Ücretli Değişim Oluştur',
                onClick: function () {
                    InitOutWarrPostage();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkOutWarrPostage(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            OutWarrPostHigh: {
                name: 'Garanti Hariç - Posta İle Ücret Yüksek Takas Değişim Oluştur',
                onClick: function () {
                    InitOutWarrPostHigh();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkOutWarrPostHigh(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            InWarrScreenPost: {
                name: 'Garanti Dahili Cihaz - Ücretli Ekran Onarımı(Posta İle Onarım)',
                onClick: function () {
                    InitInWarrScreenPost();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkInWarrScreenPost(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            OutWarrBatteryPost: {
                name: 'Garanti Harici Cihaz - Ücretli Pil Onarımı(Posta İle Onarım)',
                onClick: function () {
                    InitOutWarrBatteryPost();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkOutWarrBatteryPost(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            },
            GebzeTag: {
                name: 'Özel Gebze Etiketi Bas',
                onClick: function () {
                    InitGebzeTag();
                },
                isEnabled: function () {
                    //if (Objid != null && Objid != 0) {
                    //    return checkGebzeTag(filter);
                    //}
                    //else {
                    //    return false;
                    //}
                    return ifObjid;
                }
            }
        }
    });
}

function checkGebzeTag(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckGebzeTag',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hGebzeTag").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hGebzeTag").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkOutWarrBatteryPost(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckOutWarrBatteryPost',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hOutWarrBattery").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hOutWarrBattery").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkInWarrScreenPost(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckInWarrScreenPost',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hInWarrScreenPost").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hInWarrScreenPost").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkOutWarrPostHigh(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckOutWarrPostHigh',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hOutWarrPostHigh").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hOutWarrPostHigh").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkOutWarrPostage(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckOutWarrPostage',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hOutWarrPostage").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hOutWarrPostage").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkApplePostRepair(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckApplePostRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hApplePostRepair").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hApplePostRepair").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkPostageRepair(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckPostageRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hPostageRepair").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hPostageRepair").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkApplePersDeliverRepair(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckApplePersDeliverRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hApplePersDelRepair").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hApplePersDelRepair").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkDiagnosisControl(filter) {
    var formNo = $("#drpFormNo option:selected").text();
    if (formNo != "") {
        $("#hPresDelRepair").removeClass("disabled"); // Disabled Classını siler
    }
    else {
        $("#hPresDelRepair").addClass("disabled"); // Disabled Clasını ekler
    }
};
function checkPersonalDeliverRepair(filter) {
    var formNo = $("#drpFormNo option:selected").text();
    if (formNo != "") {
        $("#hPresDelRepair").removeClass("disabled"); // Disabled Classını siler
    }
    else {
        $("#hPresDelRepair").addClass("disabled"); // Disabled Clasını ekler
    }
};

function checkSpecialNote(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckSpecialNote',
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

function checkDiss(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckDiss',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hDiss").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hDiss").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
    return response;
};

function checkSubPartQty(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckSubPartQty',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hSubPartQty").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hSubPartQty").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkNokiaRespond(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckNokiaRespond',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hNokiaRespond").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hNokiaRespond").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkRepairStart(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckRepairStart',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hRepairStart").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hRepairStart").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
    return response;
};

function checkQualityControl(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckQualityControl',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hQualityControl").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hQualityControl").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkPriceApprove(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckPriceApprove',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hPriceApprove").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hPriceApprove").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkSendHighLevel(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Repair/CheckSendHighLevel',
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

function UpdateGenelBilgilerDiger(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/CheckRepairGenelBilgilerDiger',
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

$("#btnRepairGenelBilgilerDiger").click(function (e) {
    e.preventDefault();
    var data = {
        ObjId: $('#ObjId').val().trim(),
        ObjVersion: $('#ObjVersion').val().trim(),
        Tk: document.getElementById('ROthTk').checked,
        OzelGarantiBilgisi: $('#ROthOzelGarantiBilgisi').val().trim(),
        YuksekSeviyeNote: $('#ROthYuksekSeviyeNote').val().trim(),
    };

    $.ajax({
        url: '/Repair/SaveRepairGenelDiger',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

});

function UpdateGenelBilgilerLeft(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/CheckRepairGenelBilgilerLeft',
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

$("#btnRepairGenelBilgilerLeft").click(function (e) {
    e.preventDefault();
    var data = {
        ObjId: $('#ObjId').val().trim(),
        ObjVersion: $('#ObjVersion').val().trim(),
        Tk: document.getElementById('ROthTk').checked,
        OzelGarantiBilgisi: $('#ROthOzelGarantiBilgisi').val().trim(),
        YuksekSeviyeNote: $('#ROthYuksekSeviyeNote').val().trim(),
    };

    $.ajax({
        url: '/Repair/SaveRepairGenelLeft',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

});

function UpdateGenelBilgilerBottom(divId, filter) {
    filter.PartNo = $('#dPartNo').val().trim();
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/CheckRepairGenelBilgilerBottom',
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

$("#btnRepairGenelBilgilerBottom").click(function (e) {
    e.preventDefault();

    $.ajax({
        url: '/Repair/SaveRepairGenelBottom',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

});

function UpdateGenelBilgilerTop(divId, filter) {
    filter.PartNo = $('#dPartNo').val().trim();
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/CheckRepairGenelBilgilerTop',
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

$("#btnRepairGenelBilgilerTop").click(function (e) {
    e.preventDefault();

    $.ajax({
        url: '/Repair/SaveRepairGenelTop',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

});

function UpdateRepairKaliteKontrol(divId, filter) {
    filter.PartNo = $('#dPartNo').val().trim();
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/CheckRepairKaliteKontrol',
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

$("#btnRepairKaliteKontrol").click(function (e) {
    e.preventDefault();

    $.ajax({
        url: '/Repair/SaveRepairKaliteKontrol',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

});


function InitSubPartQty() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim()
    };

    $.ajax({
        url: '/Repair/SubPartQty',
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


function InitDiss() {
    var isOk = checkDiss(filter);
    if (isOk == true) {
        var filter = {
            FormNo: $("#drpFormNo option:selected").text(),
            Years: $('#dYears').val().trim()
        };
        $.ajax({
            url: '/Repair/DissExecute',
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
    else {
        ScreenMessage("error", "Uygun Değil", "Bu form Diss için uygun değil");
    }
}

function InitDiagnosisControl() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim()
    };
    $.ajax({
        url: '/Repair/CheckDiagnosisControl',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (resp) {
            if (resp.Response != 1) {
                if (resp.Type != null) {
                    Swal.fire({
                        text: resp.Type + ' : ' + resp.Message,
                        title: "Bilgi",
                        icon: "info",
                        showCancelButton: false,
                        confirmButtonText: "Evet",
                        cancelButtonText: "Hayır",
                        reverseButtons: true
                    });
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", resp.Message);
                }
            }
            else {
                $.ajax({
                    url: '/Repair/DiagnosisControl',
                    method: "post",
                    data: filter,
                    success: function (result) {
                        if (result.Success) {
                            ScreenMessage("success", "İşlem Başarılı", result.Message);
                            Swal.fire({
                                text: result.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                            printAppleBarcode();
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
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
};

function InitPersonalDeliverRepair() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Bizzat Teslim Onarım işlemini  onaylıyormusun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitPersonalDeliverRepair',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {

                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitApplePersDeliverRepair() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Bizzat Teslim Onarım işlemini  onaylıyormusun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitApplePersDeliverRepair',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitPostageRepair() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Posta ile Onarım Oluşturma işlemini  onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitPostageRepair',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitApplePostRepair() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Posta ile Onarım Oluşturma işlemini  onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitApplePostRepair',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitOutWarrPostage() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Garanti Hariç - Posta İle Ücretli Değişim Oluşturma işlemini onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitOutWarrPostage',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitOutWarrPostHigh() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Garanti Hariç - Posta İle  Ücretli Yüksek Takas Değişim Oluşturma işlemini onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitOutWarrPostHigh',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitInWarrScreenPost() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Garanti Dahili Cihaz - Ücretli Ekran Onarımı (Posta ile Onarım) işlemini onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitInWarrScreenPost',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitOutWarrBatteryPost() {
    var filter = {
        FormNo: $("#drpFormNo option:selected").text(),
        Years: $('#dYears').val().trim(),
        BbPoNumber: $('#rBbPoNumber').val().trim(),
    };
    Swal.fire({
        text: "Garanti Harici Cihaz - Ücretli Pil Onarımı (Posta ile Onarım) işlemini onaylıyor musun?",
        title: "Dikkat",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
        reverseButtons: true
    }).then(function (emmaConfirm) {
        if (emmaConfirm.value) {
            $.ajax({
                url: '/Repair/InitOutWarrBatteryPost',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(filter),
                success: function (resp) {
                    if (resp.Response != 1) {
                        if (resp.Type != null) {
                            Swal.fire({
                                text: resp.Type + ' : ' + resp.Message,
                                title: "Bilgi",
                                icon: "info",
                                showCancelButton: false,
                                confirmButtonText: "Evet",
                                cancelButtonText: "Hayır",
                                reverseButtons: true
                            });
                        }
                        else {
                            ScreenMessage("error", "Hata Oluştu", resp.Message);
                        }
                    }
                    else {
                        printAppleBarcode();
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        //APPLE BARCODE ÇAĞIR 
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
    });
};

function InitGebzeTag() {
    //Apple Barcode Çağır
    printAppleBarcode();
}

function InitYuksekSeviyeModal() {
    var isOk = checkSendHighLevel(filter);
    if (isOk == true) {
        $.ajax({
            url: '/Repair/CheckHighLevelAlert',
            method: "post",
            data: filter,
            success: function (result) {
                if (result > 0) {
                    Swal.fire({
                        text: "Form üzerinde değişmiş parçalar var. Yine de yüksek seviyeye göndermek istiyormusunuz?",
                        title: "Dikkat",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonText: "Evet",
                        cancelButtonText: "Hayır",
                        reverseButtons: true
                    }).then(function (emmaConfirm) {
                        if (emmaConfirm.value) {
                            if (filter.FormNo != "") {
                                $.ajax({
                                    url: '/Repair/InitYuksekSeviyeModal',
                                    method: "post",
                                    data: filter,
                                    success: function (result) {
                                        $("#divYuksekSeviyeModal").html(result);
                                        $("#modalYuksekSeviye").modal("show");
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
                    });
                }
                else {
                    $.ajax({
                        url: '/Repair/InitYuksekSeviyeModal',
                        method: "post",
                        data: filter,
                        success: function (result) {
                            $("#divYuksekSeviyeModal").html(result);
                            $("#modalYuksekSeviye").modal("show");
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Uygun Değil", "Bu form yüksek seviye için uygun değil");
    }
}

function SaveYuksekSeviye() {
    var data = {
        ToContract: $("#ysToContract option:selected").val().trim(),
        Sebep: $("#ysSebep").val().trim(),
        FormNo: formNo,
        Years: $("#dYears").val().trim()
    };

    $.ajax({
        url: '/Repair/SaveYuksekSeviye',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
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

function InitOzelNotModal() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divOzelNotModal").html(result);
                LoadServiceSpecialNote($("#dYears").val().trim(), formNo, false, true, 5, true);
                LoadServiceSpecialNote2($("#dYears").val().trim(), formNo, false, false, 5, true);
                $("#modalOzelNot").modal("show");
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
        Years: $("#dYears").val(),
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

function InitFiyatUcretModal() {
    var isOk = checkPriceApprove(filter);
    if (isOk == true) {
        if (filter.ObjId != "") {
            filter.Years = $("#dYears").val().trim();
            filter.FormNo = formNo;
            $.ajax({
                url: '/Repair/InitFiyatUcretModal',
                method: "post",
                data: filter,
                success: function (result) {
                    $("#divFiyatUcretModal").html(result);
                    LoadFiyatUcretParca($("#dYears").val().trim(), formNo);
                    LoadFiyatUcretStatu($("#dYears").val().trim(), formNo);

                    $("#modalFiyatUcret").modal("show");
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
    else {
        ScreenMessage("error", "Uygun Değil", "Bu form fiyat onayına gönderim için uygun değil");
    }
}

function SaveFiyatUcret() {
    var data = {
        PriceDesc: $("#fuFiyatAciklaması").val().trim(),
        ItemObjids: selectedFiyatUcrets,
        ItemObjVersion: fiyatUcretObjversion,
        Objid: $("#fuObjid").val().trim(),
        Objversion: $("#fuObjversion").val().trim()
    };

    $.ajax({
        url: '/Repair/SaveFiyatUcret',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                selectedFiyatUcrets = [];
                fiyatUcretObjversion = '';
                ClearModal('modalFiyatUcret');
                FormNoSelected();
                //$("#onDescription").val('');
                //$("#onOzelOnay").removeAttr('checked');

                //dtServiceSpecialNote.ajax.reload();
                //dtServiceSpecialNote2.ajax.reload();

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

function InitKaliteKontrolModal() {
    if (filter.ObjId != "") {
        //if (filter.CommodityCode == "ZEBRA" || filter.CommodityCode == "ALCTL") {
        //    $.get('/General/GetServicePopup?Marka=' + filter.CommodityCode + '&Model=' + filter.UrunModel + '&MalzemeNo=' + filter.PartNo, function (result) {
        //        if (result != "") {
        //            console.dir(result);
        //            var messageText;
        //            for (var i = 0; i < result.length; i++) {
        //                if (result[i].RootLink.length > 0) {
        //                    messageText = result[i].Note + '\n' + result[i].RootLink;
        //                }
        //                else {
        //                    messageText = result[i].Note;
        //                }
        //                Swal.fire({
        //                    text: messageText,
        //                    title: "Bilgi",
        //                    icon: "info",
        //                    showCancelButton: false,
        //                    confirmButtonText: "Evet",
        //                    cancelButtonText: "Hayır",
        //                    reverseButtons: true
        //                });
        //            }
        //        }
        //    });
        //}
        filter.Years = $("#dYears").val().trim();
        filter.FormNo = formNo;
        if (filter.CommodityCode == "HUAWE" || filter.CommodityCode == "HONOR") {
            Swal.fire({
                text: "IFS ten ve CCP2 den düştüğünüz parçaların kontrolü sağlandı mı?",
                title: "Kalite Kontrol Onayı",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Evet",
                cancelButtonText: "Hayır",
                reverseButtons: true
            }).then(function (huaweConfirm) {
                if (huaweConfirm.value) {
                    $.ajax({
                        url: '/Repair/InitKaliteKontrolModal',
                        method: "post",
                        data: filter,
                        success: function (response) {
                            if (response.Success) {
                                $.ajax({
                                    url: '/Repair/SaveKaliteKontrolOnay',
                                    type: "POST",
                                    dataType: "json",
                                    data: {
                                        'Years': filter.Years,
                                        'FormNo': filter.FormNo
                                    },
                                    success: function (result) {
                                        if (result.Success) {
                                            $.get('/Function/GetTeslimInfo?Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
                                                if (result) {
                                                    Swal.fire({
                                                        text: result,
                                                        title: "Bilgi",
                                                        icon: "info",
                                                        showCancelButton: false,
                                                        confirmButtonText: "Evet",
                                                        cancelButtonText: "Hayır",
                                                        reverseButtons: true
                                                    });
                                                }
                                            });
                                            ScreenMessage("success", "İşlem Başarılı", result.Message);
                                            LoadRepair(filter);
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
                                ScreenMessage("error", "İşlem Başarısız", result.Message);
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            });
        }
        else if (filter.CommodityCode != "SONY") {
            $.ajax({
                url: '/Repair/InitKaliteKontrolModal',
                method: "post",
                data: filter,
                success: function (response) {
                    if (response.Success) {
                        //if (result.value) {
                        $.ajax({
                            url: '/Repair/SaveKaliteKontrolOnay',
                            type: "POST",
                            dataType: "json",
                            data: {
                                'Years': filter.Years,
                                'FormNo': filter.FormNo
                            },
                            success: function (result) {
                                if (result.Success) {
                                    $.get('/Function/GetTeslimInfo?Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
                                        if (result) {
                                            Swal.fire({
                                                text: result,
                                                title: "Bilgi",
                                                icon: "info",
                                                showCancelButton: false,
                                                confirmButtonText: "Evet",
                                                cancelButtonText: "Hayır",
                                                reverseButtons: true
                                            });
                                        }
                                    });
                                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                                    LoadRepair(filter);
                                }
                                else {
                                    ScreenMessage("error", "İşlem Başarısız", result.Message);
                                }
                            },
                            error: function (err) {
                                ScreenMessage("error", "Hata Oluştu", err.Message);
                            }
                        });
                        //}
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
            Swal.fire({
                text: "EMMA’da yazılım yüklenip log kontrolü sağlandı mı?",
                title: "Kalite Kontrol Onayı",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Evet",
                cancelButtonText: "Hayır",
                reverseButtons: true
            }).then(function (emmaConfirm) {
                if (emmaConfirm.value) {
                    $.ajax({
                        url: '/Repair/CheckEmmaYazilimKontrol',
                        type: "POST",
                        dataType: "json",
                        data: {
                            'Years': filter.Years,
                            'FormNo': filter.FormNo
                        },
                        success: function (emmaResult) {
                            if (emmaResult.Success) {
                                $.ajax({
                                    url: '/Repair/InitKaliteKontrolModal',
                                    method: "post",
                                    data: filter,
                                    success: function (response) {
                                        if (response.Success) {
                                            Swal.fire({
                                                html: response.Message,
                                                title: "Kalite Kontrol Onayı",
                                                icon: "warning",
                                                showCancelButton: true,
                                                confirmButtonText: "Evet",
                                                cancelButtonText: "Hayır",
                                                reverseButtons: true
                                            }).then(function (result) {
                                                if (result.value) {
                                                    $.ajax({
                                                        url: '/Repair/SaveKaliteKontrolOnay',
                                                        type: "POST",
                                                        dataType: "json",
                                                        data: {
                                                            'Years': filter.Years,
                                                            'FormNo': filter.FormNo
                                                        },
                                                        success: function (result) {
                                                            if (result.Success) {
                                                                $.get('/Function/GetTeslimInfo?Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
                                                                    if (result) {
                                                                        Swal.fire({
                                                                            text: result,
                                                                            title: "Bilgi",
                                                                            icon: "info",
                                                                            showCancelButton: false,
                                                                            confirmButtonText: "Evet",
                                                                            cancelButtonText: "Hayır",
                                                                            reverseButtons: true
                                                                        });
                                                                    }
                                                                });
                                                                ScreenMessage("success", "İşlem Başarılı", result.Message);
                                                                LoadRepair(filter);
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
                                            });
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
                                ScreenMessage("error", "Hata Oluştu", emmaResult.Message);
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            });
        }        
    } else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitOnarimModal() {
    if (filter.ObjId != "") {
        filter.Years = $("#dYears").val().trim();
        filter.FormNo = formNo;
        if (filter.ImeiNo == filter.ImeiNo2) {
            Swal.fire({
                text: 'ImeiNo1 ve ImeniNo2 Aynı Olamaz.',
                title: "Bilgi",
                icon: "info",
                showCancelButton: false,
                confirmButtonText: "Evet",
                cancelButtonText: "Hayır",
                reverseButtons: true
            });
        };
        $.ajax({
            url: '/Repair/InitOnarimModal',
            method: "post",
            data: filter,
            success: function (response) {
                if (response.Success) {
                    if (response.Message != "OK") {
                        ScreenMessage("success", "İşlem Başarılı", response.Message);
                    }
                    else {
                        ScreenMessage("error", "İşlem Başarısız", response.Message);
                    }
                    FormNoSelected();
                }
                else {
                    ScreenMessage("error", "İşlem Başarısız", response.Message);
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
        $.get('/Function/GetArizaliT40ParcaDegis?ImeiNo=' + filter.ImeiNo + '&Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
            if (result != 0) {
                Swal.fire({
                    text: 'Cihaz üretici tarafından problemli çıkmış.042120100040 kodundan parça değişimi yapmalısınız!!',
                    title: "Bilgi",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
        });
        $.get('/Function/GetSeriNoUygunmu?Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
            if (result != 0) {
                Swal.fire({
                    text: 'Lütfen Seri no bilgisini kontrol edilip, doğru seri no bilgisini giriniz!',
                    title: "Bilgi",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
        });
        $.get('/Function/GetCokluGirisUyari?ImeiNo=' + filter.ImeiNo + '&Years=' + filter.Years + '&FormNo=' + filter.FormNo, function (result) {
            if (result != 0) {
                Swal.fire({
                    text: 'Cihazın servise çoklu gelişi mevcut! Lütfen eski gelişlerini kontrol edin!',
                    title: "Bilgi",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
        });
        $.get('/Function/GetTamir90Gun?ImeiNo=' + filter.ImeiNo, function (result) {
            if (result != "OK") {
                Swal.fire({
                    text: 'Bu cihaz serviste 90 gün içerisinde işlem görmüş!',
                    title: "Bilgi",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
        });
        $.get('/Function/GetImeiDesc?ImeiNo=' + filter.ImeiNo, function (result) {
            if (result != "") {
                Swal.fire({
                    text: result,
                    title: "Bilgi - Imei No Açıklama",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
};

function InitNokiaGeriDonusModal() {
    if (filter.ObjId != "") {
        filter.ImeiNo = $("#dImeiNo").val().trim();
        $.ajax({
            url: '/Repair/InitNokiaGeriDonusModal',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divNokiaGeriDonusModal").html(result);
                $("#modalNokiaGeriDonus").modal("show");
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

function SaveNokiaGeriDonus() {
    var data = {
        Note: $("#onDescription").val().trim(),
        OzelOnay: $("#onOzelOnay").is(":checked") ? "TRUE" : "FALSE",
        FormNo: formNo,
        Years: $("#dYears").val().trim(),
        isForKVK: isForKVK
    };

    $.ajax({
        url: '/Repair/SaveNokiaGeriDonus',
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

function GspnParcaGetir() {
    console.log(filter);
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/GspnParcaGetir',
            method: "post",
            data: filter,
            success: function (result) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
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