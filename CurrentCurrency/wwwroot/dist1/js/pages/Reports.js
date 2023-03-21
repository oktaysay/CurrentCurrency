"use strict";

var filter;

var resimlerLoad = false;
var dokumanlarLoad = false;
var videoLoad = false;

var dtServiceStates;
function LoadServiceStates(DepartmanKodu) {
    dtServiceStates = $('#dtServiceStates').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/Reports/GetStatesOzelAktarim",
            data: { 'DepartmanKodu': DepartmanKodu }
        },
        columns: [
            { data: 'DepartmanKodu' },
            { data: 'State' },
            { data: 'State', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="ChangeServiceState(\'' + data + '\')"> <i class="far fa-edit"></i></button>'
                },
            }
        ],
    });
};

function ChangeStateTable() {
    var departmanKodu = $('#CreDepartmanKodu').val().trim();
    LoadServiceStates(departmanKodu);
}

function ChangeServiceState(State) {
    var departmanKodu = $('#CreDepartmanKodu').val().trim();
    var description = $('#CreDescription').val().trim();
    var years = $('#sYears').val().trim();
    var formNo = $("#drpFormNo option:selected").text();
    var filter = {
        Years: years,
        FormNo: formNo,
        DepartmanKodu: departmanKodu,
        Description: description,
        LocalState: State
    };
    $.ajax({
        url: "/Reports/ChangeServiceState",
        method: "post",
        data: filter,
        success: function (result) {
            if (result.success) {
                window.location.reload();
            }
            else {
                ScreenMessage("error", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function LoadRequest(filter) {
    $.ajax({
        url: "/Reports/GetServiceRequestFormNo",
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

function LoadRequestHistory(filter) {
    $.ajax({
        url: "/Reports/GetServiceRequestHistoryFormNo",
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
var dtTransQry;
function LoadServiceTransQry(filter) {
    dtTransQry = $('#dtTransQry').DataTable({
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/ServiceTransQry",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'Marka' },
            { data: 'UserId' },
            { data: 'Dated', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'DepartmanKodu' },
            { data: 'State' },
            { data: 'ImeiNo' },
            { data: 'GroupDesc' },
            { data: 'Description' },
            { data: 'LastTime' },
            { data: 'TotalDate' },
            { data: 'TotalTime' },
            { data: 'TotalTimeSer' },
            { data: 'PartNo' },
            { data: 'SalesModel' },
            { data: 'Sikayetler' },
            { data: 'TeslimatAciklamalari' },
            { data: 'Kargo' },
            { data: 'Kargo1' },
            { data: 'FirstContract' },
            { data: 'CafeId' },
            { data: 'GD', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'Fiyat' },
            { data: 'EndUser' },
            { data: 'IscilikTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'FaturaNo' },
            { data: 'CustomerNo' },
            { data: 'Phone' },
            { data: 'ModelTanimi' },
            { data: 'Bayiadi' },
            { data: 'KullaniciSite' },
            { data: 'Channel' },
            { data: 'IsSpecialCustomer', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'IslemTarihi', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } }
        ]
    });

    $('#tq_export_excel').on('click', function (e) {
        e.preventDefault();
        dtTransQry.button(0).trigger();
    });

    $('#tq_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtTransQry.button(1).trigger();
    });

    $('#tq_export_print').on('click', function (e) {
        e.preventDefault();
        dtTransQry.button(2).trigger();
    });
};

function ServiceRequestSelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var ObjId = $("#drpFormNo").val().trim();
    if (ObjId != "" && ObjId != 0) {
        $.ajax({
            url: '/Reports/ServiceRequestSelected',
            type: "POST",
            dataType: "json",
            data: { 'ObjId': ObjId },
            success: function (result) {
                filter = result.dModel;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                document.getElementById("sYears").value = result.Years;
                document.getElementById("sContract").value = result.Contract;
                document.getElementById("sDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("sState").value = result.State;
                document.getElementById("sLocalState").value = result.LocalState;
                document.getElementById("sTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("sToContract").value = result.ToContract;
                document.getElementById("sKargoGonderiNo").value = result.KargoGonderiNo;
                document.getElementById("sGrms").value = result.Grms;
                document.getElementById("sCustomerNo").value = result.CustomerNo;
                document.getElementById("sCustomerName").value = result.CustomerName;
                document.getElementById("sCity").value = result.City;
                document.getElementById("sCounty").value = result.County;
                document.getElementById("sSerialNo").value = result.SerialNo;
                document.getElementById("sTk").checked = result.Tk;
                document.getElementById("sPrevContract").value = result.PrevContract;
                document.getElementById("sKargoTeslimatNo").value = result.KargoTeslimatNo;
                document.getElementById("sAddr1").value = result.Addr1;
                document.getElementById("sAddr2").value = result.Addr2;
                document.getElementById("sPhone").value = result.Phone;
                document.getElementById("sImeiNo").value = result.ImeiNo;
                document.getElementById("sServisKabulNo").value = result.ServisKabulNo != 0 ? result.ServisKabulNo : '';
                document.getElementById("sLhubStatu").value = result.LhubStatu;
                document.getElementById("sZincirSwapImei").value = result.ZincirSwapImei;
                document.getElementById("sKaydiAlan").value = result.KaydiAlan;
                document.getElementById("sLabaAktaran").value = result.LabaAktaran;
                document.getElementById("sTeknisyenKodu2").value = result.TeknisyenKodu;
                document.getElementById("sPriceApprovedBy").value = result.PriceApprovedBy;
                document.getElementById("sDeliveredBy").value = result.DeliveredBy;
                document.getElementById("sTeslimAlan").value = result.TeslimAlan;
                document.getElementById("sLabourPrice").value = result.LabourPrice != 0 ? result.LabourPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sComponentPrice").value = result.ComponentPrice != 0 ? result.ComponentPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sAgFaturaTutar").value = result.AgFaturaTutar != 0 ? result.AgFaturaTutar.toLocaleString("tr-TR") : '';
                document.getElementById("sDiscount").value = result.Discount != 0 ? result.Discount.toLocaleString("tr-TR") : '';
                document.getElementById("sTotalPrice").value = result.TotalPrice != 0 ? result.TotalPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sGrossPrice").value = result.GrossPrice != 0 ? result.GrossPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sNetPrice").value = result.NetPrice != 0 ? result.NetPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sNetPriceEuro").value = result.NetPriceEuro != 0 ? result.NetPriceEuro.toLocaleString("tr-TR") : '';
                document.getElementById("sNetPriceKdvInclude").value = result.NetPriceKdvInclude != 0 ? result.NetPriceKdvInclude.toLocaleString("tr-TR") : '';
                document.getElementById("sIssuedInvoicePrice").value = result.IssuedInvoicePrice != 0 ? result.IssuedInvoicePrice.toLocaleString("tr-TR") : '';
                document.getElementById("sTse").checked = result.dModel.Tse;
                document.getElementById("sTseCertificate").checked = result.dModel.TseCertificate;
                //#endregion
                //#region OtherElements
                document.getElementById("cbUrunGrubu").value = result.dModel.UrunGrubu;
                document.getElementById("cbUrunModel").value = result.dModel.UrunModel;
                document.getElementById("cbPartNo").value = result.dModel.PartNo;
                document.getElementById("cbCommodityCode").value = result.dModel.CommodityCode;
                document.getElementById("cbPartCatalogDescription").value = result.dModel.PartCatalogDescription;
                document.getElementById("cbImeiNo").value = result.dModel.ImeiNo;
                document.getElementById("cbSerialNo").value = result.dModel.SerialNo;
                document.getElementById("cbKilit").value = result.dModel.Kilit;
                document.getElementById("cbHw").value = result.dModel.Hw;
                document.getElementById("cbBbPoNumber").value = result.dModel.BbPoNumber;
                document.getElementById("cbCafeId").value = result.dModel.CafeId;
                document.getElementById("cbPYear").value = result.dModel.PYear;
                document.getElementById("cbPWeek").value = result.dModel.PWeek;
                document.getElementById("cbIrsTarihi").value = result.dModel.IrsTarihi;
                document.getElementById("cbWarrantyType").value = result.dModel.WarrantyType;
                document.getElementById("cbWarrantyType2").value = result.dModel.WarrantyType;
                document.getElementById("cbWarrantyType3").value = result.dModel.WarrantyType;
                document.getElementById("cbCafeId").value = result.dModel.CafeId;

                document.getElementById("cbEndUser").value = result.dModel.EndUser;
                document.getElementById("cbEndUserCity").value = result.dModel.EndUserCity;
                document.getElementById("cbEndUserCounty").value = result.dModel.EndUserCounty;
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

                document.getElementById("cbSikayet").value = result.dModel.Sikayet;
                document.getElementById("cbLhubStatu").value = result.dModel.LhubStatu;

                document.getElementById("othTk").checked = result.dModel.Tk;
                document.getElementById("othOzelGarantiBilgisi").value = result.dModel.OzelGarantiBilgisi;
                document.getElementById("othKargo2").checked = result.dModel.Kargo2;
                document.getElementById("othIsSpecialCustomer").checked = result.dModel.IsSpecialCustomer;
                document.getElementById("othKargo1").value = result.dModel.Kargo1;
                document.getElementById("othMasterAkisNo").value = result.dModel.MasterAkisNo;
                document.getElementById("othGlobalId").value = result.dModel.GlobalId;
                document.getElementById("othTurkcellFormNo").value = result.dModel.TurkcellFormNo;
                document.getElementById("othAltBayiKodu").value = result.dModel.AltBayiKodu;
                document.getElementById("othAltUnvan").value = result.dModel.AltUnvan;
                document.getElementById("othAltBayiAddr").value = result.dModel.AltBayiAddr;
                if (result.dModel.Btar != null) {
                    document.getElementById("othBtar").value = new Date(parseInt(result.dModel.Btar.substr(6))).toLocaleDateString("tr-TR");
                }
                else {
                    document.getElementById("othBtar").value = result.dModel.Btar;
                }
                document.getElementById("othBF").value = result.dModel.BF;
                document.getElementById("othGRef").value = result.dModel.GRef;
                document.getElementById("othFaturaNo").value = result.dModel.FaturaNo;
                document.getElementById("othBelgeTipi").value = result.dModel.BelgeTipi;
                document.getElementById("othImeiNo2").value = result.dModel.ImeiNo2;
                document.getElementById("othEmanetImei2").value = result.dModel.EmanetImei2;
                document.getElementById("othRmaNo").value = result.dModel.RmaNo;
                document.getElementById("othFormatOnay").checked = result.dModel.FormatOnay;
                document.getElementById("othBackup").checked = result.dModel.Backup;
                document.getElementById("othBayiPortal").checked = result.dModel.BayiPortal;
                document.getElementById("othTimPortal").checked = result.dModel.TimPortal;
                document.getElementById("othSonKullanici").checked = result.dModel.SonKullanici;
                document.getElementById("othDoa").checked = result.dModel.Doa;
                document.getElementById("othMusteriAransin").checked = result.dModel.MusteriAransin;
                document.getElementById("othEndUserAnket").checked = result.dModel.EndUserAnket;
                document.getElementById("othSegment").value = result.dModel.Segment;
                document.getElementById("othYuksekSeviyeSebep").value = result.dModel.YuksekSeviyeSebep;
                document.getElementById("othYuksekSeviyeNote").value = result.dModel.YuksekSeviyeNote;
                document.getElementById("othPriceDesc").value = result.dModel.PriceDesc;

                document.getElementById("rKKQualityController").value = result.dModel.QualityController;
                document.getElementById("rKKQualityResult").value = result.dModel.QualityResult;
                document.getElementById("rKKQualitySubResult").value = result.dModel.QualitySubResult;
                document.getElementById("rKKQualityDesc").value = result.dModel.QualityDesc;
                document.getElementById("rKKQualityMainResult").value = result.dModel.QualityMainResult;
                //#endregion
                LoadServiceAccidentAssurance(result.Years, result.FormNo);
                LoadReceivedItem(result.Years, result.FormNo);
                LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.dModel.CommodityCode);
                LoadServiceRepair(result.Years, result.FormNo);
                //LoadServiceRequest(result.Years, result.FormNo);
                LoadServiceDepositInformation(result.Years, result.FormNo);
                LoadServiceComplaintOlds(result.dModel.ImeiNo, result.FormNo);
                LoadServiceRepairSerialSwapInfo(result.Years, result.FormNo);
                LoadServicePayment(result.Years, result.FormNo);
                LoadServiceSpecialNote(result.Years, result.FormNo);
                LoadServiceComplaint(result.Years, result.FormNo);
                LoadServiceTransHist(result.Years, result.FormNo);
                LoadServiceDeliveryDescription(result.Years, result.FormNo);

                LoadServiceTransactionHistoryHigh(result.Years, result.FormNo);
                LoadServiceSpecialNote2(result.Years, result.FormNo);
                LoadServiceFileManager(result.Years, result.FormNo);
                LoadServiceInvoice(result.Years, result.FormNo);
                LoadLhubRepair(result.Years, result.FormNo);
                LoadServicePriceRefund(result.Years, result.FormNo, true, false);
                LoadQualityQuest(result.Years, result.FormNo);
                LoadFormCaseOvw(result.FormNo);
                //reloadFiles(result.Years, result.FormNo);
                //reloadDocuments(result.Years, result.FormNo);
                //reloadVideos(result.Years, result.FormNo);
                LoadSurvey(result.Years, result.FormNo);
                DoubleClickDiv("diger", filter, UpdateGenelBilgilerDiger, null, null);
                DoubleClickDiv("srCustomer", filter, UpdateSRMüsteri, "~/Views/Reports/Partial/_UpdateMusteri.cshtml");

                $('#resimler').html("");
                $('#dokumanlar').html("");
                $('#video').html("");
                resimlerLoad = false;
                dokumanlarLoad = false;
                videoLoad = false;
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                document.getElementById("sYears").value = "";
                document.getElementById("sContract").value = "";
                document.getElementById("sDateEntered").value = "";
                document.getElementById("sState").value = "";;
                document.getElementById("sLocalState").value = "";
                document.getElementById("sTeknisyenKodu").value = "";
                document.getElementById("sToContract").value = "";
                document.getElementById("sKargoGonderiNo").value = "";
                document.getElementById("sGrms").value = "";
                document.getElementById("sCustomerNo").value = "";
                document.getElementById("sCustomerName").value = "";
                document.getElementById("sCity").value = "";
                document.getElementById("sCounty").value = "";
                document.getElementById("sSerialNo").value = "";
                document.getElementById("sTk").checked = "";
                document.getElementById("sPrevContract").value = "";
                document.getElementById("sKargoTeslimatNo").value = "";
                document.getElementById("sAddr1").value = "";
                document.getElementById("sAddr2").value = "";
                document.getElementById("sPhone").value = "";
                document.getElementById("sImeiNo").value = "";
                document.getElementById("sServisKabulNo").value = "";
                document.getElementById("sLhubStatu").value = "";
                document.getElementById("sZincirSwapImei").value = "";
                document.getElementById("sKaydiAlan").value = "";
                document.getElementById("sLabaAktaran").value = "";
                document.getElementById("sTeknisyenKodu").value = "";
                document.getElementById("sPriceApprovedBy").value = "";
                document.getElementById("sDeliveredBy").value = "";
                document.getElementById("sTeslimAlan").value = "";
                document.getElementById("sLabourPrice").value = "";
                document.getElementById("sComponentPrice").value = "";
                document.getElementById("sAgFaturaTutar").value = "";
                document.getElementById("sDiscount").value = "";
                document.getElementById("sTotalPrice").value = "";
                document.getElementById("sGrossPrice").value = "";
                document.getElementById("sNetPrice").value = "";
                document.getElementById("sNetPriceEuro").value = "";
                document.getElementById("sNetPriceKdvInclude").value = "";
                document.getElementById("sIssuedInvoicePrice").value = "";
                //#endregion
                //#region OtherElements
                document.getElementById("cbUrunGrubu").value = "";
                document.getElementById("cbUrunModel").value = "";
                document.getElementById("cbPartNo").value = "";
                document.getElementById("cbPartCatalogDescription").value = "";
                document.getElementById("cbCommodityCode").value = "";
                document.getElementById("cbImeiNo").value = "";
                document.getElementById("cbSerialNo").value = "";
                document.getElementById("cbKilit").value = "";
                document.getElementById("cbHw").value = "";
                document.getElementById("cbKrc").value = "";
                document.getElementById("cbCafeId").value = "";
                document.getElementById("cbPYear").value = "";
                document.getElementById("cbPWeek").value = "";
                document.getElementById("cbIrsTarihi").value = "";
                document.getElementById("cbWarrantyType").value = "";
                document.getElementById("cbWarrantyType2").value = "";
                document.getElementById("cbWarrantyType3").value = "";

                document.getElementById("cbEndUser").value = "";
                document.getElementById("cbEndUserCitty").value = "";
                document.getElementById("cbEndUserCounty").value = "";
                document.getElementById("cbEndUserAddr1").value = "";
                document.getElementById("cbEndUserAddr2").value = "";
                document.getElementById("cbPsn").value = "";
                document.getElementById("cbContactPhone").value = "";
                document.getElementById("cbEmail").value = "";
                document.getElementById("cbEndUserPhone").value = "";
                document.getElementById("cbEndUserPhone2").value = "";
                document.getElementById("cbVergiDairesi").value = "";
                document.getElementById("cbVergiAciklama").value = "";

                document.getElementById("cbSikayet").value = "";
                document.getElementById("cbLhubStatu").value = "";

                document.getElementById("othTk").checked = false;
                document.getElementById("othOzelGarantiBilgisi").value = "";
                document.getElementById("othKargo2").checked = false;
                document.getElementById("othIsSpecialCustomer").checked = false;
                document.getElementById("othKargo1").value = "";
                document.getElementById("othMasterAkisNo").value = "";
                document.getElementById("othGlobalId").value = "";
                document.getElementById("othTurkcellFormNo").value = "";
                document.getElementById("othAltBayiKodu").value = "";
                document.getElementById("othAltUnvan").value = "";
                document.getElementById("othAltBayiAddr").value = "";
                document.getElementById("othBtar").value = "";
                document.getElementById("othBF").value = "";
                document.getElementById("othGRef").value = "";
                document.getElementById("othFaturaNo").value = "";
                document.getElementById("othBelgeTipi").value = "";
                document.getElementById("othImeiNo2").value = "";
                document.getElementById("othEmanetImei2").value = "";
                document.getElementById("othRmaNo").value = "";
                document.getElementById("othFormatOnay").checked = false;
                document.getElementById("othBackup").checked = false;
                document.getElementById("othBayiPortal").checked = false;
                document.getElementById("othTimPortal").checked = false;
                document.getElementById("othSonKullanici").checked = false;
                document.getElementById("othDoa").checked = false;
                document.getElementById("othMusteriAransin").checked = false;
                document.getElementById("othEndUserAnket").checked = false;
                document.getElementById("othSegment").value = "";
                document.getElementById("othYuksekSeviyeSebep").value = "";
                document.getElementById("othYuksekSeviyeNote").value = "";
                document.getElementById("othPriceDesc").value = "";

                document.getElementById("rKKQualityController").value = "";
                document.getElementById("rKKQualityResult").value = "";
                document.getElementById("rKKQualitySubResult").value = "";
                document.getElementById("rKKQualityDesc").value = "";
                document.getElementById("rKKQualityMainResult").value = "";
                //#endregion
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        document.getElementById("sYears").value = "";
        document.getElementById("sContract").value = "";
        document.getElementById("sDateEntered").value = "";
        document.getElementById("sState").value = "";;
        document.getElementById("sLocalState").value = "";
        document.getElementById("sTeknisyenKodu").value = "";
        document.getElementById("sToContract").value = "";
        document.getElementById("sKargoGonderiNo").value = "";
        document.getElementById("sGrms").value = "";
        document.getElementById("sCustomerNo").value = "";
        document.getElementById("sCustomerName").value = "";
        document.getElementById("sCity").value = "";
        document.getElementById("sCounty").value = "";
        document.getElementById("sSerialNo").value = "";
        document.getElementById("sTk").checked = "";
        document.getElementById("sPrevContract").value = "";
        document.getElementById("sKargoTeslimatNo").value = "";
        document.getElementById("sAddr1").value = "";
        document.getElementById("sAddr2").value = "";
        document.getElementById("sPhone").value = "";
        document.getElementById("sImeiNo").value = "";
        document.getElementById("sServisKabulNo").value = "";
        document.getElementById("sLhubStatu").value = "";
        document.getElementById("sZincirSwapImei").value = "";
        document.getElementById("sKaydiAlan").value = "";
        document.getElementById("sLabaAktaran").value = "";
        document.getElementById("sTeknisyenKodu").value = "";
        document.getElementById("sPriceApprovedBy").value = "";
        document.getElementById("sDeliveredBy").value = "";
        document.getElementById("sTeslimAlan").value = "";
        document.getElementById("sLabourPrice").value = "";
        document.getElementById("sComponentPrice").value = "";
        document.getElementById("sAgFaturaTutar").value = "";
        document.getElementById("sDiscount").value = "";
        document.getElementById("sTotalPrice").value = "";
        document.getElementById("sGrossPrice").value = "";
        document.getElementById("sNetPrice").value = "";
        document.getElementById("sNetPriceEuro").value = "";
        document.getElementById("sNetPriceKdvInclude").value = "";
        document.getElementById("sIssuedInvoicePrice").value = "";
        //#endregion
        //#region OtherElements
        document.getElementById("cbUrunGrubu").value = "";
        document.getElementById("cbUrunModel").value = "";
        document.getElementById("cbPartNo").value = "";
        document.getElementById("cbPartCatalogDescription").value = "";
        document.getElementById("cbCommodityCode").value = "";
        document.getElementById("cbImeiNo").value = "";
        document.getElementById("cbSerialNo").value = "";
        document.getElementById("cbKilit").value = "";
        document.getElementById("cbHw").value = "";
        document.getElementById("cbKrc").value = "";
        document.getElementById("cbCafeId").value = "";
        document.getElementById("cbPYear").value = "";
        document.getElementById("cbPWeek").value = "";
        document.getElementById("cbIrsTarihi").value = "";
        document.getElementById("cbWarrantyType").value = "";
        document.getElementById("cbWarrantyType2").value = "";
        document.getElementById("cbWarrantyType3").value = "";

        document.getElementById("cbEndUser").value = "";
        document.getElementById("cbEndUserCitty").value = "";
        document.getElementById("cbEndUserCounty").value = "";
        document.getElementById("cbEndUserAddr1").value = "";
        document.getElementById("cbEndUserAddr2").value = "";
        document.getElementById("cbPsn").value = "";
        document.getElementById("cbContactPhone").value = "";
        document.getElementById("cbEmail").value = "";
        document.getElementById("cbEndUserPhone").value = "";
        document.getElementById("cbEndUserPhone2").value = "";
        document.getElementById("cbVergiDairesi").value = "";
        document.getElementById("cbVergiAciklama").value = "";

        document.getElementById("cbSikayet").value = "";
        document.getElementById("cbLhubStatu").value = "";

        document.getElementById("othTk").checked = false;
        document.getElementById("othOzelGarantiBilgisi").value = "";
        document.getElementById("othKargo2").checked = false;
        document.getElementById("othIsSpecialCustomer").checked = false;
        document.getElementById("othKargo1").value = "";
        document.getElementById("othMasterAkisNo").value = "";
        document.getElementById("othGlobalId").value = "";
        document.getElementById("othTurkcellFormNo").value = "";
        document.getElementById("othAltBayiKodu").value = "";
        document.getElementById("othAltUnvan").value = "";
        document.getElementById("othAltBayiAddr").value = "";
        document.getElementById("othBtar").value = "";
        document.getElementById("othBF").value = "";
        document.getElementById("othGRef").value = "";
        document.getElementById("othFaturaNo").value = "";
        document.getElementById("othBelgeTipi").value = "";
        document.getElementById("othImeiNo2").value = "";
        document.getElementById("othEmanetImei2").value = "";
        document.getElementById("othRmaNo").value = "";
        document.getElementById("othFormatOnay").checked = false;
        document.getElementById("othBackup").checked = false;
        document.getElementById("othBayiPortal").checked = false;
        document.getElementById("othTimPortal").checked = false;
        document.getElementById("othSonKullanici").checked = false;
        document.getElementById("othDoa").checked = false;
        document.getElementById("othMusteriAransin").checked = false;
        document.getElementById("othEndUserAnket").checked = false;
        document.getElementById("othSegment").value = "";
        document.getElementById("othYuksekSeviyeSebep").value = "";
        document.getElementById("othYuksekSeviyeNote").value = "";
        document.getElementById("othPriceDesc").value = "";

        document.getElementById("rKKQualityController").value = "";
        document.getElementById("rKKQualityResult").value = "";
        document.getElementById("rKKQualitySubResult").value = "";
        document.getElementById("rKKQualityDesc").value = "";
        document.getElementById("rKKQualityMainResult").value = "";
        //#endregion
    }
    setTimeout(() => {
        ShowPopup("divRequestQry");
    }, 1000);
};


$("#resimler-tab").click(function () {
    if (resimlerLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#sYears').val().trim();
            reloadFiles(Years, FormNo);
            resimlerLoad = true;
        }
    }
});

$("#dokumanlar-tab").click(function () {
    if (dokumanlarLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#sYears').val().trim();
            reloadDocuments(Years, FormNo);
            dokumanlarLoad = true;
        }
    }
});

$("#video-tab").click(function () {
    if (videoLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#sYears').val().trim();
            reloadVideos(Years, FormNo);
            videoLoad = true;
        }
    }
});

function InitOzelNotModal() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divOzelNotModal").html(result);
                LoadServiceSpecialNote(filter.Years, filter.FormNo, false, true, 5, true);
                LoadServiceSpecialNote2(filter.Years, filter.FormNo, false, false, 5, true);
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
        Years: filter.Years,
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

function LoadServiceInvoice(Years, FormNo) {
    $.ajax({
        url: '/Reports/GetServiceInvoice',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            document.getElementById("siInvoiceDate").value = new Date(parseInt(result.InvoiceDate.substr(6))).toLocaleDateString("tr-tr");
            if (result.CustomerEndUser == "B") { document.getElementById("siBayi").checked = true; }
            else if (result.CustomerEndUser == "M") { document.getElementById("siMusteri").checked = true; }
            document.getElementById("siGrossDiscount").value = result.GrossDiscount.toLocaleString("tr-TR");
            document.getElementById("siDiscount").value = result.Discount.toLocaleString("tr-TR");
            document.getElementById("siOdemeTutari").value = result.OdemeTutari.toLocaleString("tr-TR");
            document.getElementById("siCustomerNo").value = result.CustomerNo;
            document.getElementById("siCustomerName").value = result.CustomerName;
            document.getElementById("siCity").value = result.City;
            document.getElementById("siCounty").value = result.County;
            document.getElementById("siAddr1").value = result.Addr1;
            document.getElementById("siAddr2").value = result.Addr2;
            document.getElementById("siPhone").value = result.Phone;
            document.getElementById("siEndUser").value = result.EndUser;
            document.getElementById("siEndUserCounty").value = result.EndUserCounty;
            document.getElementById("siEndUserCity").value = result.EndUserCity;
            document.getElementById("siEndUserAddr1").value = result.EndUserAddr1;
            document.getElementById("siEndUserAddr2").value = result.EndUserAddr2;
            document.getElementById("siEndUserPhone").value = result.EndUserPhone;
            document.getElementById("siEndUserPhone2").value = result.EndUserPhone2;
            document.getElementById("siVergiDairesi").value = result.VergiDairesi;
            document.getElementById("siVergiAciklama").value = result.VergiAciklama;
            document.getElementById("siVergiNo").value = result.VergiNo;
            document.getElementById("siKvktPaymentTypes").value = result.KvktPaymentTypes;
            document.getElementById("siInstituteId").value = result.InstituteId;
            document.getElementById("siInstituteDesc").value = result.InstituteDesc;
            document.getElementById("siBranchName").value = result.BranchName;
            document.getElementById("siCashAccount").value = result.CashAccount;
            document.getElementById("siCashAccountDesc").value = result.CashAccountDesc;
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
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
            document.getElementById("siKvktPaymentTypes").value = "";
            document.getElementById("siInstituteId").value = "";
            document.getElementById("siInstituteDesc").value = "";
            document.getElementById("siBranchName").value = "";
            document.getElementById("siCashAccount").value = "";
            document.getElementById("siCashAccountDesc").value = "";
        }
    });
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


function LoadFormCaseOvw(FormNo) {
    var dtKvktFormCaseOvw = $('#dtKvktFormCaseOvw').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/Reports/GetFormCaseOvw",
            data: { 'FormNo': FormNo }
        },
        columns: [
            { data: 'FormNo' },
            { data: 'CaseLocalId' },
            { data: 'Created', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } },
            { data: 'CreatedBy' },
            { data: 'Changed', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } },
            { data: 'ChangedBy' },
            { data: 'CategoryId' },
            { data: 'OurPriority' },
            { data: 'OurSeverity' },
            { data: 'Title' },
            { data: 'Description' },
            { data: 'OrganizationId' },
            { data: 'Owner' },
            { data: 'State' }
        ]
    });
};

function ServiceRequestHistorySelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/Reports/ServiceRequestHistorySelected',
            type: "POST",
            dataType: "json",
            data: { 'ObjId': Objid },
            success: function (result) {
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                document.getElementById("sYears").value = result.Years;
                document.getElementById("sContract").value = result.Contract;
                document.getElementById("sDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("sState").value = result.State;
                document.getElementById("sLocalState").value = result.LocalState;
                document.getElementById("sTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("sCustomerNo").value = result.CustomerNo;
                document.getElementById("sCustomerName").value = result.CustomerName;
                document.getElementById("sCity").value = result.City;
                document.getElementById("sCounty").value = result.County;
                document.getElementById("sSerialNo").value = result.SerialNo;
                document.getElementById("sTk").checked = result.Tk;
                document.getElementById("sAddr1").value = result.Addr1;
                document.getElementById("sAddr2").value = result.Addr2;
                document.getElementById("sPhone").value = result.Phone;
                document.getElementById("sImeiNo").value = result.ImeiNo;
                document.getElementById("sKaydiAlan").value = result.KaydiAlan;
                document.getElementById("sLabaAktaran").value = result.LabaAktaran;
                document.getElementById("sTeknisyenKodu2").value = result.TeknisyenKodu;
                document.getElementById("sPriceApprovedBy").value = result.PriceApprovedBy;
                document.getElementById("sDeliveredBy").value = result.DeliveredBy;
                document.getElementById("sTeslimAlan").value = result.TeslimAlan;
                document.getElementById("sLabourPrice").value = result.LabourPrice != 0 ? result.LabourPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sComponentPrice").value = result.ComponentPrice != 0 ? result.ComponentPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sDiscount").value = result.Discount != 0 ? result.Discount.toLocaleString("tr-TR") : '';
                document.getElementById("sTotalPrice").value = result.TotalPrice != 0 ? result.TotalPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sNetPrice").value = result.NetPrice != 0 ? result.NetPrice.toLocaleString("tr-TR") : '';
                document.getElementById("sNetPriceEuro").value = result.NetPriceEuro != 0 ? result.NetPriceEuro.toLocaleString("tr-TR") : '';
                //#endregion
                //#region OtherElements
                document.getElementById("cbUrunGrubu").value = result.dModel.UrunGrubu;
                document.getElementById("cbPartNo").value = result.dModel.PartNo;
                document.getElementById("cbPartCatalogDescription").value = result.dModel.PartCatalogDescription;
                document.getElementById("cbImeiNo").value = result.dModel.ImeiNo;
                document.getElementById("cbSerialNo").value = result.dModel.SerialNo;
                document.getElementById("cbKilit").value = result.dModel.Kilit;
                document.getElementById("cbHw").value = result.dModel.Hw;
                document.getElementById("cbKrc").value = result.dModel.Krc;
                document.getElementById("cbPYear").value = result.dModel.PYear;
                document.getElementById("cbPWeek").value = result.dModel.PWeek;
                document.getElementById("cbIrsTarihi").value = result.dModel.IrsTarihi;
                document.getElementById("cbWarrantyType").value = result.dModel.WarrantyType;
                document.getElementById("cbWarrantyType2").value = result.dModel.WarrantyType;
                document.getElementById("cbWarrantyType3").value = result.dModel.WarrantyType;

                document.getElementById("cbEndUser").value = result.dModel.EndUser;
                document.getElementById("cbEndUserCity").value = result.dModel.EndUserCity;
                document.getElementById("cbEndUserCounty").value = result.dModel.EndUserCounty;
                document.getElementById("cbEndUserAddr1").value = result.dModel.EndUserAddr1;
                document.getElementById("cbEndUserAddr2").value = result.dModel.EndUserAddr2;
                document.getElementById("cbContactPhone").value = result.dModel.ContactPhone;
                document.getElementById("cbEmail").value = result.dModel.Email;
                document.getElementById("cbEndUserPhone").value = result.dModel.EndUserPhone;
                document.getElementById("cbEndUserPhone2").value = result.dModel.EndUserPhone2;
                document.getElementById("cbVergiDairesi").value = result.dModel.VergiDairesi;
                document.getElementById("cbVergiAciklama").value = result.dModel.VergiAciklama;
                document.getElementById("cbVergiNo").value = result.dModel.VergiNo;

                document.getElementById("cbSikayet").value = result.dModel.Sikayet;

                document.getElementById("othTk").checked = result.dModel.Tk;
                document.getElementById("othOzelGarantiBilgisi").value = result.dModel.OzelGarantiBilgisi;

                document.getElementById("rKKQualityController").value = result.dModel.QualityController;
                document.getElementById("rKKQualityResult").value = result.dModel.QualityResult;
                document.getElementById("rKKQualitySubResult").value = result.dModel.QualitySubResult;
                document.getElementById("rKKQualityDesc").value = result.dModel.QualityDesc;
                document.getElementById("rKKQualityMainResult").value = result.dModel.QualityMainResult;
                //#endregion
                LoadServiceAccidentAssurance(result.Years, result.FormNo);
                LoadReceivedItem(result.Years, result.FormNo);
                LoadComplaintFault(result.Years, result.FormNo, result.Contract, result.dModel.CommodityCode);
                LoadServiceRepair(result.Years, result.FormNo);
                //LoadServiceRequest(result.Years, result.FormNo);
                LoadServiceDepositInformation(result.Years, result.FormNo);
                LoadServiceComplaintOlds(result.dModel.ImeiNo, result.FormNo);
                LoadServiceRepairSerialSwapInfo(result.Years, result.FormNo);
                LoadServicePayment(result.Years, result.FormNo);
                LoadServiceSpecialNote(result.Years, result.FormNo);
                LoadServiceComplaint(result.Years, result.FormNo);
                LoadServiceTransHist(result.Years, result.FormNo);
                LoadServiceDeliveryDescription(result.Years, result.FormNo);
                LoadServiceTransactionHistoryHigh(result.Years, result.FormNo);
                LoadLhubRepair(result.Years, result.FormNo);
                LoadServicePriceRefund(result.Years, result.FormNo);
                LoadQualityQuest(result.Years, result.FormNo);
                LoadFormCaseOvw(result.FormNo);
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                document.getElementById("sYears").value = "";
                document.getElementById("sContract").value = "";
                document.getElementById("sDateEntered").value = "";
                document.getElementById("sState").value = "";;
                document.getElementById("sLocalState").value = "";
                document.getElementById("sTeknisyenKodu").value = "";
                document.getElementById("sCustomerNo").value = "";
                document.getElementById("sCustomerName").value = "";
                document.getElementById("sCity").value = "";
                document.getElementById("sCounty").value = "";
                document.getElementById("sSerialNo").value = "";
                document.getElementById("sTk").checked = "";
                document.getElementById("sAddr1").value = "";
                document.getElementById("sAddr2").value = "";
                document.getElementById("sPhone").value = "";
                document.getElementById("sImeiNo").value = "";
                document.getElementById("sKaydiAlan").value = "";
                document.getElementById("sLabaAktaran").value = "";
                document.getElementById("sTeknisyenKodu").value = "";
                document.getElementById("sPriceApprovedBy").value = "";
                document.getElementById("sDeliveredBy").value = "";
                document.getElementById("sTeslimAlan").value = "";
                document.getElementById("sLabourPrice").value = "";
                document.getElementById("sComponentPrice").value = "";
                document.getElementById("sDiscount").value = "";
                document.getElementById("sTotalPrice").value = "";
                document.getElementById("sNetPrice").value = "";
                document.getElementById("sNetPriceEuro").value = "";
                //#endregion
                //#region OtherElements
                document.getElementById("cbUrunGrubu").value = "";
                document.getElementById("cbPartNo").value = "";
                document.getElementById("cbPartCatalogDescription").value = "";
                document.getElementById("cbImeiNo").value = "";
                document.getElementById("cbSerialNo").value = "";
                document.getElementById("cbKilit").value = "";
                document.getElementById("cbHw").value = "";
                document.getElementById("cbKrc").value = "";
                document.getElementById("cbPYear").value = "";
                document.getElementById("cbPWeek").value = "";
                document.getElementById("cbIrsTarihi").value = "";
                document.getElementById("cbWarrantyType").value = "";
                document.getElementById("cbWarrantyType2").value = "";
                document.getElementById("cbWarrantyType3").value = "";

                document.getElementById("cbEndUser").value = "";
                document.getElementById("cbEndUserCitty").value = "";
                document.getElementById("cbEndUserCounty").value = "";
                document.getElementById("cbEndUserAddr1").value = "";
                document.getElementById("cbEndUserAddr2").value = "";
                document.getElementById("cbContactPhone").value = "";
                document.getElementById("cbEmail").value = "";
                document.getElementById("cbEndUserPhone").value = "";
                document.getElementById("cbEndUserPhone2").value = "";
                document.getElementById("cbVergiDairesi").value = "";
                document.getElementById("cbVergiAciklama").value = "";

                document.getElementById("cbSikayet").value = "";
                document.getElementById("cbLhubStatu").value = "";

                document.getElementById("othTk").checked = false;
                document.getElementById("othOzelGarantiBilgisi").value = "";

                document.getElementById("rKKQualityController").value = "";
                document.getElementById("rKKQualityResult").value = "";
                document.getElementById("rKKQualitySubResult").value = "";
                document.getElementById("rKKQualityDesc").value = "";
                document.getElementById("rKKQualityMainResult").value = "";
                //#endregion
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        document.getElementById("sYears").value = "";
        document.getElementById("sContract").value = "";
        document.getElementById("sDateEntered").value = "";
        document.getElementById("sState").value = "";;
        document.getElementById("sLocalState").value = "";
        document.getElementById("sTeknisyenKodu").value = "";
        document.getElementById("sCustomerNo").value = "";
        document.getElementById("sCustomerName").value = "";
        document.getElementById("sCity").value = "";
        document.getElementById("sCounty").value = "";
        document.getElementById("sSerialNo").value = "";
        document.getElementById("sTk").checked = "";
        document.getElementById("sAddr1").value = "";
        document.getElementById("sAddr2").value = "";
        document.getElementById("sPhone").value = "";
        document.getElementById("sImeiNo").value = "";
        document.getElementById("sKaydiAlan").value = "";
        document.getElementById("sLabaAktaran").value = "";
        document.getElementById("sTeknisyenKodu").value = "";
        document.getElementById("sPriceApprovedBy").value = "";
        document.getElementById("sDeliveredBy").value = "";
        document.getElementById("sTeslimAlan").value = "";
        document.getElementById("sLabourPrice").value = "";
        document.getElementById("sComponentPrice").value = "";;
        document.getElementById("sDiscount").value = "";
        document.getElementById("sTotalPrice").value = "";
        document.getElementById("sNetPrice").value = "";
        document.getElementById("sNetPriceEuro").value = "";
        //#endregion
        //#region OtherElements
        document.getElementById("cbUrunGrubu").value = "";
        document.getElementById("cbPartNo").value = "";
        document.getElementById("cbPartCatalogDescription").value = "";
        document.getElementById("cbCommodityCode").value = "";
        document.getElementById("cbImeiNo").value = "";
        document.getElementById("cbSerialNo").value = "";
        document.getElementById("cbKilit").value = "";
        document.getElementById("cbHw").value = "";
        document.getElementById("cbKrc").value = "";
        document.getElementById("cbPYear").value = "";
        document.getElementById("cbPWeek").value = "";
        document.getElementById("cbIrsTarihi").value = "";
        document.getElementById("cbWarrantyType").value = "";
        document.getElementById("cbWarrantyType2").value = "";
        document.getElementById("cbWarrantyType3").value = "";

        document.getElementById("cbEndUser").value = "";
        document.getElementById("cbEndUserCitty").value = "";
        document.getElementById("cbEndUserCounty").value = "";
        document.getElementById("cbEndUserAddr1").value = "";
        document.getElementById("cbEndUserAddr2").value = "";
        document.getElementById("cbContactPhone").value = "";
        document.getElementById("cbEmail").value = "";
        document.getElementById("cbEndUserPhone").value = "";
        document.getElementById("cbEndUserPhone2").value = "";
        document.getElementById("cbVergiDairesi").value = "";
        document.getElementById("cbVergiAciklama").value = "";

        document.getElementById("cbSikayet").value = "";
        document.getElementById("cbLhubStatu").value = "";

        document.getElementById("othTk").checked = false;
        document.getElementById("othOzelGarantiBilgisi").value = "";

        document.getElementById("rKKQualityController").value = "";
        document.getElementById("rKKQualityResult").value = "";
        document.getElementById("rKKQualitySubResult").value = "";
        document.getElementById("rKKQualityDesc").value = "";
        document.getElementById("rKKQualityMainResult").value = "";
        //#endregion
    }
    setTimeout(() => {
        ShowPopup("divRequestHistoryQry");
    }, 1000);
};
var dtInventory;
function LoadInventory(filter) {
    dtInventory = $('#dtInventory').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetInventoryList",
            data: filter
        },
        columns: [
            { data: 'RowNo' },
            { data: 'ParcaKodu' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'KvktDemirbasTuru' },
            { data: 'Imei' },
            { data: 'VerilenImei' },
            { data: 'GirisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'KaydiGiren' },
            { data: 'Alan' },
            {
                data: 'MudurOnay', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Onaylayan' },
            { data: 'OnayTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            {
                data: 'LojistikOnay', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'VerilmeTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'AlinmaTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Note' },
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
                    var Objversion = row.Objversion;
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateInventory(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/Reports/RemoveInventory\',\'' + data + '\',\'' + Objversion + '\',\'dtInventory\')"> <i class="far fa-trash-alt"></i></button>';
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar Inventory">frtip'
    });

    $("div.Inventory").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewInventory()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');

    $('#i_export_excel').on('click', function (e) {
        e.preventDefault();
        dtInventory.button(0).trigger();
    });

    $('#i_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtInventory.button(1).trigger();
    });

    $('#i_export_print').on('click', function (e) {
        e.preventDefault();
        dtInventory.button(2).trigger();
    });
};


function NewInventory() {
    $.ajax({
        url: "/Reports/NewInventory",
        method: "post",
        data: {},
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function InsertInventory(data) {
    console.log(data);
    $.ajax({
        url: '/Reports/InsertInventory',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtInventory.ajax.reload();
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

function UpdateInventory(Objid) {
    $.ajax({
        url: "/Reports/UpdateInventory",
        method: "post",
        data: {
            'Objid': Objid
        },
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function ModifyInventory(data) {
    $.ajax({
        url: '/Reports/ModifyInventory',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtInventory.ajax.reload();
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



function LoadListStatus(filter) {
    var dtListStatus = $('#dtListStatus').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetListStatusList",
            data: filter
        },
        columns: [
            { data: 'CaseId' },
            { data: 'CaseLocalId' },
            { data: 'TypeId' },
            { data: 'Master' },
            { data: 'Title' },
            { data: 'CaseCategoryId' },
            { data: 'CategoryId' },
            { data: 'OurPriority' },
            { data: 'OurSeverity' },
            { data: 'State' },
            { data: 'CustomerId' },
            { data: 'CustomerName' },
            { data: 'CustomerSeverity' },
            { data: 'CustomerRef' },
            { data: 'FocusId' },
            { data: 'ContactDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'OrganizationId' },
            { data: 'Owner' },
            { data: 'Kuyruk' },
            { data: 'AccQueueOrgId' },
            { data: 'Queue' },
            { data: 'WorkFolder' },
            { data: 'Tracker' },
            { data: 'SupportKey' },
            { data: 'SupportLevelId' },
            { data: 'ProjectId' },
            { data: 'SolutionId' },
            { data: 'SolutionOriginator' },
            { data: 'Changed', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' }},
            { data: 'ChangedBy' },
            { data: 'Created' },
            { data: 'CreatedBy' },
            { data: 'FormNo' },
            { data: 'EndUser' },
            { data: 'ContactPhone' },
            { data: 'CommodityCode' },
            { data: 'Model' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Contract' },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'LocalState' },
            { data: 'Garantidurum' },
            { data: 'KkCikisTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Kanal' },
            { data: 'SikayetKaynagi' },
            { data: 'AltKategori' },
            { data: 'AltKategoriTanim' },
            { data: 'CozumTat' },
            { data: 'MtTat' },
            { data: 'KategoriTipi' },
            { data: 'CagriSayisi' },
            { data: 'Email' },
            { data: 'Imeino' },
            { data: 'Adsoyad' },
            { data: 'Marka' },
            { data: 'Modell' },
            { data: 'Gsm' },
            { data: 'Eposta' },
            { data: 'MusteriAciklamasi' }
        ]
    });

    $('#ls_export_excel').on('click', function (e) {
        e.preventDefault();
        dtListStatus.button(0).trigger();
    });

    $('#ls_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtListStatus.button(1).trigger();
    });

    $('#ls_export_print').on('click', function (e) {
        e.preventDefault();
        dtListStatus.button(2).trigger();
    });
};


function LoadCallCenterFollow(filter) {
    var dtCallCenterFollow = $('#dtCallCenterFollow').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetCallCenterFollowList",
            data: filter
        },
        columns: [
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'GarantiHariciSebebi' },
            { data: 'UrunAdi' },
            { data: 'Unvan' },
            { data: 'MusteriTelNo' },
            { data: 'FormUcreti', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'DepartmanStatusu' },
            { data: 'BayiKodu' },
            { data: 'SubeKodu' },
            { data: 'BayiIl' },
            { data: 'BayiAdres1' },
            { data: 'Marka' },
            { data: 'OzelNot' },
            { data: 'SonStatuTarihi', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } },
            { data: 'Email' },
            { data: 'Musteri' },
            { data: 'FirstContract' },
            { data: 'MusteriAranmasin' },
            { data: 'DateEntered', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } }
        ]
    });

    $('#cf_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCallCenterFollow.button(0).trigger();
    });

    $('#cf_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCallCenterFollow.button(1).trigger();
    });

    $('#cf_export_print').on('click', function (e) {
        e.preventDefault();
        dtCallCenterFollow.button(2).trigger();
    });
};

function LoadDispatchNote(filter) {
    var dtDispatchNote = $('#dtDispatchNote').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetDispatchNoteList",
            data: filter
        },
        columns: [
            { data: 'Contract' },
            { data: 'Years' },
            { data: 'IrsNo' },
            { data: 'FormNo' },
            { data: 'IrsKesen' },
            { data: 'CustomerNo' },
            { data: 'CustomerDesc' },
            { data: 'Addr1' },
            { data: 'Addr2' },
            { data: 'County' },
            { data: 'City' },
            { data: 'VergiDairesi' },
            { data: 'VergiNo' },
            { data: 'IrsaliyeTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Dated', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'OfficialNo' },
            { data: 'PartNo' },
            { data: 'SerialNo' },
            { data: 'Qty' }
        ]
    });

    $('#dn_export_excel').on('click', function (e) {
        e.preventDefault();
        dtDispatchNote.button(0).trigger();
    });

    $('#dn_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtDispatchNote.button(1).trigger();
    });

    $('#dn_export_print').on('click', function (e) {
        e.preventDefault();
        dtDispatchNote.button(2).trigger();
    });
};

function LoadCenterLogistic(filter) {
    var dtCenterLogistic = $('#dtCenterLogistic').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetCenterLogisticList",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'CustomerNo' },
            { data: 'City' },
            { data: 'PartNo' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' },
            { data: 'IrsNo' }
        ]
    });

    $('#cl_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCenterLogistic.button(0).trigger();
    });

    $('#cl_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCenterLogistic.button(1).trigger();
    });

    $('#cl_export_print').on('click', function (e) {
        e.preventDefault();
        dtCenterLogistic.button(2).trigger();
    });
};
function LoadArchiveCenter(filter) {
    var dtArchiveCenter = $('#dtArchiveCenter').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            url: "/Reports/GetArchiveCenterList",
            type: "POST",
            data: filter

        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'CustomerNo' },
            { data: 'City' },
            { data: 'PartNo' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' },
            { data: 'IrsNo' }
        ]
    });

    $('#ac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtArchiveCenter.button(0).trigger();
    });

    $('#ac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtArchiveCenter.button(1).trigger();
    });

    $('#ac_export_print').on('click', function (e) {
        e.preventDefault();
        dtArchiveCenter.button(2).trigger();
    });
};

