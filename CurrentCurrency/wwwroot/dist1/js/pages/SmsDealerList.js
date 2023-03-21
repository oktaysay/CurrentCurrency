"use strict";

function LoadSmsDealerList(filter) {
    var dtSmsDealer = $('#dtSmsDealer').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            url: "/SmsDealerList/GetSmsDealerList",
            type: "POST",
            data: filter
            
        },
        columns: [
            { data: 'BayiKodu' },
            { data: 'BayiSubeNo' },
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
                    var columnResult = '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateSmsDealer(\'' + data + '\')"> <i class="far fa-edit"></i></button>';                   
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveSmsDealer(\'/SmsDealerList/RemoveSmsDealer\',\'' + data + '\',\'' + Objversion + '\',\'dtSmsDealer\')"> <i class="far fa-trash-alt"></i></button>';;
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar SmsDealer">frtip'
    });

    if (true) {
        $("div.SmsDealer").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewSmsDealer()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }


    $('#sdl_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSmsDealer.button(0).trigger();
    });

    $('#sdl_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSmsDealer.button(1).trigger();
    });

    $('#sdl_export_print').on('click', function (e) {
        e.preventDefault();
        dtSmsDealer.button(2).trigger();
    });
};



function NewSmsDealer() {
    $.ajax({
        url: "/SmsDealerList/NewSmsDealer",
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

function InsertSmsDealer(data) {
    $.ajax({
        url: '/SmsDealerList/InsertSmsDealer',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadSmsDealerList(true);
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

function UpdateSmsDealer(Objid) {
    $.ajax({
        url: "/SmsDealerList/UpdateSmsDealer",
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

function ModifySmsDealer(data) {
    $.ajax({
        url: '/SmsDealerList/ModifySmsDealer',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadSmsDealerList(true);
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

function RemoveSmsDealer(url, objid, objversion, id) {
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
                        getTable.ajax.reload();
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

jQuery(document).ready(function () {
    LoadSmsDealerList();
});