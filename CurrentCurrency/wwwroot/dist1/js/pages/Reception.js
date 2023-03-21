"use strict";

var formNoFilter;
var resimlerLoad = false;
var dokumanlarLoad = false;
var videoLoad = false;

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('Objid');
    if (objId != null) {
        var filter = {
            Objid: objId
        };
        LoadReception(filter);
    }
    const FormNo = urlParams.get('FormNo');
    const Years = urlParams.get('Years');
    if (FormNo != null && Years != null) {
        var filter = {
            FormNo: FormNo,
            Years:Years
        };
        LoadReception(filter);
    }
    MakeDatePicker("_SFilterStartDate");
    MakeDatePicker("_SFilterEndDate");
    //$('#_SContract').select2();
    //$('#_SDepartmanKodu').select2();
    //LoadBiggestSelect('/general/searchCustomerNo', '_SCustomerNo', 3, 'Seçiniz');
    //LoadBiggestSelect('/general/searchEndUserNo', '_SEndUser', 3, 'Seçiniz');
});

function LoadReception(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divReception");
    $.ajax({
        url: "/Reception/FilterReception",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpFormNo', "Form No");
            if (Object.keys(result).length > 0) {
                $('#drpFormNo').val($('#drpFormNo option:eq(1)').val().trim()).trigger('change');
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

        LoadPartial("divResepsiyonAciklama", "~/Views/Reception/Partial/_Aciklama.cshtml");
        LoadPartial("divResepsiyonBayi", "~/Views/Reception/Partial/_Bayi.cshtml");
        LoadPartial("divResepsiyonImei", "~/Views/Reception/Partial/_IMEI.cshtml");
        LoadPartial("divResepsiyonMusteri", "~/Views/Reception/Partial/_Musteri.cshtml");
        LoadPartial("divProjeBilgileri", "~/Views/Reception/Partial/_ProjeBilgileri.cshtml");

        $.ajax({
            url: '/Reception/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Form No : ' + result.FormNo + ' | Stok Kodu : ' + result.RModel.PartNo + ' | Imei No : ' + result.RModel.ImeiNo;
                document.getElementById("Objversion").value = result.RModel.Objversion;
                document.getElementById("rYears").value = result.Years;
                document.getElementById("rContract").value = result.Contract;
                document.getElementById("rDateEntered").value = new Date(parseInt(result.DateEntered.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("rState").value = result.State;
                document.getElementById("rLocalState").value = result.LocalState;
                document.getElementById("rDepartmanKodu").value = result.DepartmanKodu;
                //#region Elements
                document.getElementById("rCustomerNo").value = result.RModel.CustomerNo;
                document.getElementById("rCustomerName").value = result.RModel.CustomerName;
                document.getElementById("rCity").value = result.RModel.City;
                document.getElementById("rCounty").value = result.RModel.County;
                document.getElementById("rAddr1").value = result.RModel.Addr1;
                document.getElementById("rAddr2").value = result.RModel.Addr2;
                document.getElementById("rPhone").value = result.RModel.Phone;
                document.getElementById("rEndUser").value = result.RModel.EndUser;
                document.getElementById("rEndUserCode").value = result.RModel.EndUser;
                document.getElementById("rEndUserCity").value = result.RModel.EndUserCity;
                document.getElementById("rEndUserCounty").value = result.RModel.EndUserCounty;
                document.getElementById("rEndUserAddr1").value = result.RModel.EndUserAddr1;
                document.getElementById("rEndUserAddr2").value = result.RModel.EndUserAddr2;
                document.getElementById("rPsn").value = result.RModel.Psn;
                document.getElementById("rEndUserPhone").value = result.RModel.EndUserPhone;
                document.getElementById("rContactPhone").value = result.RModel.ContactPhone;
                document.getElementById("rEmail").value = result.RModel.Email;
                document.getElementById("rVergiDairesi").value = result.RModel.VergiDairesi;
                document.getElementById("rVergiNo").value = result.RModel.VergiNo;
                document.getElementById("rVergiAciklama").value = result.RModel.VergiAciklama;
                document.getElementById("rSegment").value = result.RModel.Segment;
                document.getElementById("rAltBayiKodu").value = result.RModel.AltBayiKodu;
                document.getElementById("rAltUnvan").value = result.RModel.AltUnvan;
                document.getElementById("rAltBayiAddr").value = result.RModel.AltBayiAddr;
                document.getElementById("rImeiNo").value = result.RModel.ImeiNo;
                document.getElementById("rSerialNo").value = result.RModel.SerialNo;
                document.getElementById("rUrunGrubu").value = result.RModel.UrunGrubu;
                document.getElementById("rUrunModel").value = result.RModel.UrunModel;
                document.getElementById("rPartNo").value = result.RModel.PartNo;
                document.getElementById("rPartCatalogDescription").value = result.RModel.PartCatalogDescription;
                document.getElementById("rBelgeTipi").value = result.RModel.BelgeTipi;
                document.getElementById("rKilit").value = result.RModel.Kilit;
                if (result.RModel.Btar != null) { document.getElementById("rBtar").value = new Date(parseInt(result.RModel.Btar.substr(6))).toLocaleDateString("tr-tr"); }
                document.getElementById("rGRef").value = result.RModel.GRef;
                document.getElementById("rFaturaNo").value = result.RModel.FaturaNo;
                if (result.RModel.CustomerDated != null) { document.getElementById("rCustomerDated").value = new Date(parseInt(result.RModel.CustomerDated.substr(6))).toLocaleDateString("tr-tr"); }
                document.getElementById("rIrsNo").value = result.RModel.IrsNo;
                document.getElementById("rWarrantyType").value = result.RModel.WarrantyType;
                //if (result.RModel.Gd) {
                //    document.getElementById("rGd").value = "GARANTİ DAHİLİ";
                //    document.getElementById("rGd").classList.remove('red darken-4 text-white');
                //    document.getElementById("rGd").classList.add('green darken-1 text-white');
                //} else {
                //    document.getElementById("rGd").value = "GARANTİ HARİÇ";
                //    document.getElementById("rGd").classList.remove('green darken-1 text-white');
                //    document.getElementById("rGd").classList.add('red darken-4 text-white');
                //}
                document.getElementById("rRmaNo").value = result.RModel.RmaNo;
                document.getElementById("rServisKabulNo").value = result.RModel.ServisKabulNo;
                document.getElementById("rImeiNo2").value = result.RModel.ImeiNo2;
                document.getElementById("rHw").value = result.RModel.Hw;
                document.getElementById("rKargoTipi").value = result.RModel.KargoTipi;
                document.getElementById("rKargoGonderiNo").value = result.RModel.KargoGonderiNo;
                document.getElementById("rKaporaTutar").value = result.RModel.KaporaTutar != 0 ? result.RModel.KaporaTutar : '';
                document.getElementById("rGlobalId").value = result.RModel.GlobalId;
                document.getElementById("rDoa").checked = result.RModel.Doa;
                document.getElementById("rTk").checked = result.RModel.Tk;
                document.getElementById("rMusteriAransin").checked = result.RModel.MusteriAransin;
                document.getElementById("rKargo2").checked = result.RModel.Kargo2;
                document.getElementById("rKurye").checked = result.RModel.Kurye;
                document.getElementById("rCnsn").checked = result.RModel.Cnsn;
                document.getElementById("rSikayet").value = result.RModel.Sikayet;
                document.getElementById("rTrKutusuz").checked = result.RModel.TrKutusuz;
                document.getElementById("rTrFarkliKutu").checked = result.RModel.TrFarkliKutu;
                document.getElementById("rSonKullanici").checked = result.RModel.SonKullanici;
                document.getElementById("rTimPortal").checked = result.RModel.TimPortal;
                document.getElementById("rBayiPortal").checked = result.RModel.BayiPortal;
                document.getElementById("rSonKullanici").checked = result.RModel.SonKullanici;
                document.getElementById("rEndUserAnket").checked = result.RModel.EndUserAnket;
                document.getElementById("rSigorta").checked = result.RModel.Sigorta;
                document.getElementById("rSonKullanici").checked = result.RModel.SonKullanici;
                //if (result.RModel.KullaniciKodu) { document.getElementById("rKullaniciKoduA").checked = true; } else { document.getElementById("rKullaniciKoduP").checked = true; }
                document.getElementById("rKullaniciKodu").checked = result.RModel.KullaniciKodu;
                document.getElementById("rCafeId").value = result.RModel.CafeId;
                document.getElementById("rOzelGarantiBilgisi").value = result.RModel.OzelGarantiBilgisi;
                document.getElementById("rLhubStatu").value = result.RModel.LhubStatu;
                //#endregion
                document.getElementById("rTse").checked = result.RModel.Tse;
                document.getElementById("rTseCertificate").checked = result.RModel.TseCertificate;
                $.get('/Function/GetKvkIcimi?ImeiNo=' + result.RModel.ImeiNo, function (result) {
                    if (result) {
                        $('#rKvkIci').removeClass("green darken-1");
                        $('#rKvkIci').removeClass("red darken-4");
                        $('#rKvkIci').removeClass("text-white");
                        //$('#rGd').removeClass("green darken-1");
                        //$('#rGd').removeClass("red darken-4");
                        //$('#rGd').removeClass("text-white");
                        if (result.filter(i => i.Name == "InKvk").map(i => i.Value)[0] == "TRUE") {
                            $('#rKvkIci').val("KVK İÇİ");
                            $('#rKvkIci').addClass("green darken-1 text-white");
                        }
                        else {
                            $('#rKvkIci').val("KVK DIŞI");
                            $('#rKvkIci').addClass("red darken-4 text-white");
                        }
                        //if (result.filter(i => i.Name == "GarantiliMi").map(i => i.Value)[0] == "TRUE") {
                        //    $('#rGd').val("GARANTİ DAHİLİ");
                        //    $('#rGd').addClass("green darken-1 text-white");
                        //}
                        //else {
                        //    $('#rGd').val("GARANTİ HARİÇ");
                        //    $('#rGd').addClass("red darken-4 text-white");
                        //}
                    }
                });
                $.get('/General/HasWarranty?Contract=' + result.Contract + '&PartNo=' + result.RModel.PartNo + '&WarrantyType=' + result.RModel.WarrantyType, function (result) {
                    $('#rGd').removeClass("green darken-1");
                    $('#rGd').removeClass("red darken-4");
                    $('#rGd').removeClass("text-white");
                    if (result) {
                        $('#rGd').val("GARANTİ DAHİLİ");
                        $('#rGd').addClass("green darken-1 text-white");
                    }
                    else {
                        $('#rGd').val("GARANTİ HARİÇ");
                        $('#rGd').addClass("red darken-4 text-white");
                    }
                });
                LoadServiceComplaint(result.Years, result.FormNo, true, true, true);
                LoadReceivedItem(result.Years, result.FormNo, true, true, true);
                LoadServiceComplaintOlds(result.RModel.ImeiNo, result.FormNo, false, false);
                LoadProjectDetail(result.Years, result.FormNo);
                LoadServiceStates(result.Years, result.FormNo, false, true);
                LoadServiceTransHist(result.Years, result.FormNo, false, false);
                document.getElementById("rToContract").value = result.RModel.ToContract;
                document.getElementById("rPrevContract").value = result.RModel.PrevContract;
                //reloadFiles(result.Years, result.FormNo);
                //reloadDocuments(result.Years, result.FormNo);
                LoadSurvey(result.Years, result.FormNo);
                var filter = {
                    Objid: Objid,
                    FormNo: result.FormNo,
                    Years: result.Years,
                    Site: result.Contract,
                    Contract: result.Contract
                };

                formNoFilter = filter;
                DoubleClickDiv("divResepsiyonBayi", filter, UpdateReceptionBayi, "~/Views/Reception/Partial/Update/_UpdateBayi.cshtml");
                DoubleClickDiv("divResepsiyonMusteri", filter, UpdateReceptionMusteri, "~/Views/Reception/Partial/Update/_UpdateMusteri.cshtml");
                DoubleClickDiv("divResepsiyonImei", filter, UpdateReceptionImei, "~/Views/Reception/Partial/Update/_UpdateImei.cshtml");
                DoubleClickDiv("divResepsiyonAciklama", filter, UpdateReceptionAciklama, "~/Views/Reception/Partial/Update/_UpdateAciklama.cshtml");
                DoubleClickDiv("divProjeBilgileri", filter, InsertUpdateProjeCihazBilgileri, "~/Views/Reception/Partial/Update/_UpdateProjeBilgileri.cshtml");
                
                $("#ctxOzelNotTanimlama").removeClass("disabled");
                $("#ctxEmanetGirisi").removeClass("disabled");
                $("#ctxLabaratuvaraAktar").removeClass("disabled");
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
                ClearAll("divReception");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        ClearAll("divReception");
    }
    
    setTimeout(() => {    
        ShowPopup("divReception");    
    }, 1000);

    //var filter = {
    //    FormNo: document.getElementById("selectedFormNo").innerText
    //};
    //DoubleClickDiv("ReceptionGenelBilgiler", filter, LoadReception, "~/Views/Reception/Partial/_GenelBilgiler.cshtml");
};

$("#resimler-tab").click(function () {
    if (resimlerLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#rYears').val().trim();
            reloadFiles(Years, FormNo);
            resimlerLoad = true;
        }
    }
});

$("#dokumanlar-tab").click(function () {
    if (dokumanlarLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#rYears').val().trim();
            reloadDocuments(Years, FormNo);
            dokumanlarLoad = true;
        }
    }
});

$("#video-tab").click(function () {
    if (videoLoad == false) {
        var FormNo = $("#drpFormNo :selected").text();
        if (FormNo != "Form No") {
            var Years = $('#rYears').val().trim();
            reloadVideos(Years, FormNo);
            videoLoad = true;
        }
    }
});

function GetDetail() {
    var FormNo = $("#drpFormNo").val().trim();
    if (FormNo != "" && FormNo != 0) {
        $.ajax({
            url: '/Reception/LoadReception',
            type: "POST",
            data: { 'FormNo': FormNo },
            success: function (result) {
                $("#tgenel").html("");
                $("#tgenel").html(result);
            },
            error: function (result) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                $("#genel").html("");
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", err.Message);
        $("#genel").html("");
        $("#proje").html("");
        $("#statu").html("");
        $("#tarihce").html("");
        $("#yuksek").html("");
        $("#xml").html("");
    }
};
function LoadProjectDetail(Years, FormNo) {
    $.ajax({
        url: '/Reception/GetProject',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            document.getElementById("rProjeId").value = result.ProjeId != 0 ? result.ProjeId : '';
            document.getElementById("rProjectName").value = result.ProjectName;
            document.getElementById("rDosyaNo").value = result.DosyaNo;
            document.getElementById("rSertifikaNo").value = result.SertifikaNo;
            document.getElementById("rUrunSatisFiyati").value = result.UrunSatisFiyati != 0 ? result.UrunSatisFiyati : '';
            document.getElementById("rFiyatRedSebebi").value = result.FiyatRedSebebi;
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
            document.getElementById("rProjeId").value = "";
            document.getElementById("rProjectName").value = "";
            document.getElementById("rDosyaNo").value = "";
            document.getElementById("rSertifikaNo").value = "";
            document.getElementById("rUrunSatisFiyati").value = "";
            document.getElementById("rFiyatRedSebebi").value = "";
        }
    });

};

function UpdateReceptionBayi(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reception/CheckReceptionBayi',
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
function UpdateReceptionMusteri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reception/CheckReceptionMusteri',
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
function UpdateReceptionImei(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reception/CheckReceptionImei',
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
function UpdateReceptionAciklama(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reception/CheckReceptionAciklama',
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

function NewReceptionAciklama(divId, filter) {
    $.ajax({
        url: '/Reception/NewReceptionAciklama',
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

function NewReceptionBayi(divId, filter) {
    $.ajax({
        url: '/Reception/NewReceptionBayi',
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

function NewReceptionImei(divId, filter) {
    $.ajax({
        url: '/Reception/NewReceptionImei',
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

function NewReceptionMusteri(divId, filter) {
    $.ajax({
        url: '/Reception/NewReceptionMusteri',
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
$("#rChangeUser").val()
function InitOzelNotModal() {
    if (formNoFilter.ObjId != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: formNoFilter,
            success: function (result) {
                $("#divOzelNotModal").html(result);
                LoadServiceSpecialNote($("#rYears").val().trim(), formNoFilter.FormNo, false, true, 5, true);
                LoadServiceSpecialNote2($("#rYears").val().trim(), formNoFilter.FormNo, false, false, 5, true);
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
        FormNo: formNoFilter.FormNo,
        Years: $("#rYears").val(),
        ChangeUser: $("#rChangeUser").val(),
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

function InitEmanetGirisi() {
    window.open('/Deposit?FormNo=' + formNoFilter.FormNo, "_blank");
}

function LabaratuvaraAktar() {
    if (formNoFilter.ObjId != "") {
        $.ajax({
            url: '/Reception/LabaratuvaraAktar',
            method: "post",
            data: formNoFilter,
            success: function (result) {
                $("#divLabaAktar").html(result);
                $("#modalLabaAktar").modal("show");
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

function InsertUpdateProjeCihazBilgileri(divId, filter) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/Reception/InitProjeCihazBilgileri',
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

function WebLabaAktar() {
    var State = $("#rState").val().trim();
    var Objid = $("#drpFormNo").val().trim();
    var Objversion = $("#Objversion").val().trim();
    var Years = $("#rYears").val().trim();
    var FormNo = $("#drpFormNo option:selected").text();
    if (State == "Kayit Yapildi") {
        if (FormNo != "" && Years != "") {
            $.get('/Reception/InitWebLabaAktar?Years=' + Years + '&FormNo=' + FormNo, function (data) {
                console.dir(data.toLowerCase());
                if (data.toLowerCase() === 'true') {
                    if (Objid != "" && Objversion != "") {
                        $.ajax({
                            url: '/Reception/WebLabaAktar',
                            type: "POST",
                            dataType: "json",
                            data: {
                                'Objid': Objid,
                                'Objversion': Objversion
                            },
                            success: function (result) {
                                if (result.Success) {
                                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                                    window.location.href = '/Reception?Objid=' + encodeURIComponent(Objid);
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
            });
        }
    }
};