function LoadAreaDelivery(filter) {
    var dtAreaDelivery = $('#dtAreaDelivery').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetAreaDeliveryList",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'CustomerNo' },
            { data: 'City' },
            { data: 'PartNo' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' },
            { data: 'IrsNo' }
        ]
    });

    $('#ad_export_excel').on('click', function (e) {
        e.preventDefault();
        dtAreaDelivery.button(0).trigger();
    });

    $('#ad_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtAreaDelivery.button(1).trigger();
    });

    $('#ad_export_print').on('click', function (e) {
        e.preventDefault();
        dtAreaDelivery.button(2).trigger();
    });
};

function LoadGeneralDeposit(filter) {
    var dtGeneralDeposit = $('#dtGeneralDeposit').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetGeneralDepositList",
            data: filter
        },
        columns: [
            { data: 'Contract' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'EmanetImeiNo' },
            { data: 'EmanetVerilisTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'EmanetGeriAlisTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Aciklama' },
            { data: 'AlanKullanici' },
            { data: 'PartNo' },
            { data: 'CommodityCode' },
            { data: 'EndUser' },
            { data: 'CustomerNo' }
        ]
    });

    $('#gd_export_excel').on('click', function (e) {
        e.preventDefault();
        dtGeneralDeposit.button(0).trigger();
    });

    $('#gd_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtGeneralDeposit.button(1).trigger();
    });

    $('#gd_export_print').on('click', function (e) {
        e.preventDefault();
        dtGeneralDeposit.button(2).trigger();
    });
};

