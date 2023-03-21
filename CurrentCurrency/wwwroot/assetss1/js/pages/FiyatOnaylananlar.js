"use strict";
var dtFiyatOnaylananlar;
function LoadFiyatOnaylananlar() {
    $('#dtFiyatOnaylananlar').dataTable().fnDestroy();
    dtFiyatOnaylananlar = $('#dtFiyatOnaylananlar').DataTable({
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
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
            url: "/CihazSorgulama/FiyatOnaylananlarPost",
            data: null
        },
        columns: [
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Bolge' },
            { data: 'DateEntered', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'LocalState' },
            { data: 'Sonstatu', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'Fiyat', render: function (data) { return '<span class="pull badge bg-blue">' + data + ' TL</span>' } },
            { data: 'FiyatAciklama', render: function (data) { return '<p><a class="btn btn-primary" data-toggle="collapse" href="#collapseExample-"' + data + '"role="button" aria-expanded="false" aria-controls="collapseExample-"' + data + '" ><i class="fa fa-eye"></i></a> </p> <div class="collapse" id ="collapseExample-"' + data + '"><div class="card card-body">"' + data + '"</div></div>' } },
            { data: 'FormNo', render: function (data) { if (data) { return '<a class="btn btn-block btn-success btn-xs" onclick="fiyatOnay(' + data + ')">Onayla</a>' } } },
            { data: 'FormNo', render: function (data) { if (data) { return '<a class="btn btn-block btn-success btn-xs" onclick="fiyatRed(' + data + ')">Reddet</a>' } } },
        ],
        dom: 'l<"toolbar FiyatOnaylananlar">frtip'
    });
    var RowData = null;

    $('#dtFiyatOnaylananlar tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtFiyatOnaylananlar').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnaylananlar.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnaylananlar.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnaylananlar.button(2).trigger();
    });
};

function fiyatFormatter(value, row, index) {
    return "<span class='pull badge bg-blue'> TL</span>";
}

function fiyatAciklamaFormatter(value, row, index) {
    return "<p><a class='btn btn-primary' data-toggle='collapse' href='#collapseExample-" + row.FormNo + "' role='button' aria-expanded='false' aria-controls='collapseExample-" + row.FormNo + "' ><i class='fa fa-eye'></i></a> </p> <div class='collapse' id ='collapseExample-" + row.FormNo + "'><div class='card card-body'>" + row.FormNo + "'</div></div>";
}

function onayFormatte(value, row, index) {
    return "<a class='btn btn - block btn - success btn - xs' Onclick='return confirm('Fiyat Onay için Emin misiniz?')'  href='~/CihazBilgileri/FiyatOnay/' " + row.FormNo + " '>Onay</a>";
}

function redFormatter(value, row, index) {
    return "<a class='btn btn - block btn - success btn - xs' Onclick='return confirm('Fiyat Red için Emin misiniz?')'  href='~/CihazBilgileri/FiyatRed/' " + row.FormNo + " '>Red</a>";
}