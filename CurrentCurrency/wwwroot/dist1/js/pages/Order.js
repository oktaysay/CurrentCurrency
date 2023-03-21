"use strict";

var dataFilter;
var dtOrder;
function LoadOrder(filter) {
    dtOrder = $('#dtOrder').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        orderable: false,
        order: [],
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/Order/OrderFilter",
            data: filter
        },
        columns: [
            { data: 'Id' },
            { data: 'KayitAlan' },
            { data: 'KayitTarihi', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'SiparisBaslama', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'SiparisBitis', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'Statu' },
            { data: 'Param1' },
            { data: 'Param2' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateOrder(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
        dom: 'l<"toolbar Order">frtip'
    });

    $("div.Order").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewOrder()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');


    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtOrder.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtOrder.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtOrder.button(2).trigger();
    });



    //$('#dtOrder tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtOrder').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divOrder").contextMenu({
    //            menuSelector: "#context-menu",
    //            menuSelected: function (invokedOn, selectedMenu) {
    //                dataFilter = {
    //                    ObjId: data['Objid']
    //                };
    //                if (selectedMenu.text() == "Sipariş Ver") {
    //                    InitSiparisVer(data);
    //                }
    //            }
    //        });
    //    };
    //});

    var RowData = null;
    $('#dtOrder tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtOrder').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtOrderMenu = new BootstrapMenu('#dtOrder tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            SiparisVer: {
                name: 'Sipariş Ver',
                onClick: function (row) {
                    InitSiparisVer(RowData);
                }
            }
        }
    });
};


var dtOrderLine;
function LoadOrderLine(OrderId) {
    dtOrderLine = $('#dtOrderLine').DataTable({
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
            url: "/Order/LoadOrderLine",
            data: { 'OrderId': OrderId }
        },
        columns: [
            { data: 'Id' },
            { data: 'Site' },
            { data: 'ParcaKodu' },
            { data: 'ListeFiyat' },
            { data: 'Adet' },
            { data: 'SatisFiyat' },
            { data: 'Oran' },
            { data: 'Kullanici' },
            { data: 'Musteri' },
            { data: 'Tarih', render: function (data) { return moment(data).format('DD/MM/YYYY') } },
            { data: 'Param1' },
            { data: 'Param2' },
            { data: 'Param3' },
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
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateOrderLine(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/Order/RemoveOrderLine\',\'' + data + '\',\'' + Objversion + '\',\'dtOrderLine\')"> <i class="far fa-trash-alt"></i></button>';
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar OrderLine">frtip'
    });

    $("div.OrderLine").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary mr-2\" onclick=\"NewOrderLine(' + OrderId + ') \"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>' +
        '<a href=\"#\" class=\"btn  btn-light-primary btn-sm btn-icon mr-2\" title=\"Excele Aktar\" id=\"ol_export_excel\"><i class=\"far fa-file-excel\"></i></a>' +
        '<a href=\"#\" class=\"btn  btn-light-primary btn-sm btn-icon mr-2\" title=\"PDF Aktar\" id=\"ol_export_pdf\"><i class=\"far fa-file-pdf\"></i></a>' +
        '<a href=\"#\" class=\"btn  btn-light-primary btn-sm btn-icon mr-2\" title=\"Yazdı\r" id=\"ol_export_print\"><i class=\"fas fa-print\"></i></a>');

    $('#ol_export_excel').on('click', function (e) {
        e.preventDefault();
        dtOrderLine.button(0).trigger();
    });

    $('#ol_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtOrderLine.button(1).trigger();
    });

    $('#ol_export_print').on('click', function (e) {
        e.preventDefault();
        dtOrderLine.button(2).trigger();
    });
};


function NewOrder() {
    $.ajax({
        url: "/Order/NewOrder",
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

function NewOrderLine(OrderId) {
    $.ajax({
        url: "/Order/NewOrderLine",
        method: "post",
        data: { 'orderNo': OrderId },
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

function InsertOrder(data) {
    $.ajax({
        url: '/Order/InsertOrder',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOrder.ajax.reload();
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

function InsertOrderLine(data) {
    $.ajax({
        url: '/Order/InsertOrderLine',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOrderLine.ajax.reload();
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


function UpdateOrder(Objid) {
    $.ajax({
        url: "/Order/UpdateOrder",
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

function ModifyOrder(data) {
    $.ajax({
        url: '/Order/ModifyOrder',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOrder.ajax.reload();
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

function UpdateOrderLine(Objid) {
    $.ajax({
        url: "/Order/UpdateOrderLine",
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

function ModifyOrderLine(data) {
    $.ajax({
        url: '/Order/ModifyOrderLine',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOrderLine.ajax.reload();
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


function InitSiparisVer(data) {
    var filter = {
        Objid: data['Objid']
    };
    if (filter.ObjId != "") {
        window.open('/Order/GiveOrder?ObjId=' + encodeURIComponent(data['Objid']), "_blank");
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}



//jQuery(document).ready(function () {
//    LoadOrder();
//});


var frmSiparisSatirlari;
function LoadDrpSiparisSatirlari() {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmSiparisSatirlari") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmSiparisSatirlari = $('#frmSiparisSatirlari').dropzone({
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
                    thisDropzone.uploadFiles([]);
                    $.ajax({
                        type: "POST",
                        url: "/Order/UploadSiparisSatirlari",
                        data: new FormData($('#frmSiparisSatirlari')[0]),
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
                LoadDrpSiparisSatirlari();
            });
            thisDropzone.on("successmultiple", function (files, result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                    LoadDrpSiparisSatirlari();
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                    LoadDrpSiparisSatirlari();
                }
            });
        }
    });
};