function LoadStockOutWithoutInvoice(filter) {
    var dtStockOutWithoutInvoice = $('#dtStockOutWithoutInvoice').DataTable({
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetStockOutWithoutInvoiceFilter",
            data: filter
        },
        columns: [

            { data: 'Contract' },
            { data: 'FormNo' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'TeknisyenAdi' },
            { data: 'CariKod' },
            { data: 'FatMusteriAdi' },
            { data: 'DepoCikisTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'UrunKodu' },
            { data: 'UrunAdi' },
            { data: 'MuhGrubu' },
            { data: 'MuhGrubuTanimi' },
            { data: 'Miktar' },
            { data: 'Maliyet' },
            { data: 'Marka' },
            { data: 'Tutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'LocalState' },
            { data: 'Gd' },
            { data: 'TeslimDate' },
            { data: 'WarrantyType' }
        ]
    });

    $('#so_export_excel').on('click', function (e) {
        e.preventDefault();
        dtStockOutWithoutInvoice.button(0).trigger();
    });

    $('#so_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtStockOutWithoutInvoice.button(1).trigger();
    });

    $('#so_export_print').on('click', function (e) {
        e.preventDefault();
        dtStockOutWithoutInvoice.button(2).trigger();
    });
};

function LoadSaleCost() {
    var dtSaleCost = $('#dtSaleCost').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetSaleCostList"
        },
        columns: [
            { data: 'Yil' },
            { data: 'Donem' },
            { data: 'FisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'FormSiparisNo' },
            { data: 'FaturaNo' },
            { data: 'BayiKodu' },
            { data: 'BayiTanimi' },
            { data: 'Marka' },
            { data: 'MalGrubu' },
            { data: 'UrunKodu' },
            { data: 'UrunTanimi' },
            { data: 'Site' },
            { data: 'Miktar' },
            { data: 'DovizKodu' },
            { data: 'BirimTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'TutarDoviz', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'TutarTl', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'OrtMaliyet' },
            { data: 'MaliyetTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'KarZarar' },
            { data: 'KarZararYuzde' },
            { data: 'MusFiyatGrup' },
            { data: 'EuroSatisKuru' },
            { data: 'BirimTutarEuro' },
            { data: 'TutarTlEuro' }
        ]
    });

    $('#sc_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSaleCost.button(0).trigger();
    });

    $('#sc_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSaleCost.button(1).trigger();
    });

    $('#sc_export_print').on('click', function (e) {
        e.preventDefault();
        dtSaleCost.button(2).trigger();
    });
};


