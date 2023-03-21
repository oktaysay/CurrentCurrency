"use strict";
var labTechnician;
var btnNewTechnician = document.getElementById("btnNewTechnician");
var btnInsertTechnician = document.getElementById("btnInsertTechnician");
var btnUpdateTechnician = document.getElementById("btnUpdateTechnician");
var btnIptalTechnician = document.getElementById("btnIptalTechnician");


$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const formNo = urlParams.get('TeknisyenKodu');
    if (formNo!=null) {
        var filter = {
            TeknisyenKodu: formNo
        };
        LoadLabTechnician(filter);     
    }
    btnNewTechnician.classList.remove('d-none');
});



function LoadLabTechnician(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    ClearAll("divDeposit");
    $.ajax({
        url: "/LabTechnician/FilterLabTechnician",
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


var dtMarkaList;
function LoadMarkaList(TechnicianNo) {
    dtMarkaList = $('#dtMarkaList').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/LabTechnician/LoadMarkaList",
            data: { 'TechnicianNo': TechnicianNo }
        },
        columns: [
            { data: 'DepartmanKodu' },
            { data: 'TeknisyenKodu' },
            { data: 'CommodityCode' },
            { data: 'Garanti', render: function (data) { if (data) { return 'Garanti Dahil' } else { return 'Garanti Hariç' } } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: 3,
                title: 'Garanti',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<label class="checkbox"><input class="form-control" type="checkbox" ' + (row.Garanti == "TRUE" ? "checked" : "") + ' readonly disabled><span></span></label>';
                },
            },
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    var Objversion = row.Objversion;
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/LabTechnician/RemoveTechnicianMarka\',\'' + data + '\',\'' + Objversion + '\',\'dtServiceSikayet\')"> <i class="far fa-trash-alt"></i></button>';
                    
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar MarkaList">frtip'
    });
    $("div.MarkaList").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewMarkaList(\'' + TechnicianNo + '\') \"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
};
function RemoveDataFromTable(url, objid, objversion, id) {
    Swal.fire({
        title: "Emin misiniz?",
        text: "Dikkat! Bu kaydı silmek istediğinize emin misiniz?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet, sil!",
        cancelButtonText: "Hayır, silme!",
        reverseButtons: true
    }).then(function (result) {
        if (result.value) {
            $.ajax({
                url: url,
                type: "POST",
                dataType: "json",
                data: {
                    'Objid': objid,
                    'Objversion': objversion
                },
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        var getTable = $('#' + id).DataTable();
                        dtMarkaList.ajax.reload();
                    }
                    else {
                        ScreenMessage("error", "İşlem Başarısız", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        } else if (result.dismiss === "cancel") {
            Swal.fire(
                "İptal Edildi",
                "Silme işlemi iptal edilmiştir",
                "error"
            )
        }
    });
};

function TechnicianSelected() {
    ClearAll('divLabTechnician');
    
    var Objid = $("#drpTechnicianNo").val().trim();

    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/LabTechnician/FormSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {

                labTechnician = result;
                document.getElementById("dObjId").value = result.ObjId;
                document.getElementById("dObjVersion").value = result.ObjVersion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedFormNo").innerText = 'Teknisyen Kodu : ' + result.TeknisyenKodu;
                document.getElementById("departmanKodu").value = result.DepartmanKodu;
                document.getElementById("active").value = result.Active;
                document.getElementById("sayac").value = result.Sayac;
                LoadMarkaList(result.TeknisyenKodu);
                btnUpdateTechnician.classList.remove('d-none');
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedFormNo").innerText = "";
                ClearAll("divLabTechnician");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedFormNo").innerText = "";
        ClearAll("divLabTechnician");
    }
};

function NewTechnician() {
    ClearAll('divLabTechnician');
    $('#teknisyenDrpList').attr('hidden', true);
    $('#teknisyenTxtBox').removeAttr('hidden');
    btnInsertTechnician.classList.remove('d-none');
    btnNewTechnician.classList.add('d-none');
    $('#departmanKodu').val('LABORATUVAR');
    $('#active').val('TRUE');
    $('#sayac').val('0');
}

function InsertTechnician() {
    var data = {
        TeknisyenKodu: $('#drpTechnicianNoNew').val().trim(),
        DepartmanKodu: $('#departmanKodu').val().trim(),
        Active: $('#active').val().trim(),
        Sayac: $('#sayac').val().trim()        
    };

    $.ajax({
        url: '/LabTechnician/InsertLabTechnician',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                TechnicianSelected();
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

function UpdateTechnician() {
    var data = {
        ObjId: labTechnician.ObjId,
        ObjVersion: labTechnician.ObjVersion,
        Active: $('#active').val().trim()
    };

    $.ajax({
        url: '/LabTechnician/UpdateLabTechnician',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                TechnicianSelected();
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

function NewMarkaList(TechnicianNo) {
    $.ajax({
        url: "/LabTechnician/NewMarkaList",
        method: "post",
        data: { 'technicianNo': TechnicianNo },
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

function InsertMarkaList(data) {
    $.ajax({
        url: '/LabTechnician/InsertMarkaList',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtMarkaList.ajax.reload();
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
