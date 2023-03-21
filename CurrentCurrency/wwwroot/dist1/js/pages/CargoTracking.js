"use strict";

function LoadCargoTracking(filter) {
    var dtCargoTracking = $('#dtCargoTracking').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: [],
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/CargoTracking/GetCargoTrackingFilter",
            data: filter
        },
        columns: [
            { data: 'Id' },
            { data: 'Contact' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'KvktKargoGelisTipi' },
            { data: 'IrsNo' },
            { data: 'Sebep' },
            { data: 'KargoFirma' },
            { data: 'KimeGeldi' },
            { data: 'GonderilenKisi' },
            { data: 'ImeiNo' },
            { data: 'CustomerNo' },
            { data: 'AdressId' },
            { data: 'KargoTakipNo' },
            { data: 'GelenParcalar' },
            { data: 'KaydiGiren' },
            
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateCargoTracking(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
        dom: 'l<"toolbar CargoTracking">frtip'
    });

    $("div.CargoTracking").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewCargoTracking()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');


    $('#ct_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCargoTracking.button(0).trigger();
    });

    $('#ct_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCargoTracking.button(1).trigger();
    });

    $('#ct_export_print').on('click', function (e) {
        e.preventDefault();
        dtCargoTracking.button(2).trigger();
    });

    //$('#dtCargoTracking tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtCargoTracking').DataTable().row(this).data();
    //     if (e.button == 2) {
    //        $("#divCargoTracking").contextMenu({
    //            menuSelector: "#context-menu",
    //            menuSelected: function (invokedOn, selectedMenu) {
    //                if (selectedMenu.text() == "İrsaliye Bas") {
    //                    InitIrsaliyeBas(data);
    //                }
    //            }
    //        });
    //    };
    //});
};

function NewCargoTracking() {
    $.ajax({
        url: "/CargoTracking/NewCargoTracking",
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

function InsertCargoTracking(data) {
    $.ajax({
        url: '/CargoTracking/InsertCargoTracking',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadCargoTracking(data.Id, data.ImeiNo, true);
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

function UpdateCargoTracking(Objid) {
    $.ajax({
        url: "/CargoTracking/UpdateCargoTracking",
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

function ModifyCargoTracking(data) {
    $.ajax({
        url: '/CargoTracking/ModifyCargoTracking',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadCargoTracking(data.Id, data.ImeiNo, true);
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


function InitIrsaliyeBas(data) {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CargoTracking/InitIrsaliyeBas',
            method: "post",
            data: data,
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}



jQuery(document).ready(function () {
    var RowData = null;
    LoadCargoTracking(filter);
    $('#dtCargoTracking tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtGeneralFormTracking').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtCargoTrackingMenu = new BootstrapMenu('#dtCargoTracking tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            IrsaliyeBas: {
                name: 'İrsaliye Bas',
                onClick: function (row) {
                    InitIrsaliyeBas(RowData)
                }
            }
        }
    });
});