function LoadStockOutScrap() {
    var dtStockOutScrap = $('#dtStockOutScrap').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetStockOutScrapList"
        },
        columns: [
            { data: 'Sube' },
            { data: 'HurdaSebebi' },
            { data: 'TeknisyenAdi' },
            { data: 'Marka' },
            { data: 'DepoCikisTrh', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'MuhGrubu' },
            { data: 'ParcaKodu' },
            { data: 'Miktar' },
            { data: 'FormNo' },
            { data: 'Maliyet' },
            { data: 'ToplamMaliyet' },
            { data: 'Tutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } }
        ]
    });

    $('#ss_export_excel').on('click', function (e) {
        e.preventDefault();
        dtStockOutScrap.button(0).trigger();
    });

    $('#ss_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtStockOutScrap.button(1).trigger();
    });

    $('#ss_export_print').on('click', function (e) {
        e.preventDefault();
        dtStockOutScrap.button(2).trigger();
    });
};


var dtStockRecord;
function LoadStockRecord() {
    dtStockRecord = $('#dtStockRecord').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/Reports/GetStockRecordList"
        },
        columns: [
            { data: 'Site' },
            { data: 'HareketKodu' },
            { data: 'FormGaranti' },
            { data: 'KvktListeFatura' },
            { data: 'Marka' },
            { data: 'MalGrubu' },
            { data: 'MuhasebeKodu' },
            { data: 'MuhasebeGrubu' },
            { data: 'Miktar' },
            { data: 'DateCreated', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'OnarildiDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'PartNo' },
            { data: 'PartName' },
            { data: 'ToplamMaliyet' },
            { data: 'ParcaKodu' },
            { data: 'ToplamMaliyetEur' },
            { data: 'ToplamMaliyetUsd' },
            { data: 'FormNo' },
            { data: 'SwapImeiNo' },
            { data: 'ImeiNo' },
            { data: 'FormParcaKodu' },
            { data: 'UrunAdi' },
            { data: 'CustomerNo' },
            { data: 'CustomerName' },
            { data: 'UreticiId' },
            { data: 'SerialNo' },
            { data: 'TamirId' },
            { data: 'TamirAciklama' },
            { data: 'PriceListNo' },
            { data: 'InvoiceId' },
            { data: 'InvoiceDate' },
            { data: 'Fsite' },
            { data: 'NormalBayiKodu' },
            { data: 'AltBayiKodu' },
            { data: 'NormalBayiUnvan' },
            { data: 'AltBayiUnvan' }
        ]
    });

    $('#sr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtStockRecord.button(0).trigger();
    });

    $('#sr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtStockRecord.button(1).trigger();
    });

    $('#sr_export_print').on('click', function (e) {
        e.preventDefault();
        dtStockRecord.button(2).trigger();
    });
};



