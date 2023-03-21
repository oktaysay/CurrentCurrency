"use strict";
var dokumanlarLoad = false;
$(document).ready(function () {

    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('ObjId');
    if (objId != null) {
        var filter = {
            Objid: objId
        };
        LoadPayment(filter);
    }
});

function LoadPayment(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divPaymentApprove");
    $.ajax({
        url: "/Payment/FilterPaymentApprove",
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

function PaymentApproveSelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var ObjId = $("#drpFormNo").val().trim();
    if (ObjId != "" && ObjId != 0) {
        $.ajax({
            url: '/Payment/ServiceRequestSelected',
            type: "POST",
            dataType: "json",
            data: { 'ObjId': ObjId },
            success: function (result) {
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo;
                document.getElementById("pYears").value = result.Years;
                document.getElementById("pContract").value = result.Contract;
                document.getElementById("pDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("pState").value = result.State;
                document.getElementById("pLocalState").value = result.LocalState;
                document.getElementById("pTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("pServisKabulNo").value = result.ServisKabulNo != 0 ? result.ServisKabulNo : '';
                document.getElementById("pFirstContract").value = result.FirstContract;
                document.getElementById("pKargo").value = result.Kargo;
                document.getElementById("pUrunGrubu").value = result.pModel.UrunGrubu;
                document.getElementById("pPartNo").value = result.pModel.PartNo;
                document.getElementById("pPartCatalogDescription").value = result.pModel.PartCatalogDescription;
                document.getElementById("pImeiNo").value = result.pModel.ImeiNo;
                document.getElementById("pKaydiAlan").value = result.pModel.KaydiAlan;
                document.getElementById("pTeknisyenKodu").value = result.TeknisyenKodu;
                document.getElementById("pWarrantyType").value = result.pModel.WarrantyType;
                document.getElementById("pPriceDesc").value = result.pModel.PriceDesc;
                document.getElementById("pUcretIadesiAlindi").checked = result.pModel.UcretIadesiAlindi;
                document.getElementById("pSigorta").checked = result.pModel.Sigorta;
                document.getElementById("pOnayVerilmemisGunSayisi").value = result.pModel.OnayVerilmemisGunSayisi;
                document.getElementById("pIVRGunSayisi").value = result.pModel.IVRGunSayisi;
                document.getElementById("pIscilik").value = result.pModel.Iscilik;
                document.getElementById("pLabourPrice").value = result.LabourPrice.toLocaleString("tr-TR");
                document.getElementById("pComponentPrice").value = result.ComponentPrice.toLocaleString("tr-TR");
                document.getElementById("pNetPrice").value = result.NetPrice.toLocaleString("tr-TR");
                document.getElementById("pNetPriceKdvInclude").value = result.NetPriceKdvInclude.toLocaleString("tr-TR");
                document.getElementById("pDiscountKdvInclude").value = result.DiscountKdvInclude.toLocaleString("tr-TR");

                document.getElementById("pCustomerNo").value = result.CustomerNo;
                document.getElementById("pCustomerName").value = result.CustomerName;
                document.getElementById("pCity").value = result.City;
                document.getElementById("pKargo2").checked = result.Kargo2;
                document.getElementById("pAddr1").value = result.Addr1;
                document.getElementById("pAddr2").value = result.Addr2;
                document.getElementById("pPhone").value = result.Phone;

                document.getElementById("pEndUser").value = result.pModel.EndUser;
                document.getElementById("pEndUserCity").value = result.pModel.EndUserCity;
                document.getElementById("pEndUserCounty").value = result.pModel.EndUserCounty;
                document.getElementById("pIsSpecialCustomer").checked = result.pModel.IsSpecialCustomer;
                document.getElementById("pEndUserAddr1").value = result.pModel.EndUserAddr1;
                document.getElementById("pEndUserAddr2").value = result.pModel.EndUserAddr2;
                document.getElementById("pContactPhone").value = result.pModel.ContactPhone;
                document.getElementById("pEmail").value = result.pModel.Email;
                document.getElementById("pEndUserPhone").value = result.pModel.EndUserPhone;
                document.getElementById("pEndUserPhone2").value = result.pModel.EndUserPhone2;
                document.getElementById("pVergiDairesi").value = result.pModel.VergiDairesi;
                document.getElementById("pVergiAciklama").value = result.pModel.VergiAciklama;
                document.getElementById("pVergiNo").value = result.pModel.VergiNo;


                document.getElementById("cbSikayet").value = result.pModel.Sikayet;
                document.getElementById("cbLhubStatu").value = result.pModel.LhubStatu;


                //#endregion
                LoadServiceSpecialNote(result.Years, result.FormNo);
                LoadServiceTransHist(result.Years, result.FormNo);
                LoadServiceRepair(result.Years, result.FormNo);
                LoadServiceInvoice(result.Years, result.FormNo);
                LoadServicePayment(result.Years, result.FormNo, true, true);
                LoadServiceComplaint(result.Years, result.FormNo);
                LoadServiceComplaintOlds(result.pModel.ImeiNo, result.FormNo);
                LoadFiyatRedSebep(result.Years, result.FormNo);
                LoadProjectInformation(result.Years, result.FormNo);
                //reloadDocuments(result.Years, result.FormNo);


                filter = {
                    ObjId: result.ObjId,
                    Years: result.Years,
                    FormNo: result.FormNo,
                    Contract:result.Contract
                };
                $(".ctx-item").removeClass("disabled");
                var filterFormNo = {
                    FormNo: result.FormNo,
                    Years: result.Years
                };

                $('#dokumanlar').html("");
                dokumanlarLoad = false;

                DoubleClickDiv("PaymentFaturaBilgileri", filterFormNo, UpdateFaturaBilgileri, "~/Views/Payment/Partial/Update/_UpdateFaturaBilgileri.cshtml");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                document.getElementById("pYears").value = "";
                document.getElementById("pContract").value = "";
                document.getElementById("pDateEntered").value = "";
                document.getElementById("pState").value = "";;
                document.getElementById("pLocalState").value = "";
                document.getElementById("pTeknisyenKodu").value = "";
                document.getElementById("pServisKabulNo").value = "";
                document.getElementById("pFirstContract").value = "";
                document.getElementById("pKargo").value = "";
                document.getElementById("pUrunGrubu").value = "";
                document.getElementById("pPartNo").value = "";
                document.getElementById("pPartCatalogDescription").value = "";
                document.getElementById("pImeiNo").value = "";
                document.getElementById("pKaydiAlan").value = "";
                document.getElementById("pTeknisyenKodu").value = "";
                document.getElementById("pWarrantyType").value = "";
                document.getElementById("pPriceDesc").value = "";
                document.getElementById("pUcretIadesiAlindi").checked = false;
                document.getElementById("pSigorta").checked = false;
                document.getElementById("pOnayVerilmemisGunSayisi").value = "";
                document.getElementById("pIVRGunSayisi").value = "";
                document.getElementById("pIscilik").value = "";
                document.getElementById("pLabourPrice").value = "";
                document.getElementById("pComponentPrice").value = "";
                document.getElementById("pNetPrice").value = "";
                document.getElementById("pNetPriceKdvInclude").value = "";
                document.getElementById("pDiscountKdvInclude").value = "";

                document.getElementById("pCustomerNo").value = "";
                document.getElementById("pCustomerName").value = "";
                document.getElementById("pCity").value = "";
                document.getElementById("pKargo2").checked = false;
                document.getElementById("pAddr1").value = "";
                document.getElementById("pAddr2").value = "";
                document.getElementById("pPhone").value = "";

                document.getElementById("pEndUser").value = "";
                document.getElementById("pEndUserCity").value = "";
                document.getElementById("pEndUserCounty").value = "";
                document.getElementById("pIsSpecialCustomer").checked = false;
                document.getElementById("pEndUserAddr1").value = "";
                document.getElementById("pEndUserAddr2").value = "";
                document.getElementById("pContactPhone").value = "";
                document.getElementById("pEmail").value = "";
                document.getElementById("pEndUserPhone").value = "";
                document.getElementById("pEndUserPhone2").value = "";
                document.getElementById("pVergiDairesi").value = "";
                document.getElementById("pVergiAciklama").value = "";
                document.getElementById("pVergiNo").value = "";
                //#endregion
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        document.getElementById("pYears").value = "";
        document.getElementById("pContract").value = "";
        document.getElementById("pDateEntered").value = "";
        document.getElementById("pState").value = "";;
        document.getElementById("pLocalState").value = "";
        document.getElementById("pTeknisyenKodu").value = "";
        document.getElementById("pServisKabulNo").value = "";
        document.getElementById("pFirstContract").value = "";
        document.getElementById("pKargo").value = "";
        document.getElementById("pUrunGrubu").value = "";
        document.getElementById("pPartNo").value = "";
        document.getElementById("pPartCatalogDescription").value = "";
        document.getElementById("pImeiNo").value = "";
        document.getElementById("pKaydiAlan").value = "";
        document.getElementById("pTeknisyenKodu").value = "";
        document.getElementById("pWarrantyType").value = "";
        document.getElementById("pPriceDesc").value = "";
        document.getElementById("pUcretIadesiAlindi").checked = false;
        document.getElementById("pSigorta").checked = false;
        document.getElementById("pOnayVerilmemisGunSayisi").value = "";
        document.getElementById("pIVRGunSayisi").value = "";
        document.getElementById("pIscilik").value = "";
        document.getElementById("pLabourPrice").value = "";
        document.getElementById("pComponentPrice").value = "";
        document.getElementById("pNetPrice").value = "";
        document.getElementById("pNetPriceKdvInclude").value = "";
        document.getElementById("pDiscountKdvInclude").value = "";

        document.getElementById("pCustomerNo").value = "";
        document.getElementById("pCustomerName").value = "";
        document.getElementById("pCity").value = "";
        document.getElementById("pKargo2").checked = false;
        document.getElementById("pAddr1").value = "";
        document.getElementById("pAddr2").value = "";
        document.getElementById("pPhone").value = "";

        document.getElementById("pEndUser").value = "";
        document.getElementById("pEndUserCity").value = "";
        document.getElementById("pEndUserCounty").value = "";
        document.getElementById("pIsSpecialCustomer").checked = false;
        document.getElementById("pEndUserAddr1").value = "";
        document.getElementById("pEndUserAddr2").value = "";
        document.getElementById("pContactPhone").value = "";
        document.getElementById("pEmail").value = "";
        document.getElementById("pEndUserPhone").value = "";
        document.getElementById("pEndUserPhone2").value = "";
        document.getElementById("pVergiDairesi").value = "";
        document.getElementById("pVergiAciklama").value = "";
        document.getElementById("pVergiNo").value = "";

    }
    setTimeout(() => {
        ShowPopup("divPaymentApprove");
    }, 1000);
};

$("#dokumanlar-tab").click(function () {
    if (dokumanlarLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#pYears').val().trim();
            reloadDocuments(Years, FormNo);
            dokumanlarLoad = true;
        }
    }
});

function LoadServiceInvoice(Years, FormNo) {
    $.ajax({
        url: '/Delivery/GetServiceInvoice',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            if (result.InvoiceDate!=null) document.getElementById("siInvoiceDate").value = new Date(parseInt(result.InvoiceDate.substr(6))).toLocaleDateString("tr-tr");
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
        }
    });

};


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

function NotResponded() {
    $.ajax({
        url: '/Payment/ClickNotResponded',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function CreateCallRecord() {
    $.ajax({
        url: '/Payment/ClickCreateCallRecord',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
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

function WaitingPayment() {
    $.ajax({
        url: '/Payment/ClickWaitingPayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function PriceApprovedPayment() {
    $.ajax({
        url: '/Payment/ClickPriceApprovedPayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function WrongNumber() {
    $.ajax({
        url: '/Payment/ClickWrongNumber',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function WaitingInvoice() {
    $.ajax({
        url: '/Payment/ClickWaitingInvoice',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function WaitingInsurance() {
    $.ajax({
        url: '/Payment/ClickWaitingInsurance',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function WaitingAnswer() {
    $.ajax({
        url: '/Payment/ClickWaitingAnswer',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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

function ApprovePayment() {
    $.ajax({
        url: '/Payment/ClickApprovePayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.responseJSON);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function RejectPayment() {
    $.ajax({
        url: '/Payment/ClickRejectPayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                PaymentApproveSelected();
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
var dtFiyatRedSebep;
function LoadFiyatRedSebep(Years, FormNo) {
    dtFiyatRedSebep = $('#dtFiyatRedSebep').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/Payment/GetFiyatRedSebep",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Sebep' },
            { data: 'Approved', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var Objversion = row.Objversion;
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateFiyatRedSebep(\'' + data + '\',\'' + Objversion + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
    });
};

function UpdateFiyatRedSebep(Objid, Objversion) {
    $.ajax({
        url: "/Payment/UpdateFiyatRedSebep",
        method: "post",
        data: {
            'Objid': Objid,
            'Objversion': Objversion
        },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtFiyatRedSebep.ajax.reload();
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

function LoadWaitingPaymentApprove() {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divPaymentApprove");
    $.ajax({
        url: '/Payment/LoadWaitingPaymentApprove',
        type: "POST",
        data: {},
        success: function (result) {
            //    console.dir(result);
            //    var array = result;
            //    var items = []
            //    for (var i = 0; i < array.length; i++) {
            //        items.push({ id: array[i]["Value"], text: array[i]["Text"] })
            //    }
            //    pageSize = 50
            //    jQuery.fn.select2.amd.require(["select2/data/array", "select2/utils"],
            //        function (ArrayData, Utils) {
            //            function CustomData($element, options) {
            //                CustomData.__super__.constructor.call(this, $element, options);
            //            }
            //            Utils.Extend(CustomData, ArrayData);
            //            CustomData.prototype.query = function (params, callback) {
            //                var results = [];
            //                if (params.term && params.term !== '') {
            //                    results = _.filter(items, function (e) {
            //                        return e.text.toUpperCase().indexOf(params.term.toUpperCase()) >= 0;
            //                    });
            //                } else {
            //                    results = items;
            //                }
            //                if (!("page" in params)) {
            //                    params.page = 1;
            //                }
            //                var data = {};
            //                data.results = results.slice((params.page - 1) * pageSize, params.page * pageSize);
            //                data.pagination = {};
            //                data.pagination.more = params.page * pageSize < results.length;
            //                callback(data);
            //            };
            //            $("#drpFormNo").select2({
            //                ajax: {},
            //                dataAdapter: CustomData
            //            });
            //        })
            //},
            LoadSelect(result, 'drpFormNo', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                $('#drpFormNo').val($('#drpFormNo option:eq(1)').val().trim()).trigger('change.select2');
            }
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", err.Message);

        }
    });
};

function LoadDiscount()
{
    var Objid = $("#drpFormNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: "/Payment/UpdateDisc",
            method: "post",
            data: {
                'Years': filter.Years,
                'FormNo': filter.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form numarası seçiniz");
    }
};

function UpdateFaturaBilgileri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Payment/CheckFaturaBilgileri',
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