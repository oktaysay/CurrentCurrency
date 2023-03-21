"use strict";

var filter;
var dokumanlarLoad = false;
var videoLoad = false;

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('Objid');
    if (objId != null) {
        var filter = {
            Objid: objId
        };
        //FormNoSelected(objId);
        LoadDelivery(filter);
    }
});


function LoadDelivery(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divDelivery");
    $.ajax({
        url: "/Delivery/FilterDelivery",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpFormNo', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                //if (Object.keys(result).length == 1) {
                //    $('#drpFormNo').val(result[0].Value).trigger('change.select2');
                //}
                //else {
                //    $('#drpFormNo').val($('#drpFormNo option:eq(1)').val().trim()).trigger('change.select2');
                //}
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
            url: '/Delivery/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("ObjId").value = result.ObjId;
                document.getElementById("ObjVersion").value = result.ObjVersion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                document.getElementById("dYears").value = result.Years;
                document.getElementById("dContract").value = result.Contract;
                document.getElementById("dDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("dLabaAktaran").value = result.LabaAktaran;
                document.getElementById("dImeiNo").value = result.ImeiNo;
                document.getElementById("dTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("dState").value = result.dModel.Objstate;
                document.getElementById("FormState").value = result.State;
                document.getElementById("dLocalState").value = result.LocalState;
                document.getElementById("dServisKabulNo").value = result.ServisKabulNo != 0 ? result.ServisKabulNo : '';
                document.getElementById("dKaporaTutar").value = result.KaporaTutar != 0 ? result.KaporaTutar.toLocaleString("tr-TR") : '';
                //#region Elements
                document.getElementById("dCustomerNo").value = result.CustomerNo;
                document.getElementById("dCustomerName").value = result.CustomerName;
                document.getElementById("dCity").value = result.City;
                document.getElementById("dCounty").value = result.County;
                document.getElementById("dMusteriAransin").checked = result.MusteriAransin;
                document.getElementById("dIsSpecialCustomer").checked = result.IsSpecialCustomer;
                document.getElementById("dLhubStatu").value = result.LhubStatu;
                document.getElementById("dAddr1").value = result.Addr1;
                document.getElementById("dAddr2").value = result.Addr2;
                document.getElementById("dPhone").value = result.Phone;
                document.getElementById("dZincirSwapImei").value = result.ZincirSwapImei;
                document.getElementById("dHizmet10Gun").checked = result.Hizmet10Gun;
                document.getElementById("dKaydiAlan").value = result.KaydiAlan;
                document.getElementById("dLabaAktaran").value = result.LabaAktaran;
                document.getElementById("dTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("dPriceApprovedBy").value = result.PriceApprovedBy;
                document.getElementById("dDeliveredBy").value = result.DeliveredBy;
                document.getElementById("dTeslimAlan").value = result.TeslimAlan;
                document.getElementById("dDiscount").value = result.Discount != 0 ? result.Discount.toLocaleString("tr-TR") : '';
                document.getElementById("dLabourPrice").value = result.LabourPrice != 0 ? result.LabourPrice.toLocaleString("tr-TR") : '';
                document.getElementById("dComponentPrice").value = result.ComponentPrice != 0 ? result.ComponentPrice.toLocaleString("tr-TR") : '';
                document.getElementById("dAgFaturaTutar").value = result.AgFaturaTutar != 0 ? result.AgFaturaTutar.toLocaleString("tr-TR") : '';
                document.getElementById("dTotalPrice").value = result.TotalPrice != 0 ? result.TotalPrice.toLocaleString("tr-TR") : '';
                document.getElementById("dNetPrice").value = result.NetPrice != 0 ? result.NetPrice.toLocaleString("tr-TR") : '';
                document.getElementById("dNetPriceEuro").value = result.NetPriceEuro != 0 ? result.NetPriceEuro.toLocaleString("tr-TR") : '';
                document.getElementById("dNetPriceKdvInclude").value = result.NetPriceKdvInclude != 0 ? result.NetPriceKdvInclude.toLocaleString("tr-TR") : '';
                document.getElementById("dIssuedInvoicePrice").value = result.IssuedInvoicePrice != 0 ? result.IssuedInvoicePrice.toLocaleString("tr-TR") : '';
                document.getElementById("dTse").checked = result.dModel.Tse;
                document.getElementById("dTseCertificate").checked = result.dModel.TseCertificate;
                //#endregion
                //#region OtherElements
                document.getElementById("cbUrunGrubu").value = result.dModel.UrunGrubu;
                document.getElementById("cbUrunModel").value = result.dModel.UrunModel;
                document.getElementById("cbPartNo").value = result.dModel.PartNo;
                document.getElementById("cbPartCatalogDescription").value = result.dModel.PartCatalogDescription;
                document.getElementById("cbPartNo2").value = result.dModel.PartNo;
                document.getElementById("cbImeiNo").value = result.dModel.ImeiNo;
                document.getElementById("cbSerialNo").value = result.dModel.SerialNo;
                document.getElementById("cbKilit").value = result.dModel.Kilit;
                document.getElementById("cbHw").value = result.dModel.Hw;
                document.getElementById("cbKrc").value = result.dModel.Krc;
                document.getElementById("cbCafeId").value = result.dModel.CafeId;
                document.getElementById("cbPYear").value = result.dModel.PYear;
                document.getElementById("cbPWeek").value = result.dModel.PWeek;
                document.getElementById("cbIrsTarihi").value = result.dModel.IrsTarihi;
                document.getElementById("cbWarrantyType").value = result.dModel.WarrantyType;


                document.getElementById("cbEndUser").value = result.dModel.EndUser;

                //$('#cbEndUser').val(result.dModel.EndUser).trigger('change');

                document.getElementById("cbEndUserCity").value = result.dModel.EndUserCity;
                document.getElementById("cbEndUserCounty").value = result.dModel.EndUserCounty;

                //document.getElementById("cbEndUserCity").value = result.dModel.EndUserCity;
                //document.getElementById("cbEndUserCounty").value = result.dModel.EndUserCounty;
                //if (result.dModel && result.dModel.EndUserCity) {
                //    $('#cbEndUserCity').val(result.dModel.EndUserCity).trigger('change');

                //    if (result.dModel.EndUserCounty) {
                //        getCounties(result.dModel.EndUserCity, result.dModel.EndUserCounty, '#cbEndUserCounty');
                //    }
                //}
                //if (result.dModel && result.dModel.VergiDairesi) {
                //    $('#cbVergiDairesi').val(result.dModel.VergiDairesi).trigger('change');
                //}

                document.getElementById("cbEndUserAddr1").value = result.dModel.EndUserAddr1;
                document.getElementById("cbEndUserAddr2").value = result.dModel.EndUserAddr2;
                document.getElementById("cbPsn").value = result.dModel.Psn;
                document.getElementById("cbContactPhone").value = result.dModel.ContactPhone;
                document.getElementById("cbEmail").value = result.dModel.Email;
                document.getElementById("cbEndUserPhone").value = result.dModel.EndUserPhone;
                document.getElementById("cbEndUserPhone2").value = result.dModel.EndUserPhone2;
                document.getElementById("cbVergiDairesi").value = result.dModel.VergiDairesi;
                document.getElementById("cbVergiAciklama").value = result.dModel.VergiAciklama;
                document.getElementById("cbVergiNo").value = result.dModel.VergiNo;

                document.getElementById("dSikayet").value = result.dModel.Sikayet;

                var filterFormNo = {
                    FormNo: result.FormNo,
                    Years: result.Years
                };

                //#endregion
                LoadServiceComplaint(result.Years, result.FormNo, false, false);
                LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.dModel.CommodityCode, false, false);
                LoadServiceAccidentAssurance(result.Years, result.FormNo, false, false);
                LoadReceivedItem(result.Years, result.FormNo, false, false);
                //LoadComplaintRepairInfo(result.Years, result.FormNo);                
                LoadServiceRepair(result.Years, result.FormNo, result.CommodityCode, false, false, false, false);
                LoadServiceRequest(result.Years, result.FormNo);
                LoadServiceDepositInformation(result.Years, result.FormNo);
                LoadServiceComplaintOlds(result.dModel.ImeiNo, result.FormNo, false, false);
                LoadServiceInvoice(result.Years, result.FormNo);
                LoadServiceRepairSerialSwapInfo(result.Years, result.FormNo, false, false);
                LoadServicePayment(result.Years, result.FormNo, true, true);
                LoadServiceReturn(result.Years, result.FormNo, true, true);
                LoadServiceSpecialNote(result.Years, result.FormNo);
                LoadServiceTransHist(result.Years, result.FormNo, false, false);
                LoadServiceDeliveryDescription(result.Years, result.FormNo, true, false, true);
                LoadServicePriceRefund(result.Years, result.FormNo, true, true, true);
                LoadServiceTransactionHistoryHigh(result.Years, result.FormNo, false, false);
                //reloadDocuments(result.Years, result.FormNo);
                LoadSurvey(result.Years, result.FormNo);
                if (result.dModel.Gd) {
                    document.getElementById("cbWarrantyInclude").value = "Garanti Dahil";
                    $('#cbWarrantyInclude').removeClass("red darken-4 text-white");
                    $('#cbWarrantyInclude').addClass("green darken-1 text-white");
                } else {
                    document.getElementById("cbWarrantyInclude").value = "Garanti Hariç";
                    $('#cbWarrantyInclude').removeClass("green darken-1 text-white");
                    $('#cbWarrantyInclude').addClass("red darken-4 text-white");
                }

                filter = {
                    Objid: Objid,
                    FormNo: result.FormNo,
                    Years: result.Years,
                    State: result.dModel.State,
                    LocalState: result.dModel.LocalState,
                    Contract: result.Contract,
                    Objstate: result.dModel.Objstate
                };

                DoubleClickDiv("TeslimatCagriBilgileri", filter, UpdateDeliveryCagriBilgileri, "~/Views/Delivery/Partial/Update/_UpdateCagriBilgileri.cshtml");
                DoubleClickDiv("DeliveryDiger", filterFormNo, UpdateDeliveryCagriBilgileriDiger, "~/Views/Delivery/Partial/Update/_UpdateDiger.cshtml");
                DoubleClickDiv("DeliveryEmanet", filterFormNo, UpdateDeliveryCagriBilgileriEmanet, "~/Views/Delivery/Partial/Update/_UpdateEmanet.cshtml");
                DoubleClickDiv("DeliveryMusteri", filter, UpdateDeliveryCagriBilgileriMüsteri, "~/Views/Delivery/Partial/Update/_UpdateMusteri.cshtml");
                DoubleClickDiv("DeliveryFaturaBilgileri", filterFormNo, UpdateDeliveryCagriBilgileriFaturaBilgileri, "~/Views/Delivery/Partial/Update/_UpdateFaturaBilgileri.cshtml");
                DoubleClickDiv("divHeaderBayi", filter, UpdateDeliveryHeaderBayi, "~/Views/Delivery/Partial/Update/_UpdateGenelBilgilerBayi.cshtml");

                $('#dokumanlar').html("");
                $('#video').html("");
                dokumanlarLoad = false;
                videoLoad = false;
                var divDeliveryMenu = new BootstrapMenu('#divDelivery', {
                    actionsGroups: [
                        ['TeslimEt'], ['TkKaydiBekliyor'], ['TahsilatBekliyor'], ['OzelNotModal'], ['DeliveryForm'], ['IrsaliyeModal'], ['IrsaliyeModalMusteri'], ['IrsaliyeModalAkillimGuvende'], ['Barcode'],
                        ['IkiOnarimliPaketFiyati', 'TekOnarimliPaketFiyati'], ['IkiOnarimliPaketSat', 'TekOnarimliPaketSat'], ['SertifikaBas','PrintQrCode']
                    ],
                    actions: {
                        TeslimEt: {
                            name: 'Teslim Et',
                            onClick: function () {
                                InitTeslimEt();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkDeliver(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        TkKaydiBekliyor: {
                            name: 'TK Kaydı Bekliyor',
                            onClick: function () {
                                SaveTkKaydiBekliyor();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkAwaitTkRecord(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        TahsilatBekliyor: {
                            name: 'Tahsilat Bekliyor',
                            onClick: function () {
                                SaveTahsilatBekliyor();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkAwaitPayment(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        OzelNotModal: {
                            name: 'Özel Not Tanımlama',
                            onClick: function () {
                                InitOzelNotModal();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkSpecialNote(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        DeliveryForm: {
                            name: 'Teslimat Formu',
                            onClick: function () {
                                printDeliveryForm();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return true;
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IrsaliyeModal: {
                            name: 'İrsaliye Oluştur',
                            onClick: function () {
                                InitIrsaliyeModal();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkCreateDespatch(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IrsaliyeModalMusteri: {
                            name: 'İrsaliye Oluştur - Müşteri',
                            onClick: function () {
                                InitIrsaliyeModalMusteri();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkCreateDespatchCust(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IrsaliyeModalAkillimGuvende: {
                            name: 'İrsaliye Oluştur - Akıllım Güvende',
                            onClick: function () {
                                InitIrsaliyeModalAkillimGuvende();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkCreateDespatchSafe(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        Barcode: {
                            name: 'Barkod Bas',
                            onClick: function () {
                                printBarcode();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return true;
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IkiOnarimliPaketFiyati: {
                            name: 'FixPack - İki Onarımlı Paket Fiyatı',
                            onClick: function () {
                                FixPackIkiOnarimliPaketFiyati();
                            },
                            isEnabled: function () {
                                return false;
                                //var Objid = $("#drpFormNo").val().trim();
                                //if (Objid != null && Objid != 0) {
                                //    return checkFixPackPackTwo(filter);
                                //}
                                //else {
                                //    return false;
                                //}
                            }
                        },
                        TekOnarimliPaketFiyati: {
                            name: 'FixPack - Tek Onarımlı Paket Fiyatı',
                            onClick: function () {
                                FixPackTekOnarimliPaketFiyati();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkFixPackPackOne(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IkiOnarimliPaketSat: {
                            name: 'FixPack - İki Onarımlı Paket Sat',
                            onClick: function () {
                                FixPackIkiOnarimliPaketSat();
                            },
                            isEnabled: function () {
                                return false;
                                //var Objid = $("#drpFormNo").val().trim();
                                //if (Objid != null && Objid != 0) {
                                //    return checkFixPackSaleTwo(filter);
                                //}
                                //else {
                                //    return false;
                                //}
                            }
                        },
                        TekOnarimliPaketSat: {
                            name: 'FixPack - Tek Onarımlı Paket Sat',
                            onClick: function () {
                                FixPackTekOnarimliPaketSat();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkFixPackSaleOne(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        SertifikaBas: {
                            name: 'Yenileme Sertifikası Bas',
                            onClick: function () {
                                printSertifika();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return true;
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        PrintQrCode: {
                            name: 'Qr Barcode Bas',
                            onClick: function () {
                                printQrBarcode();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return true;
                                }
                                else {
                                    return false;
                                }
                            }
                        }
                    }
                });
                var faturaBilgileriMenu = new BootstrapMenu('#faturaBilgileri', {
                    actionsGroups: [
                        ['FaturaOlustur'], ['FaturaIptalEt'], ['FaturaGoster'], ['CancelMatchClose'], ['IrsaliyeModal']
                    ],
                    actions: {
                        FaturaOlustur: {
                            name: 'Fatura Oluştur',
                            onClick: function () {
                                FaturaOlustur();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkCreateInvoice(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        FaturaIptalEt: {
                            name: 'Fatura İptal et',
                            onClick: function () {
                                FaturaIptalEt();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    console.dir(filter);
                                    return checkCancelInvoice(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        FaturaGoster: {
                            name: 'Fatura Göster',
                            onClick: function () {
                                FaturaGoster();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkShowInvoice(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        CancelMatchClose: {
                            name: 'Kapama/Eşleme Kaydını İptal Et',
                            onClick: function () {
                                InitCancelMatchClose();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkCancelMatchClose(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        },
                        IrsaliyeModal: {
                            name: 'İrsaliye Oluştur',
                            onClick: function () {
                                InitIrsaliyeModal();
                            },
                            isEnabled: function () {
                                var Objid = $("#drpFormNo").val().trim();
                                if (Objid != null && Objid != 0) {
                                    return checkDeliveryDespatchModal(filter);
                                }
                                else {
                                    return false;
                                }
                            }
                        }
                    }
                });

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
        ClearAll("divDelivery");
    }
    setTimeout(() => {
        ShowPopup("divDelivery");
    }, 1000);
};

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

function CheckUserCanUpdateDiscount() {
    $.ajax({
        url: '/Delivery/CheckUserCanUpdateDiscount',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                $("#dDiscount").removeAttr("disabled", '');
            } else {
                $("#dDiscount").attr("disabled", '');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function CheckKvkSpecialNote() {
    $.ajax({
        url: '/Delivery/CheckKvkSpecialNote',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                $("#cbSpecialNote").removeAttr("hidden", '');
                document.getElementById("cbSpecialNote").value = "OZEL";
                $('#cbSpecialNote').addClass("red darken-4 text-white");
                document.getElementById("cbSpecialNote").classList.remove('bg-success');
            } else {
                $("#cbSpecialNote").attr("hidden", '');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}


function checkCancelMatchClose(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCancelMatchClose',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hCancelMatchClose").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hCancelMatchClose").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkCancelInvoice(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCancelInvoice',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hCancelMatchClose").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hCancelMatchClose").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkShowInvoice(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckShowInvoice',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hCancelMatchClose").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hCancelMatchClose").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    console.dir(response);
    return response;
};

function checkShowMatchClose() {
    $.ajax({
        async: false,
        url: '/Delivery/CheckShowMatchClose',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                $("#hShowMatchClose").addClass("disabled"); // Disabled Clasını ekler
            }
            else {
                $("#hShowMatchClose").removeClass("disabled"); // Disabled Classını siler
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function checkMatchClose() {
    $.ajax({
        async: false,
        url: '/Delivery/CheckMatchClose',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                $("#hMatchClose").addClass("disabled"); // Disabled Clasını ekler
            }
            else {
                $("#hMatchClose").removeClass("disabled"); // Disabled Classını siler
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

//function checkShowInvoice() {
//    $.ajax({
//        url: '/Delivery/CheckShowInvoice',
//        type: "POST",
//        dataType: "json",
//        contentType: "application/json; charset=utf-8",
//        data: JSON.stringify(filter),
//        success: function (result) {
//            if (result == 0) {
//                $("#hShowInvoice").addClass("disabled"); // Disabled Clasını ekler
//            }
//            else {
//                $("#hShowInvoice").removeClass("disabled"); // Disabled Classını siler
//            }
//        },
//        error: function (err) {
//            ScreenMessage("error", "Hata Oluştu", err.Message);
//        }
//    });
//}

function checkCreateInvoice(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCreateInvoice',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hCreateInvoice").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hCreateInvoice").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkDeliveryDespatchModal(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckDeliveryDespatchModal',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hIrsaliyeModal").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hIrsaliyeModal").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkFixPackSaleOne(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckFixPackSaleOne',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hFixPackSaleOne").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hFixPackSaleOne").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkFixPackSaleTwo(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckFixPackSaleTwo',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hFixPackSaleTwo").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hFixPackSaleTwo").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkFixPackPackOne(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckFixPackPackOne',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hFixPackPackOne").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hFixPackPackOne").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkFixPackPackTwo(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckFixPackPackTwo',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hFixPackPackTwo").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hFixPackPackTwo").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkCreateDespatchSafe(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCreateDespatchSafe',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                // $("#hDespatchCreateSafe").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                // $("#hDespatchCreateSafe").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkCreateDespatchCust(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCreateDespatchCust',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hDespatchCreateCust").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hDespatchCreateCust").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkCreateDespatch(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckCreateDespatch',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hDespatchCreate").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hDespatchCreate").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};


function checkDeliver(filter) {
    var resDeliver = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckDeliver',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hDeliver").addClass("disabled"); // Disabled Clasını ekler
                //return false;
                resDeliver = false;
            }
            else {
                //$("#hDeliver").removeClass("disabled"); // Disabled Classını siler
                //return true;
                resDeliver = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return resDeliver;
};


function checkAwaitTkRecord(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckAwaitTkReport',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hAwaitTkRecord").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hAwaitTkRecord").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
}

function checkAwaitPayment(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckAwaitPayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                //$("#hAwaitPayment").addClass("disabled"); // Disabled Clasını ekler
                response = false;
            }
            else {
                //$("#hAwaitPayment").removeClass("disabled"); // Disabled Classını siler
                response = true;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    return response;
};

function checkSpecialNote(filter) {
    var response = false;
    $.ajax({
        async: false,
        url: '/Delivery/CheckSpecialNote',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result == 0) {
                // $("#hSpecialNote").addClass("disabled"); // Disabled Clasını ekler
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

function LoadServiceRequest(Years, FormNo) {
    //LoadRegisteredDivsHtml('DeliveryDiger');

    $.ajax({
        url: '/Delivery/GetServiceRequest',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            document.getElementById("othTk").checked = result.Tk;
            document.getElementById("othOzelGarantiBilgisi").value = result.OzelGarantiBilgisi;
            document.getElementById("othKargo").value = result.Kargo;
            document.getElementById("othKullaniciKodu").value = result.KullaniciKodu;
            document.getElementById("othDoa").checked = result.Doa;
            document.getElementById("othKargo2").checked = result.Kargo2;
            document.getElementById("othKargoTeslimatNo").value = result.KargoTeslimatNo;
            document.getElementById("othAltBayiKodu").value = result.AltBayiKodu;
            document.getElementById("othAltUnvan").value = result.AltUnvan;
            document.getElementById("othAltBayiAddr").value = result.AltBayiAddr;

            //var deliveryDiger = {
            //    'ObjId': $('#ObjId').val().trim(),
            //    'ObjVersion': $('#ObjVersion').val().trim(),
            //    'Tk': result.Tk,
            //    'OzelGarantiBilgisi': result.OzelGarantiBilgisi,
            //    'Kargo': result.Kargo,
            //    'KullaniciKodu': result.KullaniciKodu,
            //    'Doa': result.Doa,
            //    'Kargo2': result.Kargo2,
            //    'AltUnvan': result.AltUnvan,
            //    'AltBayiKodu': result.AltBayiKodu,
            //    'KargoTeslimatNo': result.KargoTeslimatNo,
            //    'AltBayiAddr': result.AltBayiAddr,
            //}

        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", result.Message);
            document.getElementById("othTk").checked = false;
            document.getElementById("othOzelGarantiBilgisi").value = "";
            document.getElementById("othKargo").value = "";
            document.getElementById("othKullaniciKodu").value = "";
            document.getElementById("othDoa").checked = false;
            document.getElementById("othKargo2").checked = false;
            document.getElementById("othKargoTeslimatNo").value = "";
            document.getElementById("othAltBayiKodu").value = "";
            document.getElementById("othAltUnvan").value = "";
            document.getElementById("othAltBayiAddr").value = "";
        }
    });

};

function LoadServiceDepositInformation(Years, FormNo) {

    $.ajax({
        url: '/Delivery/GetServiceDepositInformation',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            //LoadRegisteredDivsHtml('DeliveryEmanet')

            document.getElementById("sdiEmanetOrjId").value = result.Objid;
            document.getElementById("sdiEmanetOrjVersion").value = result.Objversion;

            document.getElementById("sdiEmanetImeiNo").value = result.EmanetImeiNo;
            //document.getElementById("sdiEmanetVerilisTrh").value = result.EmanetVerilisTrh;
            //document.getElementById("sdiEmanetGeriAlisTrh").value = result.EmanetGeriAlisTrh;
            if (result.EmanetVerilisTrh) {
                document.getElementById("sdiEmanetVerilisTrh").value = moment(result.EmanetVerilisTrh).format('DD.MM.YYYY HH:mm');
            }
            if (result.EmanetGeriAlisTrh) {
                document.getElementById("sdiEmanetGeriAlisTrh").value = moment(result.EmanetGeriAlisTrh).format('DD.MM.YYYY HH:mm');
            }
            document.getElementById("sdiAciklama").value = result.Aciklama;
            document.getElementById("sdiAlanKullanici").value = result.AlanKullanici;

            //var deliveryEmanet = {
            //    'FormNo': FormNo,
            //    'Years': $('#dYears').val().trim(),
            //    'ObjId': $('#sdiEmanetOrjId').val().trim(),
            //    'ObjVersion': $('#sdiEmanetOrjVersion').val().trim(),
            //    'EmanetImeiNo': $('#sdiEmanetImeiNo').val().trim(),
            //    'EmanetVerilisTrh': $('#sdiEmanetVerilisTrh').val().trim(),
            //    'EmanetGeriAlisTrh': $('#sdiEmanetGeriAlisTrh').val().trim(),
            //    'Aciklama': $('#sdiAciklama').val().trim(),
            //    'AlanKullanici': $('#sdiAlanKullanici').val().trim(),
            //}

            //DoubleClickDiv("DeliveryEmanet", filter, null, "~/Views/Delivery/Partial/Update/_UpdateEmanet.cshtml", deliveryEmanet);


        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
            document.getElementById("sdiEmanetImeiNo").value = "";
            document.getElementById("sdiEmanetVerilisTrh").value = "";
            document.getElementById("sdiEmanetGeriAlisTrh").value = "";
            document.getElementById("sdiAciklama").value = "";
            document.getElementById("sdiAlanKullanici").value = "";
        }
    });

};

function LoadServiceInvoice(Years, FormNo) {
    $.ajax({
        url: '/Delivery/GetServiceInvoice',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            //LoadRegisteredDivsHtml('DeliveryFaturaBilgileri');
            if (result.InvoiceDate) {
                document.getElementById("siInvoiceDate").value = new Date(parseInt(result.InvoiceDate.substr(6))).toLocaleDateString("tr-tr");
            }
            if (result.CustomerEndUser == "B") {
                document.getElementById("siBayi").checked = true;
                $("#siBayi").trigger("change");
            }
            else if (result.CustomerEndUser == "M") {
                document.getElementById("siMusteri").checked = true;
                $("#siMusteri").trigger("change");
            }
            document.getElementById("siObjId").value = result.ObjId;
            document.getElementById("siObjVersion").value = result.ObjVersion;

            document.getElementById("siGrossDiscount").value = result.GrossDiscount.toLocaleString("tr-TR");
            document.getElementById("siDiscount").value = result.Discount.toLocaleString("tr-TR");
            document.getElementById("siOdemeTutari").value = result.OdemeTutari.toLocaleString("tr-TR");
            document.getElementById("siCustomerNo").value = result.CustomerNo;
            //if (result.CustomerNo) {
            //    $('#siCustomerNo').val(result.CustomerNo).trigger('change');
            //}
            document.getElementById("siCustomerName").value = result.CustomerName;
            document.getElementById("siCity").value = result.City;
            document.getElementById("siCounty").value = result.County;

            //if (result.City) {
            //    $('#siCity').val(result.City).trigger('change');

            //    if (result.County) {
            //        getCounties(result.City, result.County, '#siCounty');
            //    }
            //}
            document.getElementById("siAddr1").value = result.Addr1;
            document.getElementById("siAddr2").value = result.Addr2;
            document.getElementById("siPhone").value = result.Phone;
            document.getElementById("siEndUser").value = result.EndUser;
            document.getElementById("siEndUserCounty").value = result.EndUserCounty;
            document.getElementById("siEndUserCity").value = result.EndUserCity;
            document.getElementById("siInvoiceId").value = result.InvoiceId;
            document.getElementById("siPaymentNo").value = result.PaymentNo;
            //if (result.EndUserCity) {
            //    $('#siEndUserCity').val(result.EndUserCity).trigger('change');

            //    if (result.EndUserCounty) {
            //        getCounties(result.EndUserCity, result.EndUserCounty, 'siEndUserCounty');
            //    }
            //}
            document.getElementById("siEndUserAddr1").value = result.EndUserAddr1;
            document.getElementById("siEndUserAddr2").value = result.EndUserAddr2;
            document.getElementById("siEndUserPhone").value = result.EndUserPhone;
            document.getElementById("siEndUserPhone2").value = result.EndUserPhone2;
            document.getElementById("siVergiDairesi").value = result.VergiDairesi;
            document.getElementById("siVergiAciklama").value = result.VergiAciklama;
            document.getElementById("siVergiNo").value = result.VergiNo;
            document.getElementById("siInvoiceState").value = result.InvoiceState;
            document.getElementById("siEarchiveUrl").value = result.EarchiveUrl;

            //checkCreateInvoice(result);
            //checkShowInvoice(result);
            //checkMatchClose(result);
            //checkShowMatchClose(result);
            //checkCancelMatchClose(result);
            //checkDeliveryDespatchModal(result);

            //var devlieryInvoiceData = {
            //    'ObjId': result.ObjId,
            //    'ObjVersion': result.ObjVersion,
            //    'FormNo': FormNo,
            //    'Years': Years,
            //    'InvoiceDate': $('#siInvoiceDate').val().trim(),
            //    'CustomerEndUser': result.CustomerEndUser,
            //    'GrossDiscount': result.GrossDiscount,
            //    'Discount': result.Discount != 0 ? result.Discount : '',
            //    'OdemeTutari': result.OdemeTutari,
            //    'CustomerNo': result.CustomerNo,
            //    'CustomerName': result.CustomerName,
            //    'City': result.City,
            //    'County': result.County,
            //    'Addr1': result.Addr1,
            //    'Addr2': result.Addr2,
            //    'Phone': result.Phone,
            //    'EndUser': result.EndUser,
            //    'EndUserCity': result.EndUserCity,
            //    'EndUserCounty': result.EndUserCounty,
            //    'EndUserAddr1': result.EndUserAddr1,
            //    'EndUserAddr2': result.EndUserAddr2,
            //    'EndUserPhone': result.EndUserPhone,
            //    'EndUserPhone2': result.EndUserPhone2,
            //    'VergiDairesi': result.VergiDairesi,
            //    'VergiAciklama': result.VergiAciklama,
            //    'VergiNo': result.VergiNo
            //};
            filter.PaymentNo = result.PaymentNo;
            filter.InvoiceId = result.InvoiceId;
            filter.CustomerNo = result.CustomerNo;
            //DoubleClickDiv("DeliveryFaturaBilgileri", filter, null, "~/Views/Delivery/Partial/Update/_UpdateFaturaBilgileri.cshtml", devlieryInvoiceData);
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", result.Message);
            document.getElementById("siInvoiceDate").value = "";
            document.getElementById("siGrossDiscount").value = "";
            document.getElementById("siDiscount").value = "";
            document.getElementById("siOdemeTutari").value = "";
            document.getElementById("siCustomerNo").value = "";
            document.getElementById("siCustomerName").value = "";
            document.getElementById("siCity").value = "";
            document.getElementById("siCounty").value = "";
            document.getElementById("siAddr1").value = "";
            document.getElementById("siAddr2").value = "";
            document.getElementById("siPhone").value = "";
            document.getElementById("siEndUser").value = "";
            document.getElementById("siEndUserCounty").value = "";
            document.getElementById("siEndUserCity").value = "";
            document.getElementById("siEndUserAddr1").value = "";
            document.getElementById("siEndUserAddr2").value = "";
            document.getElementById("siEndUserPhone").value = "";
            document.getElementById("siEndUserPhone2").value = "";
            document.getElementById("siVergiDairesi").value = "";
            document.getElementById("siVergiAciklama").value = "";
            document.getElementById("siVergiNo").value = "";
            document.getElementById("siInvoiceId").value = "";
            document.getElementById("siPaymentNo").value = "";
        }
    });

};


$("#btnCagriBilgileriEmanetKaydet").click(function () {
    var data = {
        ObjId: $('#sdiEmanetOrjId').val().trim(),
        ObjVersion: $('#sdiEmanetOrjVersion').val().trim(),
        EmanetGeriAlisTrh: $('#sdiEmanetGeriAlisTrh').val().trim(),
        Aciklama: $('#sdiAciklama').val().trim(),
    }
    ModifyDeliveryCagriBilgileriEmanet(data);
    return false;
});

function ModifyDeliveryCagriBilgileriEmanet(data) {
    $.ajax({
        url: '/Delivery/ModifyDeliveryCagriBilgileriEmanet',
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

function NewServiceSpecialNote(Years, FormNo) {
    $.ajax({
        url: "/Delivery/NewServiceSpecialNote",
        method: "post",
        data: { 'Years': Years, 'FormNo': FormNo }
    });
};


+$("#btnFaturaBilgileriKaydet").click(function (e) {
    e.preventDefault();
});



//$('#updSiCustomerName').change(function (e) {
//    var customerNo = $('#updSiCustomerName').val().trim();

//    $.get('/Delivery/GetCustomersAddressAndPhone?customerId=' + customerNo, function (result) {
//        if (result) {
//            $('#siCustomerName').val($("#siCustomerNo option:selected").text());
//            $('#siCity').val(result.State).trigger('change');
//            $('#siCounty').val(result.County).trigger('change');
//            $('#siAddr1').val(result.Address1);
//            $('#siAddr2').val(result.Address2);
//            $('#siPhone').val(result.Phone);
//        }
//    });
//});



function CallBackDiv(divId) {

    const divIndex = divHtmls.findIndex(a => a.Name == divId);
    if (divIndex != -1) {
        var myDiv = document.getElementById(divHtmls[divIndex].Name);
        myDiv.innerHTML = divHtmls[divIndex].Html.replaceAll('data-content=', 'value=');
        FormNoSelected();
    }

}


function UpdateDeliveryCagriBilgileri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckCagriBilgileri',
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

function UpdateDeliveryCagriBilgileriDiger(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckCagriBilgileriDiger',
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
function UpdateDeliveryCagriBilgileriEmanet(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckCagriBilgileriEmanet',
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

function UpdateDeliveryCagriBilgileriMüsteri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckCagriBilgileriMusteri',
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


function UpdateDeliveryCagriBilgileriFaturaBilgileri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckCagriBilgileriFaturaBilgileri',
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


function UpdateDeliveryHeaderBayi(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/CheckHeaderBayi',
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

function InitTeslimEt() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/InitTeslimEt',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divTeslimEtModal").html(result);
                $("#modalTeslimatTeslimEt").modal("show");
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

function SaveTeslimatTeslimEt() {
    var data = $('#frmTeslimatTeslimEt').serializeObject();
    if (data) {
        $.ajax({
            url: '/Function/SaveTeslimatTeslimEt',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ClearModal('modalTeslimatTeslimEt');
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
}

function SaveTkKaydiBekliyor() {
    var data = filter;
    if (data) {
        $.ajax({
            url: '/Function/SaveTkKaydiBekliyor',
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
}
function SaveTahsilatBekliyor() {
    var data = filter;
    if (data) {
        $.ajax({
            url: '/Function/SaveTahsilatBekliyor',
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
}

function InitOzelNotModal() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divOzelNotModal").html(result);
                LoadServiceSpecialNote($("#dYears").val().trim(), filter.FormNo, false, true, 5, true);
                LoadServiceSpecialNote2($("#dYears").val().trim(), filter.FormNo, false, false, 5, true);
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
        FormNo: filter.FormNo,
        Years: $("#dYears").val().trim(),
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

function FixPackIkiOnarimliPaketFiyati() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/FixPackIkiOnarimliPaketFiyati',
            method: "post",
            data: filter,
            success: function (result) {
                Swal.fire({
                    text: result.Message,
                    icon: "success",
                });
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

function FixPackTekOnarimliPaketFiyati() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/FixPackTekOnarimliPaketFiyati',
            method: "post",
            data: filter,
            success: function (result) {
                Swal.fire({
                    text: result.Message,
                    icon: "success",
                });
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

function FixPackIkiOnarimliPaketSat() {
    if (filter.ObjId != "") {
        Swal.fire({
            text: "FixPack satışını onaylıyormusun?",
            title: "Dikkat",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Evet",
            cancelButtonText: "Hayır",
            reverseButtons: true
        }).then(function (emmaConfirm) {
            if (emmaConfirm.value) {
                $.ajax({
                    url: '/Function/FixPackIkiOnarimliPaketSat',
                    method: "post",
                    data: filter,
                    success: function (result) {
                        if (result.Success) {
                            ScreenMessage("success", "İşlem Başarılı", result.Message);

                        } else {
                            ScreenMessage("error", "Hata Oluştu", result.Message);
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function FixPackTekOnarimliPaketSat() {
    if (filter.ObjId != "") {
        Swal.fire({
            text: "FixPack satışını onaylıyormusun?",
            title: "Dikkat",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Evet",
            cancelButtonText: "Hayır",
            reverseButtons: true
        }).then(function (emmaConfirm) {
            if (emmaConfirm.value) {
                $.ajax({
                    url: '/Function/FixPackTekOnarimliPaketSat',
                    method: "post",
                    data: filter,
                    success: function (result) {
                        if (result.Success) {
                            ScreenMessage("success", "İşlem Başarılı", result.Message);

                        } else {
                            ScreenMessage("error", "Hata Oluştu", result.Message);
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
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitIrsaliyeModal() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/InitIrsaliyeModal',
            method: "post",
            data: filter,
            success: function (result) {
                //$("#divIrsaliyeModal").html(result);
                //$("#modalIrsaliye").modal("show");
                if (result != '') {

                    window.open('/FormIrsaliyesi/Index?Objid=' + encodeURIComponent(result), '_blank');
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
function SaveIrsaliye() {
    var data = $('#frmIrsaliye').serializeObject();
    console.log(data);
    if (data) {
        $.ajax({
            url: '/Delivery/SaveIrsaliye',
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
}


function LoadTeslimatIrsaliyeFormlar(IrsaliyeNo, AllowInsert, AllowUpdate) {
    var dtServiceTransactionHistoryHigh = $('#dtIrsaliyeFormlar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/TeslimatIrsaliyeFormlar",
            data: { 'irsNo': IrsaliyeNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'IrsNo' },
            { data: 'FormNo' },
            { data: 'StokKodu' },
            { data: 'Imei' },
            { data: 'GarantiTipi' },
            { data: 'SeriNo' },
            { data: 'IletisimNo' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return null;

                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar HistoryHigh">frtip'
    });
    if (AllowInsert) {
        return null;

    }
};

function LoadTeslimatIrsaliyeParcalar(IrsaliyeNo, AllowInsert, AllowUpdate) {
    var dtServiceTransactionHistoryHigh = $('#dtIrsaliyeParcalar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/TeslimatIrsaliyeParcalar",
            data: { 'irsNo': IrsaliyeNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'StokKodu' },
            { data: 'StokTanimi' },
            { data: 'SeriNo' },
            { data: 'Miktar' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return null;

                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar HistoryHigh">frtip'
    });
    if (AllowInsert) {

    }
};
function InitIrsaliyeModalMusteri() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/InitIrsaliyeModalMusteri',
            method: "post",
            data: filter,
            success: function (result) {
                //$("#divIrsaliyeModal").html(result);
                //$("#modalIrsaliye").modal("show");
                if (result != '') {

                    window.open('/FormIrsaliyesi/Index?Objid=' + encodeURIComponent(result), '_blank');
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitIrsaliyeModalAkillimGuvende() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Delivery/InitIrsaliyeModalAkillimGuvende',
            method: "post",
            data: filter,
            success: function (result) {
                //$("#divIrsaliyeModal").html(result);
                //$("#modalIrsaliye").modal("show");
                if (result != '') {

                    window.open('/FormIrsaliyesi/Index?Objid=' + encodeURIComponent(result), '_blank');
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
function FaturaOlustur() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/FaturaOlustur',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success) {
                    if (result.Message) {
                        window.open(result.Message, '_blank');
                    }
                    else {
                        ScreenMessage("success", "İşlem Başarılı");
                        FormNoSelected();
                    }
                    //ScreenMessage("success", "İşlem Başarılı", result.Message);
                    //$("#divIrsaliyeModal").html(result);
                    //$("#modalIrsaliye").modal("show");
                } else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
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
function FaturaGoster() {
    var data = {
        CustomerNo: $('#siCustomerNo').val().trim(),
        InvoiceId: $('#siInvoiceId').val().trim()
    }
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/FaturaGoster',
            method: "post",
            data: data,
            success: function (result) {
                if (result.Success) {
                    window.open(result.Message, '_blank');
                    //ScreenMessage("success", "İşlem Başarılı", result.Message);
                    //$("#divIrsaliyeModal").html(result);
                    //$("#modalIrsaliye").modal("show");
                } else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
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
function FaturaIptalEt() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/FaturaIptalEt',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    FormNoSelected();
                } else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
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
function InitCancelMatchClose() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Function/InitCancelMatchClose',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    FormNoSelected();
                } else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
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

function MngKargoKontrolu() {
    var formNo = $('#drpFormNo option:selected').text();
    var years = $('#dYears').val().trim();
    $.ajax({
        url: '/Delivery/CheckMngKargoStatus',
        method: "post",
        data: { 'years': years, 'formNo': formNo },
        success: function (result) {
            if (result.Success) {
                Swal.fire({
                    text: result.Message,
                    icon: "success",
                });
            } else {
                ScreenMessage("error", "Hata Oluştu", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function printSertifika() {
    var formNo = $("#drpFormNo option:selected").text();
    var years = $("#dYears").val().trim();
    if (formNo != "" && years != "") {
        window.open('/Home/CreateCertificate?Years=' + years + '&FormNo=' + formNo, '_blank');
    };
}