function FormHistorySelected() {
    $('input').val('');
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/Reports/FormHistorySelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                $('#fhObjid').val(result.Objid);
                $('#fhObjversion').val(result.Objversion);
                $('#fhYears').val(result.Years);
                $('#fhContract').val(result.Contract);
                $('#fhDateEntered').val(moment(result.DateEntered).format('DD.MM.YYYY hh:mm'));
                $('#fhState').val(result.State);
                $('#fhLocalState').val(result.LocalState);
                $('#fhCustomerNo').val(result.CustomerNo);
                $('#fhCustomerName').val(result.CustomerName);
                $('#fhImeiNo').val(result.ImeiNo);
                $('#fhPartNo').val(result.PartNo);
                $('#fhPartCatalogDescription').val(result.PartCatalogDescription);
                $('#fhSerialNo').val(result.SerialNo);
                $('#fhCity').val(result.City);
                $('#fhAddr1').val(result.Addr1);
                $('#fhAddr2').val(result.Addr2);
                $('#fhPhone').val(result.Phone);
                $('#cbEndUser').val(result.EndUser);
                $('#cbEndUserCity').val(result.EndUserCity);
                $('#cbEndUserCounty').val(result.EndUserCounty);
                $('#cbEndUserAddr1').val(result.EndUserAddr1);
                $('#cbEndUserAddr2').val(result.EndUserAddr2);
                $('#cbEndUserPhone').val(result.EndUserPhone);
                $('#cbEndUserPhone2').val(result.EndUserPhone2);
                $('#cbContactPhone').val(result.ContactPhone);
                $('#cbEmail').val(result.Email);
                $('#cbVergiDairesi').val(result.VergiDairesi);
                $('#cbVergiNo').val(result.VergiNo);
                $('#cbVergiAciklama').val(result.VergiAciklama);
                $('#fhUrunGrubu').val(result.UrunGrubu);
                $('#fhCounty').val(result.County);

                LoadFormHistory(result.Years, result.FormNo);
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

var dtFormHistory;
function LoadFormHistory(years, formNo) {
    dtFormHistory = $('#dtFormHistory').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        ajax: {
            data: {
                Years: years,
                FormNo: formNo
            },
            type: "POST",
            url: "/Reports/GetFormHistoryDetails"
        },
        columns: [
            //{ data: 'Site' },
            //{ data: 'DateCreated', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'Contract' },
            { data: 'UserId' },
            { data: 'Dated' },
            { data: 'DepartmanKodu' },
            { data: 'State' },
            { data: 'ImeiNo' },
            { data: 'GroupDesc' },
            { data: 'Description' },
            { data: 'FinalTime' },
            { data: 'TotalTime1' },
            { data: 'TotalTime2' },
            { data: 'TotalTimeService' }
        ]
    });
}
var dtDevicePayments;
function LoadDevicePayments(filter) {
    dtDevicePayments = $('#dtDevicePayments').DataTable({
        responsive: true,
        autoWidth: true,
        destroy: true,
        order: true,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            url: "/Reports/GetDevicePayments",
            type: "POST",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'LocalState' },
            { data: 'Contract' },
            { data: 'BolgeAdi' },
            { data: 'PaymentDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'OdemeTutari' },
            { data: 'OdemeTipi' },
            { data: 'InstituteId' },
            { data: 'CashAccount' },
            { data: 'IfsOdemeNo' },
            { data: 'IadeEdildi', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'IadeTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'InvoiceDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'InvoiceId' },
            { data: 'FaturaTutari', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'SiraNo' },
            { data: 'PartNo' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'CustomerNo' },
            { data: 'Unvan' },
            { data: 'SerialNo' },
            { data: 'EndUser' }
        ]
    });

    $('#sc_export_excel').on('click', function (e) {
        e.preventDefault();
        dtDevicePayments.button(0).trigger();
    });

    $('#sc_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtDevicePayments.button(1).trigger();
    });

    $('#sc_export_print').on('click', function (e) {
        e.preventDefault();
        dtDevicePayments.button(2).trigger();
    });
};

