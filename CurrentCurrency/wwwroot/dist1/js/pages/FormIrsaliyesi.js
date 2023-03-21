"use strict";
var filter;

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const objId = urlParams.get('Objid');
    if (objId!=null) {
        var filter = {
            Objid: objId
        };
        LoadFormIrsaliyesi(filter);
    }
    const IrsNo = urlParams.get('IrsNo');
    if (IrsNo!=null) {
        var filter = {
            IrsNo: IrsNo
        };
        LoadFormIrsaliyesi(filter);
    }
    MakeDatePicker("_SIrsaliyeTrhStart");
    MakeDatePicker("_SIrsaliyeTrhEnd");
    MakeDatePicker("_SDatedStart");
    MakeDatePicker("_SDatedEnd");
    //MakeSelect2('_SContract');
    //LoadBiggestSelect('/general/searchCustomerNo', '_SCustomerNo', 3, 'Seçiniz');
});

function LoadFormIrsaliyesi(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedIrsaliyeNo").innerText = "";
    ClearAll("divFormIrsaliyesi");
    $.ajax({
        url: "/FormIrsaliyesi/FilterIrsaliye",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpIrsNo', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                $('#drpIrsNo').val($('#drpIrsNo option:eq(1)').val()).trigger('change.select2');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
};

function IrsNoSelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpIrsNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/FormIrsaliyesi/IrsaliyeNoSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("Objid").value = result.Objid;
                document.getElementById("Objversion").value = result.Objversion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedIrsaliyeNo").innerText = 'İrsaliye No : ' + result.IrsNo;
                document.getElementById("iYears").value = result.Years;
                document.getElementById("iContract").value = result.Contract;
                document.getElementById("iCustomerEndUser").value = result.CustomerEndUser;
                document.getElementById("iCustomerNo").value = result.CustomerNo;
                document.getElementById("iCustomerDesc").value = result.CustomerDesc;
                document.getElementById("iAddr1").value = result.Addr1;
                document.getElementById("iAddr2").value = result.Addr2;
                document.getElementById("iPostaKodu").value = result.PostaKodu;
                document.getElementById("iCounty").value = result.County;
                document.getElementById("iCity").value = result.City;
                document.getElementById("iVergiDairesi").value = result.VergiDairesi;
                document.getElementById("iVergiNo").value = result.VergiNo;
                document.getElementById("iIrsaliyeTrh").value = new Date(parseInt(result.IrsaliyeTrh.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("iDated").value = new Date(parseInt(result.Dated.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("iNumberOfCopies").value = result.NumberOfCopies;
                document.getElementById("iFndUser").value = result.FndUser;
                document.getElementById("iOfficialNo").value = result.OfficialNo;
                document.getElementById("iAciklama").value = result.Aciklama;
                document.getElementById("iKargoFirma").value = result.KargoFirma;
                document.getElementById("iEttn").value = result.Ettn;
                document.getElementById("iSoforAdSoyad").value = result.SoforAdSoyad;
                document.getElementById("iSoforTc").value = result.SoforTc;
                document.getElementById("iPlaka").value = result.Plaka;

                LoadIrsaliyeFormlar(result.IrsNo);
                LoadIrsaliyeParcalar(result.IrsNo);
                LoadRightClick();
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedIrsaliyeNo").innerText = "";
                ClearAll("divFormIrsaliyesi");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedIrsaliyeNo").innerText = "";
        ClearAll("divFormIrsaliyesi");
    }
    setTimeout(() => {
        ShowPopup("divFormIrsaliyesi");
    }, 1000);


};

function YeniIrsNoSelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpIrsNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/FormIrsaliyesi/IrsaliyeNoSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': encodeURIComponent(Objid) },
            success: function (result) {
                document.getElementById("Objid").value = result.Objid;
                document.getElementById("Objversion").value = result.Objversion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedIrsaliyeNo").innerText = 'İrsaliye No : ' + result.IrsNo;
                document.getElementById("iYears").value = result.Years;
                document.getElementById("iContract").value = result.Contract;
                document.getElementById("iCustomerEndUser").value = result.CustomerEndUser;
                document.getElementById("iCustomerNo").value = result.CustomerNo;
                document.getElementById("iCustomerDesc").value = result.CustomerDesc;
                document.getElementById("iAddr1").value = result.Addr1;
                document.getElementById("iAddr2").value = result.Addr2;
                document.getElementById("iPostaKodu").value = result.PostaKodu;
                document.getElementById("iCounty").value = result.County;
                document.getElementById("iCity").value = result.City;
                document.getElementById("iVergiDairesi").value = result.VergiDairesi;
                document.getElementById("iVergiNo").value = result.VergiNo;
                document.getElementById("iIrsaliyeTrh").value = new Date(parseInt(result.IrsaliyeTrh.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("iDated").value = new Date(parseInt(result.Dated.substr(6))).toLocaleDateString("tr-tr");
                document.getElementById("iNumberOfCopies").value = result.NumberOfCopies;
                document.getElementById("iFndUser").value = result.FndUser;
                document.getElementById("iOfficialNo").value = result.OfficialNo;
                document.getElementById("iAciklama").value = result.Aciklama;
                document.getElementById("iKargoFirma").value = result.KargoFirma;
                document.getElementById("iEttn").value = result.Ettn;
                document.getElementById("iSoforAdSoyad").value = result.SoforAdSoyad;
                document.getElementById("iSoforTc").value = result.SoforTc;
                document.getElementById("iPlaka").value = result.Plaka;

                LoadIrsaliyeSatirlar(result.IrsNo, true, true, true);
                LoadRightClickYeniFormIrsaliyesi();
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedIrsaliyeNo").innerText = "";
                ClearAll("divFormIrsaliyesi");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedIrsaliyeNo").innerText = "";
        ClearAll("divFormIrsaliyesi");
    }

    setTimeout(() => {
        ShowPopup("divFormIrsaliyesi");
    }, 1000);
};

function LoadIrsaliyeFormlar(IrsaliyeNo) {
    var dtFormlar = $('#dtFormlar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/FormIrsaliyesi/GetIrsaliyeFormlar",
            data: { 'IrsaliyeNo': IrsaliyeNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'IrsNo' },
            { data: 'FormNo' },
            { data: 'StokKodu' },
            { data: 'Imei' },
            { data: 'GarantiTipi' },
            { data: 'SeriNo' },
            { data: 'IletisimNo' }
        ]
    });
};

function LoadIrsaliyeParcalar(IrsaliyeNo) {
    var dtParcalar = $('#dtParcalar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/FormIrsaliyesi/GetIrsaliyeParcalar",
            data: { 'IrsaliyeNo': IrsaliyeNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'StokKodu' },
            { data: 'StokTanimi' },
            { data: 'SeriNo' },
            { data: 'Miktar' }
        ]
    });
};
var dtSatirlar;
function LoadIrsaliyeSatirlar(IrsaliyeNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtSatirlar = $('#dtSatirlar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/FormIrsaliyesi/GetIrsaliyeSatirlar",
            data: { 'IrsaliyeNo': IrsaliyeNo }
        },
        columns: [
            { data: 'IrsNo' },
            { data: 'PartNo' },
            { data: 'Tanim' },
            { data: 'Seri' },
            { data: 'Adet' },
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
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateIrsaliyeSatirlari(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/FormIrsaliyesi/RemoveIrsaliyeSatirlari\',\'' + data + '\',\'' + Objversion + '\',\'dtSatirlar\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar NewIrsaliyeSatirlari">frtip'
    });
    if (AllowInsert) {
        $("div.NewIrsaliyeSatirlari").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewIrsaliyeSatirlari(' + IrsaliyeNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function UpdateIrsaliye() {
    var Objid = $("#drpIrsNo").val().trim();
    if (Objid != "") {
        $.ajax({
            url: '/FormIrsaliyesi/UpdateIrsaliye',
            method: "post",
            data: { 'Objid': Objid },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").html(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
    }
};

function ModifyIrsaliye() {
    if ($("#frmIrsaliye").valid()) {
        var data = $('#frmIrsaliye').serializeObject();
        if (data) {
            $.ajax({
                url: '/FormIrsaliyesi/ModifyIrsaliye',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(data),
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        var filter = { 'Objid': data.Objid };
                        LoadFormIrsaliyesi(filter);
                        ClearModal("LoadModal");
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
};

function DeleteIrsaliye() {
    var Objid = $("#drpIrsNo").val().trim();
    var Objversion = $("#Objversion").val().trim();
    var IrsNo = $("#drpIrsNo option:selected").text();
    if (Objid != "") {
        Swal.fire({
            text: IrsNo + " Nolu irsaliyeyi silmek istediğinize emin misiniz?.",
            title: "Kayıt Silinecek",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Evet",
            cancelButtonText: "Hayır",
            customClass: {
                confirmButton: 'btn btn-success btn-shadow font-weight-bold min-w-100px',
                cancelButton: 'btn btn-primary btn-shadow font-weight-bold min-w-100px'
            },
            reverseButtons: true
        }).then(function (emmaConfirm) {
            if (emmaConfirm.value) {
                $.ajax({
                    url: '/FormIrsaliyesi/DeleteIrsaliye',
                    type: "POST",
                    dataType: "json",
                    data: { 'Objid': Objid, 'Objversion': Objversion },
                    success: function (result) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        LoadFormIrsaliyesi(filter);
                    },
                    error: function (err) {
                        ScreenMessage("error", "Hata Oluştu", err.Message);
                    }
                });
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
    }
};

function NewIrsaliye() {
    $.ajax({
        url: '/FormIrsaliyesi/NewIrsaliye',
        method: "post",
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").html(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function InsertIrsaliye() {
    if ($("#frmIrsaliye").valid()) {
        var data = $('#frmIrsaliye').serializeObject();
        if (data.CustomerNo == "ENDUSER") {
            data.Addr1 = $('#irsAddr1Text').val().trim();
        }
        else {
            data.Addr1 = $('#irsAddr1 option:selected').text();
        }
        if (data) {
            $.ajax({
                url: '/FormIrsaliyesi/InsertIrsaliye',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(data),
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        var filter = { 'Objid': encodeURIComponent(result.ReturnId) };
                        LoadFormIrsaliyesi(filter);
                        ClearModal("LoadModal");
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
};

function EIrsaliyeBasKargosuz() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    if (IrsNo != "") {
        $.ajax({
            url: "/FormIrsaliyesi/EIrsaliyeBasKargosuz",
            method: "post",
            data: {
                'IrsNo': IrsNo,
                'Years':Years
            },
            success: function (result) {
                if (result.Success) {
                    window.open(result.Message, '_blank');
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
    }
};

function EIrsaliyeBas() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    if (IrsNo != "") {
        $.ajax({
            url: "/FormIrsaliyesi/EIrsaliyeBas",
            method: "post",
            data: {
                'IrsNo': IrsNo,
                'Years':Years
            },
            success: function (result) {
                if (result.Success) {
                    window.open(result.Message, '_blank');
                }
                else {
                    ScreenMessage("error", result.Message);
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
    }
};

function EIrsaliyeLinkAc() {
    var Ettn = $("#iEttn").val().trim();
    var OfficialNo = $("#iOfficialNo").val().trim();
    if (OfficialNo != null) {
        if (Ettn != "") {
            $.ajax({
                url: "/FormIrsaliyesi/EIrsaliyeLinkAc",
                method: "post",
                data: {
                    'EttNo': Ettn
                },
                success: function (result) {
                    window.open(result.Message, '_blank');
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "Ettn Numarası Seçilmedi");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Resmi irsaliye Numarası Seçilmedi");
    }
};

function EIrsaliyeIptalEt() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var OfficialNo = $("#iOfficialNo").val().trim();
    if (IrsNo != "") {
        $.ajax({
            url: "/FormIrsaliyesi/EIrsaliyeIptalEt",
            method: "post",
            data: {
                'IrsNo': IrsNo,
                'OfficialNo': OfficialNo
            },
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
    }
};

function EIrsaliyeOlusturYiciGonder() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    var CustDesc = $("#iCustomerDesc").val().trim();
    if (Years != null) {
        if (IrsNo != "") {
            $.ajax({
                url: "/FormIrsaliyesi/EIrsaliyeOlusturYiciGonder",
                method: "post",
                data: {
                    'CustDesc': CustDesc,
                    'IrsNo': IrsNo,
                    'Years':Years
                },
                success: function (result) {
                    if (result.Success) {
                        window.open(result.Message, '_blank');
                        YiciBarkodBas();
                    } else {
                        ScreenMessage("error", "Hata Oluştu", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Yıl bilgisine ulaşılamadı");
    }
};

function EIrsaliyeOlusturYiciGonderFat() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    var CustDesc = $("#iCustomerDesc").val().trim();
    if (Years != null) {
        if (IrsNo != "") {
            $.ajax({
                url: "/FormIrsaliyesi/EIrsaliyeOlusturYiciGonderFat",
                method: "post",
                data: {
                    'CustDesc': CustDesc,
                    'IrsNo': IrsNo
                },
                success: function (result) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    YiciBarkodBas();
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Yıl bilgisine ulaşılamadı");
    }
};

function EIrsaliyeYiciGonderiIptal() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    var Contract = $("#iContract").val().trim();
    if (Years != null) {
        if (IrsNo != "") {
            $.ajax({
                url: "/FormIrsaliyesi/EIrsaliyeYiciGonderiIptal",
                method: "post",
                data: {
                    'IrsNo': IrsNo,
                    'Contract': Contract
                },
                success: function (result) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Yıl bilgisine ulaşılamadı");
    }
};

function EIrsaliyeYiciGonderiIptal() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var Years = $("#iYears").val().trim();
    var Contract = $("#iContract").val().trim();
    if (Years != null) {
        if (IrsNo != "") {
            $.ajax({
                url: "/FormIrsaliyesi/EIrsaliyeYiciGonderiIptalFat",
                method: "post",
                data: {
                    'IrsNo': IrsNo,
                    'Contract': Contract
                },
                success: function (result) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.responseJSON);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "İrsaliye Numarası Seçilmedi");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Yıl bilgisine ulaşılamadı");
    }
};

function YiciBarkodBas() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var CustDesc = $("#iCustomerDesc").val().trim();
    var years = $("#iYears").val().trim();
    if (IrsNo != "" && years != "") {
        $.ajax({
            url: "/FormIrsaliyesi/CreateYiciBarcode",
            method: "post",
            data: {
                'CustDesc': CustDesc,
                'IrsNo': IrsNo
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
    };
};

function YiciBarkodBasFat() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    var CustDesc = $("#iCustomerDesc").val().trim();
    var years = $("#iYears").val().trim();
    if (IrsNo != "" && years != "") {
        $.ajax({
            url: "/FormIrsaliyesi/CreateYiciBarcodeFat",
            method: "post",
            data: {
                'CustDesc': CustDesc,
                'IrsNo': IrsNo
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
    };
};

function NewIrsaliyeSatirlari() {
    var IrsNo = $("#drpIrsNo option:selected").text();
    $.ajax({
        url: "/FormIrsaliyesi/NewIrsaliyeSatirlari",
        method: "post",
        data: {
            'IrsNo': IrsNo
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


function UpdateIrsaliyeSatirlari(ObjId) {
    $.ajax({
        url: "/FormIrsaliyesi/UpdateIrsaliyeSatirlar",
        method: "post",
        data: {
            'Objid': ObjId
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

var dtIrsaliyeSatirlari2;
function LoadIrsaliyeSatirlari2(filter) {
    dtIrsaliyeSatirlari2 = $('#dtIrsaliyeSatirlari2').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/FormIrsaliyesi/GetIrsaliyeSatirlari2",
            data: filter
        },
        columns: [
            { data: 'IrsNo' },
            { data: 'Contract' },
            { data: 'CustomerNo' },
            { data: 'CustomerDesc' },
            { data: 'Addr1' },
            { data: 'Addr2' },
            { data: 'PostaKodu' },
            { data: 'City' },
            { data: 'County' },
            { data: 'VergiDairesi' },
            { data: 'VergiNo' },
            { data: 'IrsaliyeTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Vbtirsno' },
            { data: 'Irskesen' },
            { data: 'KargoFirma' },
            { data: 'Ettn' },
            { data: 'SoforAdSoyad' },
            { data: 'SoforTc' },
            { data: 'Plaka' },
            { data: 'TeslimAlacak' },
            { data: 'PartNo' },
            { data: 'Tanim' },
            { data: 'Seri' },
            { data: 'Adet' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtIrsaliyeSatirlari2.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtIrsaliyeSatirlari2.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtIrsaliyeSatirlari2.button(2).trigger();
    });
};

var frmIrsaliyeSatirlari;
function LoadDrpIrsaliyeSatirlari() {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmIrsaliyeSatirlari") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmIrsaliyeSatirlari = $('#frmIrsaliyeSatirlari').dropzone({
        autoProcessQueue: false,
        paramName: "files",
        timeout: 180000,
        maxFilesize: 100,
        maxThumbnailFilesize: 1,
        maxFiles: 500,
        parallelUploads: 500,
        uploadMultiple: true,
        createImageThumbnails: true,
        acceptedFiles: '.csv',
        useFontAwesome: true,
        dictDefaultMessage: "Dökümanları Buraya Sürükleyip Bırakayabilirsiniz. Max : 500 Adet",
        init: function () {
            var thisDropzone = this;
            $('#btnDocument').on("click", function (e) {                
                e.preventDefault();
                e.stopPropagation();
                if (thisDropzone.getQueuedFiles().length > 0) {
                    thisDropzone.processQueue();
                }
                else {
                    console.dir("here");
                    thisDropzone.uploadFiles([]);
                    $.ajax({
                        type: "POST",
                        url: "/FormIrsaliyesi/UploadIrsaliyeSatirlari",
                        data: new FormData($('#frmIrsaliyeSatirlari')[0]),
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            if (result.Success) {
                                ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                                LoadDrpIrsaliyeSatirlari();
                            }
                            else {
                                ScreenMessage("error", "Hata Oluştu", result.Message);
                                document.getElementById('lblResultDocMessage').innerHTML = result.Message;
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                            document.getElementById('lblResultDocMessage').innerHTML = err.Message;
                        }
                    });
                }
            });
            thisDropzone.on("error", function (files, result) {                
                ScreenMessage("error", "Hata Oluştu", result.Message);
                LoadDrpIrsaliyeSatirlari();
            });
            thisDropzone.on("successmultiple", function (files, result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                    LoadDrpIrsaliyeSatirlari();
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                    LoadDrpIrsaliyeSatirlari();
                }
            });
        }
    });
};

function LoadRightClick() {
    var FormIrsaliyesiMenu = new BootstrapMenu('#divFormIrsaliyesi', {
        actionsGroups: [
            ['EIrsaliyeBasKargosuz'], ['EIrsaliyeLinkAc'], ['EIrsaliyeIptalEt'],
            ['EIrsaliyeOlusturYiciGonder', 'EIrsaliyeYiciGonderiIptal', 'YiciBarkodBas'],
            ['EIrsaliyeOlusturYiciGonderFat', 'EIrsaliyeYiciGonderiIptalFat', 'YiciBarkodBasFat']
        ],
        actions: {
            EIrsaliyeBasKargosuz: {
                name: 'E-İrsaliye Bas (Kargo Entegrasyonsuz)',
                onClick: function () {
                    EIrsaliyeBasKargosuz();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeLinkAc: {
                name: 'E-İrsaliye Linki Aç',
                onClick: function () {
                    EIrsaliyeLinkAc();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeIptalEt: {
                name: 'E-İrsaliye iptal et (Aynı Gün)',
                onClick: function () {
                    EIrsaliyeIptalEt();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            }
            /*E-İrsaliye ve Yurtİçi Kargo Entegrasyon*/
            , EIrsaliyeOlusturYiciGonder: {
                name: 'E-irsaliye oluştur ve kargo entegrasyona gönder',
                onClick: function () {
                    EIrsaliyeOlusturYiciGonder();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeYiciGonderiIptal: {
                name: 'Gönderiyi İptal Et',
                onClick: function () {
                    EIrsaliyeYiciGonderiIptal();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            YiciBarkodBas: {
                name: 'Barkod Bas',
                onClick: function () {
                    YiciBarkodBas();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            }
            /*Yurtİçi Kargo Ent Yükleme (Faturalı Gönderimler)*/
            , EIrsaliyeOlusturYiciGonderFat: {
                name: 'E-irsaliye oluştur ve kargo entegrasyona gönder',
                onClick: function () {
                    EIrsaliyeOlusturYiciGonderFat();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeYiciGonderiIptalFat: {
                name: 'Gönderiyi İptal Et',
                onClick: function () {
                    EIrsaliyeYiciGonderiIptalFat();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            YiciBarkodBasFat: {
                name: 'Barkod Bas',
                onClick: function () {
                    YiciBarkodBasFat();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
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
}

function LoadRightClickYeniFormIrsaliyesi() {
    var FormIrsaliyesiMenu = new BootstrapMenu('#divFormIrsaliyesi', {
        actionsGroups: [
            ['EIrsaliyeBas'], ['EIrsaliyeLinkAc'], ['EIrsaliyeIptalEt']
        ],
        actions: {
            EIrsaliyeBas: {
                name: 'E-İrsaliye Bas',
                onClick: function () {
                    EIrsaliyeBas();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeLinkAc: {
                name: 'E-İrsaliye Linki Aç',
                onClick: function () {
                    EIrsaliyeLinkAc();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
                    if (Objid != null && Objid != 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
            },
            EIrsaliyeIptalEt: {
                name: 'E-İrsaliye iptal et (Aynı Gün)',
                onClick: function () {
                    EIrsaliyeIptalEt();
                },
                isEnabled: function () {
                    var Objid = $("#drpIrsNo").val().trim();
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
}