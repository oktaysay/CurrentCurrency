"use strict";
var id = "CiroRapor";
function LoadCihazBilgileri(id) {
    $('#dtCiroRaporu').dataTable().fnDestroy();
    dtCiroRaporu = $("#dtCiroRaporu").DataTable({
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
            url: "/CihazSorgulama/CiroRaporuPost/" + id,
            data: id
        },
        columns: [
            { data: 'Ay' },
            { data: 'CihazGirisSayisi' },
            { data: 'TeslimatSayisi' },
            { data: 'TahsilatMiktari' }
        ],
    });
}

$('#qr_export_excel').on('click', function (e) {
    e.preventDefault();
    dtCiroRaporu.button(0).trigger();
});

$('#qr_export_pdf').on('click', function (e) {
    e.preventDefault();
    dtCiroRaporu.button(1).trigger();
});

$('#qr_export_print').on('click', function (e) {
    e.preventDefault();
    dtCiroRaporu.button(2).trigger();
});

        });