var dtDeliveredDevices;
function LoadDeliveredDevices(filter) {
    dtDeliveredDevices = $('#dtDeliveredDevices').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetDeliveredDevices",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'InvoiceDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'IfsFaturaNo' },
            { data: 'OdemeTutari', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'BrutIndirim', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'ParcaTutari', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'CommodityCode' },
            { data: 'Iscilik' },
            { data: 'Contract' },
            { data: 'BolgeAdi' },
            { data: 'PartNo' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : '' } },
            { data: 'CustomerNo' },
            { data: 'CustomerName' },
            { data: 'EndUser' },
            { data: 'IscilikTutar' },
            { data: 'ParcaTutar' },
            { data: 'Discount' },
            { data: 'KvkKazaGuvenceBedeli' }
        ]
    });

    $('#sc_export_excel').on('click', function (e) {
        dtDeliveredDevices.button(0).trigger();
    });

    $('#sc_export_pdf').on('click', function (e) {
        dtDeliveredDevices.button(1).trigger();
    });

    $('#sc_export_print').on('click', function (e) {
        dtDeliveredDevices.button(2).trigger();
    });
};

function LoadServiceDepositInformation(Years, FormNo) {

    $.ajax({
        url: '/Delivery/GetServiceDepositInformation',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            document.getElementById("sdiEmanetOrjId").value = result.Objid;
            document.getElementById("sdiEmanetOrjVersion").value = result.Objversion;

            document.getElementById("sdiEmanetImeiNo").value = result.EmanetImeiNo;
            if (result.EmanetVerilisTrh) {
                document.getElementById("sdiEmanetVerilisTrh").value = moment(result.EmanetVerilisTrh).format('DD.MM.YYYY HH:mm');
            }
            if (result.EmanetGeriAlisTrh) {
                document.getElementById("sdiEmanetGeriAlisTrh").value = moment(result.EmanetGeriAlisTrh).format('DD.MM.YYYY HH:mm');
            }
            document.getElementById("sdiAciklama").value = result.Aciklama;
            document.getElementById("sdiAlanKullanici").value = result.AlanKullanici;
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

function CargoTracking() {
    var year = $('#sYears').val().trim();
    var formNo = $('#drpFormNo option:selected').text();
    $.ajax({
        url: "/Reports/CargoTrackingMessage",
        method: "post",
        data: { 'Year': year, 'FormNo': formNo },
        success: function (result) {
            if (result.Success) {
                Swal.fire({
                    text: result.Message,
                    title: "Bilgi",
                    icon: "info",
                    showCancelButton: false,
                    confirmButtonText: "Evet",
                    cancelButtonText: "Hayır",
                    reverseButtons: true
                });
            }
            else {
                ScreenMessage("error", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function ModifyCafeId(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/Reports/ModifyCafeId',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ServiceRequestSelected();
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

function ModifyTeslimAlan(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/Reports/ModifyTeslimAlan',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ServiceRequestSelected();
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

function ModifyImeiNo2(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/Reports/ModifyImeiNo2',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ServiceRequestSelected();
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

function UpdateGenelBilgilerDiger(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reports/CheckGenelBilgilerDiger',
            method: "post",
            data: filter,
            success: function (result) {
                if (result.Success == "false") {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
                else {
                    $("#" + divId).html("");
                    $("#" + divId).append(result);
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
        url: '/Reports/SaveGeneBilgilerlDiger',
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

function UpdateSRMüsteri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reports/CheckMusteri',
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



var dtKasaDefteri;
function LoadKasaDefteri(filter) {
    document.getElementById('thHeader').innerText = filter.Contract + ' - Kasa Defteri';
    document.getElementById('thDates').innerText = filter.VoucherFromDate + ' - ' + filter.VoucherEndDate;
    dtKasaDefteri = $('#dtKasaDefteri').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        lengthChange: false,
        filter: false,
        pageLength: 100,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                footer: true,
                title: filter.Contract + ' - Kasa Defteri   ' + filter.VoucherFromDate + ' - ' + filter.VoucherEndDate,
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                footer: false,
                customize: function (doc) {
                    doc.content.splice(0, 1);
                    doc.pageMargins = [20, 60, 20, 30];
                    doc.defaultStyle.fontSize = 8;
                    doc.styles.tableHeader.fontSize = 10;
                    doc['header'] = (function () {
                        return {
                            columns: [
                                {
                                    alignment: 'left',
                                    text: filter.Contract + ' - Kasa Defteri',
                                    fontSize: 18,
                                    margin: [10, 0]
                                },
                                {
                                    alignment: 'right',
                                    fontSize: 10,
                                    text: filter.VoucherFromDate + ' - ' + filter.VoucherEndDate
                                }
                            ],
                            margin: 20
                        }
                    });
                    doc['footer'] = (function (page, pages) {
                        if (page == pages) {                      
                        return {
                            columns: [
                                {
                                    alignment: 'right',
                                    fontSize: 13,
                                    bold: true,
                                    text: 'Bölge Müdürü Onayı'
                                }
                            ],
                            margin:[20,-50,20,0]
                            }
                        }
                    });
                },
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
                footer: true,
                title: '',
                customize: function (doc) {
                    $(doc.document.body)
                        .prepend('<div style="position:absolute; top:10; right:10px;">' + filter.VoucherFromDate + ' - ' + filter.VoucherEndDate + '</div>')
                        .prepend('<div style="position:absolute; top:20; left:40%; font-size:20px;margin-botton:30px;font-weight:bolder">' + filter.Contract + ' - Kasa Defteri</div>')
                    $(doc.document.body).find('table')
                        .removeClass('dataTable')
                        .css('font-size', '12px')
                        .css('margin-top', '65px')
                        .css('margin-bottom', '60px')
                    $(doc.document.body).find('th').each(function (index) {
                        $(this).css('font-size', '18px');
                        $(this).css('color', '#fff');
                        $(this).css('background-color', 'blue');
                    });
                },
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
            type: "POST",
            url: "/Reports/GetKasaDefteri",
            data: filter
        },
        columns: [
            { data: 'FisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY') : '' } },
            { data: 'FisNo' },
            { data: 'Aciklama' },
            { data: 'BorcTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'AlacakTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'Fark', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } }
        ],
        columnDefs: [
            {
                targets: 0,
                className: "dt-center"
            },
            {
                targets: 1,
                className: "dt-center"
            },
            {
                targets: 3,
                className: "dt-center"
            },
            {
                targets: 4,
                className: "dt-center"
            },
            {
                targets: 5,
                className: "dt-center"
            }
        ]/*,
        createdRow: function (row, data, index) {
            if (data["Aciklama"] == 'DEVIR BAKIYESI' || data["Aciklama"] == 'Toplam Bakiye') {
                $(row).addClass("gradient-45deg-amber-amber");
            }
        },*/
    });
    $('#kd_export_excel').on('click', function (e) {
        e.preventDefault();
        dtKasaDefteri.button(0).trigger();
    });
    $('#kd_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtKasaDefteri.button(1).trigger();
    });
    $('#kd_export_print').on('click', function (e) {
        e.preventDefault();
        dtKasaDefteri.button(2).trigger();
    });
};
var dtZteQlik
function LoadZteQlik(filter) {
    dtZteQlik = $('#dtZteQlik').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            type: "POST",
            url: "/Reports/GetZteQlikList",
            data: filter
        },
        columns: [
            { data: 'KayitBolge' },
            { data: 'JobNo' },
            { data: 'FirstName' },
            { data: 'CustomerTitle' },
            { data: 'LocalTel' },
            { data: 'PhoneNumber' },
            { data: 'Sehir' },
            { data: 'CustomerType' },
            { data: 'HandsetModel' },
            { data: 'İmeiesnsn' },
            { data: 'ReceivedDate' },
            { data: 'PurchaseDate' },
            { data: 'Asccode' },
            { data: 'Accessories1battery' },
            { data: 'Accessories2recharger' },
            { data: 'Accessories3earphonen' },
            { data: 'Accessories4card' },
            { data: 'Accessories5pickuphead' },
            { data: 'Accessories6rubberplug' },
            { data: 'Mainfaultcategory' },
            { data: 'Mainfaultsubclasscode' },
            { data: 'Secondaryfaultscategorycode' },
            { data: 'Secondanyfaultsubclasscode' },
            { data: 'Otherfaults' },
            { data: 'TamirKod' },
            { data: 'WarrantyTypeCode' },
            { data: 'Repairlevel' },
            { data: 'Repairmethodname1' },
            { data: 'Repairmethodname2' },
            { data: 'Repairmethodname3' },
            { data: 'Newİmeiesnsn' },
            { data: 'ReplacingMeterialsCode1' },
            { data: 'PartReplaced1' },
            { data: 'ReplacingMeterialsCode2' },
            { data: 'PartReplaced2' },
            { data: 'ReplacingMeterialsCode3' },
            { data: 'PartReplaced3' },
            { data: 'ReplacingMeterialsCode4' },
            { data: 'PartNumber5' },
            { data: 'ReplacingMeterialsCode6' },
            { data: 'ReplacingMeterialsCode7' },
            { data: 'ReplacingMeterialsCode8' },
            { data: 'ReplacingMeterialsCode9' },
            { data: 'ReplacingMeterialsCode10' },
            { data: 'ReplacingMeterialsCode11' },
            { data: 'PartNumber15' },
            { data: 'Otherreplacingmaterialscodes' },
            { data: 'Otherreplacedmaterialscodes' },
            { data: 'Engineer' },
            { data: 'ShippingDateTime' },
            { data: 'DeliveryDate' },
            { data: 'YsAlimTarihi' },
            { data: 'YsTeslimTarihi' },
            { data: 'RepairedDate' },
            { data: 'SikayetKod' },
            { data: 'RepairSymptomCode3' },
            { data: 'FaultCode3' },
            { data: 'RepairSymptomCode4' },
            { data: 'FaultCode4' },
            { data: 'RepairSymptomCode5' },
            { data: 'FaultCode5' },
            { data: 'RepairSymptomCode6' },
            { data: 'FaultCode6' },
            { data: 'RepairSymptomCode7' },
            { data: 'FaultCode7' },
            { data: 'RepairSymptomCode8' },
            { data: 'FaultCode8' },
            { data: 'RepairSymptomCode9' },
            { data: 'FaultCode9' },
            { data: 'RepairSymptomCode10' },
            { data: 'FaultCode10' },
            { data: 'RepairSymptomCode11' },
            { data: 'FaultCode11' },
            { data: 'RepairSymptomCode12' },
            { data: 'FaultCode12' },
            { data: 'RepairSymptomCode13' },
            { data: 'FaultCode13' },
            { data: 'RepairSymptomCode14' },
            { data: 'FaultCode14' },
            { data: 'Replacedmaterialscode1' },
            { data: 'Replacedmaterialscode2' },
            { data: 'Replacingmaterialscode3' },
            { data: 'Replacedmaterialscode3' },
            { data: 'Replacedmaterialscode4' },
            { data: 'Replacedmaterialscode5' },
            { data: 'Replacedmaterialscode6' },
            { data: 'Replacedmaterialscode7' },
            { data: 'Replacedmaterialscode8' },
            { data: 'Replacedmaterialscode9' },
            { data: 'Replacedmaterialscode10' },
            { data: 'Replacedmaterialscode11' },
            { data: 'SalesModel' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'LastBusinessName' },
            { data: 'Email' },
            { data: 'ClubNokiaİd' },
            { data: 'RepairSymptomCode' },
            { data: 'SenderCountry' },
            { data: 'Vid' },
            { data: 'Vid2' },
            { data: 'Psn' },
            { data: 'ProductCode' },
            { data: 'SwVersion' },
            { data: 'NewSwVersion' },
            { data: 'SpecialWarrantyRefİd' },
            { data: 'SwapDateTime' },
            { data: 'SwapReasonCode' },
            { data: 'NewModel' },
            { data: 'Tamir1' },
            { data: 'CareToolOnay' },
            { data: 'SebepCafeİd1' },
            { data: 'KeyRepair1' },
            { data: 'Cctref1' },
            { data: 'RepairModule1' },
            { data: 'Unitprice1' },
            { data: 'Pricelist1' },
            { data: 'Tamir2' },
            { data: 'CareToolOnay2' },
            { data: 'SebepCafeİd2' },
            { data: 'RepairSymptomCode2' },
            { data: 'KeyRepair2' },
            { data: 'Cctref2' },
            { data: 'RepairModule2' },
            { data: 'Unitprice2' },
            { data: 'Pricelist2' },
            { data: 'Tamir3' },
            { data: 'CareToolOnay3' },
            { data: 'SebepCafeİd3' },
            { data: 'KeyRepair3' },
            { data: 'Cctref3' },
            { data: 'RepairModule3' },
            { data: 'PartReplaced3' },
            { data: 'Unitprice3' },
            { data: 'Pricelist3' },
            { data: 'Tamir4' },
            { data: 'CareToolOnay4' },
            { data: 'SebepCafeİd4' },
            { data: 'KeyRepair4' },
            { data: 'Cctref4' },
            { data: 'RepairModule4' },
            { data: 'PartReplaced4' },
            { data: 'Unitprice4' },
            { data: 'Pricelist4' },
            { data: 'Tamir5' },
            { data: 'CareToolOnay5' },
            { data: 'SebepCafeİd5' },
            { data: 'KeyRepair5' },
            { data: 'Cctref5' },
            { data: 'RepairModule5' },
            { data: 'PartReplaced5' },
            { data: 'Unitprice5' },
            { data: 'Pricelist5' },
            { data: 'Tamir6' },
            { data: 'CareToolOnay6' },
            { data: 'SebepCafeİd6' },
            { data: 'KeyRepair6' },
            { data: 'Cctref6' },
            { data: 'RepairModule6' },
            { data: 'PartReplaced6' },
            { data: 'Unitprice6' },
            { data: 'Pricelist6' },
            { data: 'Tamir7' },
            { data: 'CareToolOnay7' },
            { data: 'SebepCafeİd7' },
            { data: 'KeyRepair7' },
            { data: 'Cctref7' },
            { data: 'RepairModule7' },
            { data: 'PartReplaced7' },
            { data: 'Unitprice7' },
            { data: 'Pricelist7' },
            { data: 'Tamir8' },
            { data: 'CareToolOnay8' },
            { data: 'SebepCafeİd8' },
            { data: 'KeyRepair8' },
            { data: 'Cctref8' },
            { data: 'RepairModule8' },
            { data: 'PartReplaced8' },
            { data: 'Unitprice8' },
            { data: 'Pricelist8' },
            { data: 'Tamir9' },
            { data: 'CareToolOnay9' },
            { data: 'SebepCafeİd9' },
            { data: 'KeyRepair9' },
            { data: 'Cctref9' },
            { data: 'RepairModule9' },
            { data: 'PartReplaced9' },
            { data: 'Unitprice9' },
            { data: 'Pricelist9' },
            { data: 'Tamir10' },
            { data: 'CareToolOnay10' },
            { data: 'SebepCafeİd10' },
            { data: 'KeyRepair10' },
            { data: 'Cctref10' },
            { data: 'RepairModule10' },
            { data: 'PartReplaced10' },
            { data: 'Unitprice10' },
            { data: 'Pricelist10' },
            { data: 'Tamir11' },
            { data: 'CareToolOnay11' },
            { data: 'SebepCafeİd11' },
            { data: 'KeyRepair11' },
            { data: 'Cctref11' },
            { data: 'RepairModule11' },
            { data: 'PartReplaced11' },
            { data: 'Unitprice11' },
            { data: 'Pricelist11' },
            { data: 'YeniKayitTarihi' },
            { data: 'KayitAlanKullanici' },
            { data: 'Emanetİmei' },
            { data: 'Cafeİd' },
            { data: 'KayitSitesi' },
            { data: 'Processoutcome' },
            { data: 'Processoutcomereason' },
            { data: 'Productcategory' },
            { data: 'Originalproductclass' },
            { data: 'Customertype' },
            { data: 'Address' },
            { data: 'PartNo' },
            { data: 'KvkDisiYsSite' },
            { data: 'MaxPartTat' },
            { data: 'BayiKodu' },
            { data: 'Tamir12' },
            { data: 'CareToolOnay12' },
            { data: 'SebepCafeİd12' },
            { data: 'KeyRepair12' },
            { data: 'Cctref12' },
            { data: 'RepairModule12' },
            { data: 'PartReplaced12' },
            { data: 'Unitprice12' },
            { data: 'Pricelist12' },
            { data: 'Tamir13' },
            { data: 'CareToolOnay13' },
            { data: 'SebepCafeİd13' },
            { data: 'KeyRepair13' },
            { data: 'Cctref13' },
            { data: 'RepairModule13' },
            { data: 'PartReplaced13' },
            { data: 'Unitprice13' },
            { data: 'Pricelist13' },
            { data: 'Tamir14' },
            { data: 'CareToolOnay14' },
            { data: 'SebepCafeİd14' },
            { data: 'KeyRepair14' },
            { data: 'Cctref14' },
            { data: 'RepairModule14' },
            { data: 'PartReplaced14' },
            { data: 'Unitprice14' },
            { data: 'Pricelist14' },
            { data: 'Tamir15' },
            { data: 'CareToolOnay15' },
            { data: 'SebepCafeİd15' },
            { data: 'RepairSymptomCode15' },
            { data: 'FaultCode15' },
            { data: 'KeyRepair15' },
            { data: 'Cctref15' },
            { data: 'RepairModule15' },
            { data: 'PartReplaced15' },
            { data: 'Unitprice15' },
            { data: 'Pricelist15' },
            { data: 'Tamir16' },
            { data: 'CareToolOnay16' },
            { data: 'SebepCafeİd16' },
            { data: 'RepairSymptomCode16' },
            { data: 'FaultCode16' },
            { data: 'KeyRepair16' },
            { data: 'PartNumber16' },
            { data: 'Cctref16' },
            { data: 'RepairModule16' },
            { data: 'PartReplaced16' },
            { data: 'Unitprice16' },
            { data: 'Pricelist16' },
            { data: 'Tamir17' },
            { data: 'CareToolOnay17' },
            { data: 'SebepCafeİd17' },
            { data: 'RepairSymptomCode17' },
            { data: 'FaultCode17' },
            { data: 'KeyRepair17' },
            { data: 'PartNumber17' },
            { data: 'Cctref17' },
            { data: 'RepairModule17' },
            { data: 'PartReplaced17' },
            { data: 'Unitprice17' },
            { data: 'Pricelist17' },
            { data: 'Tamir18' },
            { data: 'CareToolOnay18' },
            { data: 'SebepCafeİd18' },
            { data: 'RepairSymptomCode18' },
            { data: 'FaultCode18' },
            { data: 'KeyRepair18' },
            { data: 'PartNumber18' },
            { data: 'Cctref18' },
            { data: 'RepairModule18' },
            { data: 'PartReplaced18' },
            { data: 'Unitprice18' },
            { data: 'Pricelist18' },
            { data: 'Tamir19' },
            { data: 'CareToolOnay19' },
            { data: 'SebepCafeİd19' },
            { data: 'RepairSymptomCode19' },
            { data: 'FaultCode19' },
            { data: 'KeyRepair19' },
            { data: 'PartNumber19' },
            { data: 'Cctref19' },
            { data: 'RepairModule19' },
            { data: 'PartReplaced19' },
            { data: 'Unitprice19' },
            { data: 'Pricelist19' },
            { data: 'Tamir20' },
            { data: 'CareToolOnay20' },
            { data: 'SebepCafeİd20' },
            { data: 'RepairSymptomCode20' },
            { data: 'FaultCode20' },
            { data: 'KeyRepair20' },
            { data: 'PartNumber20' },
            { data: 'Cctref20' },
            { data: 'RepairModule20' },
            { data: 'PartReplaced20' },
            { data: 'Unitprice20' },
            { data: 'Pricelist20' },
            { data: 'CommodityCode' },
            { data: 'ReceivingDateTime' },
            { data: 'HighLevTechnican' },
            { data: 'AlimTarihi' },
            { data: 'PhoneNumber' },
            { data: 'OnarildiDate' },
            { data: 'ReceivedDate' },
            { data: 'ReplacingMeterialsCode12' },
            { data: 'ReplacingMeterialsCode13' },
            { data: 'ReplacingMeterialsCode14' },

        ]
    });

    $('#zq_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZteQlik.button(0).trigger();
    });

    $('#zq_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZteQlik.button(1).trigger();
    });

    $('#cf_export_print').on('click', function (e) {
        e.preventDefault();
        dtZteQlik.button(2).trigger();
    });
};