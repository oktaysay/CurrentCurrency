"use strict";

var dtPartImei;
function LoadPartImei(filter) {
     dtPartImei = $('#dtPartImei').DataTable({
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
            url: "/PartImei/PartImeiFilter",
            data: filter
        },
        columns: [
            { data: 'PartNo' },
            { data: 'ProductDesc' },
            { data: 'Commodity' },
            { data: 'ProductCode' },
            { data: 'ImeiNo' },        
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                PartImeiable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    var Objversion = row.Objversion;
                      columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/PartImei/RemovePartImei\',\'' + data + '\',\'' + Objversion + '\',\'dtPartImei\')"> <i class="far fa-trash-alt"></i></button>';
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar PartImei">frtip'
    });

    $("div.PartImei").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewPartImei()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    

    $('#p_export_excel').on('click', function (e) {
        e.preventDefault();
        dtPartImei.button(0).trigger();
    });

    $('#p_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtPartImei.button(1).trigger();
    });

    $('#p_export_print').on('click', function (e) {
        e.preventDefault();
        dtPartImei.button(2).trigger();
    });

};

var dtPartImei2;
function LoadPartImei2(filter) {
    dtPartImei2 = $('#dtPartImei2').DataTable({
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
            url: "/PartImei/PartImeiFilter2",
            data: filter
        },
        columns: [
            { data: 'PartNo' },
            { data: 'ProductDesc' },
            { data: 'Commodity' },
            { data: 'ProductCode' },
            { data: 'ImeiNo' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                PartImeiable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    var Objversion = row.Objversion;
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/PartImei/RemovePartImei2\',\'' + data + '\',\'' + Objversion + '\',\'dtPartImei2\')"> <i class="far fa-trash-alt"></i></button>';
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar PartImei2">frtip'
    });

    $("div.PartImei2").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewPartImei2()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');


    $('#p2_export_excel').on('click', function (e) {
        e.preventDefault();
        dtPartImei2.button(0).trigger();
    });

    $('#p2_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtPartImei2.button(1).trigger();
    });

    $('#p2_export_print').on('click', function (e) {
        e.preventDefault();
        dtPartImei2.button(2).trigger();
    });

};


function NewPartImei() {
    $.ajax({
        url: "/PartImei/NewPartImei",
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

function InsertPartImei(data) {
    $.ajax({
        url: '/PartImei/InsertPartImei',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtPartImei.ajax.reload();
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


function NewPartImei2() {
    $.ajax({
        url: "/PartImei/NewPartImei2",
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

function InsertPartImei2(data) {
    $.ajax({
        url: '/PartImei/InsertPartImei2',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtPartImei2.ajax.reload();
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

