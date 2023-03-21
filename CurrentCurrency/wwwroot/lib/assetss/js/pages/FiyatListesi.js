"use strict";
var dtFiyatListesi;
function LoadFiyatListesi(filter) {
    $('#dtFiyatListesi').dataTable().fnDestroy();
    dtFiyatListesi = $('#dtFiyatListesi').DataTable({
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
            url: "/FiyatListesi/GetParcaListesi",
            data: null
        },
        columns: [
            { data: 'DONEM', render: function (data) { return moment(data).format('DD/MM/YYYY') } },
            { data: 'MARKA' },
            { data: 'FIYAT' },
            { data: 'PARCA_KODU' }
        ],
    });
    var RowData = null;

    $('#dtFiyatListesi tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtFiyatListesi').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFiyatListesi.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFiyatListesi.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFiyatListesi.button(2).trigger();
    });
};