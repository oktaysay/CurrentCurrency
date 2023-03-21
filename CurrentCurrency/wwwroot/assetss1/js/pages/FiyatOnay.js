"use strict";
var dtFiyatOnay;
function LoadFiyatOnay(id) {
    $('#dtFiyatOnay').dataTable().fnDestroy();
    dtFiyatOnay = $('#dtFiyatOnay').DataTable({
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
            url: "/CihazBilgileri/FiyatOnay/" + id,
            data: id
        },
        columns: [
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Bolge' },
            { data: 'DateEntered', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'LocalState' },
            { data: 'Model' },
            { data: 'Marka' },
            { data: 'Fiyat' },
            { data: 'FiyatAciklama' },
            { data: 'Sonstatu', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'Onay' },
            { data: 'Red' }
        ],
        dom: 'l<"toolbar FiyatOnay">frtip'
    });
    var RowData = null;

    $('#dtFiyatOnay tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtFiyatOnay').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnay.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnay.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFiyatOnay.button(2).trigger();
    });
};