"use strict";
var dtDetay2;
function LoadDetay2(data) {
    $('#dtDetay2').dataTable().fnDestroy();
    dtDetay2 = $('#dtDetay2').DataTable({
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
            url: "/CihazSorgulama/Detay2Post/" + data,
            data: data
        },
        columns: [
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Garanti' },
            { data: 'DepartmanKodu' },
            { data: 'Ililce' },
            { data: 'KayitTarihi', render: function (data) { return moment(data).format('DD/MM/YYYY') } },
            { data: 'LocalState' },
            { data: 'TeslimatTarih', render: function (data) { return moment(data).format('DD/MM/YYYY') } },
            { data: 'Musteri' },
            { data: 'Model' },
            { data: 'Fiyat', render: function (data) { return '<span class="pull badge bg-blue">' + data + ' TL' + '</span>' } },
            { data: 'PriceDesc' },
            { data: 'Tanim' },
            { data: 'TeslimatAciklama' },
        ],
        dom: 'l<"toolbar Detay2">frtip'
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtDetay2.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtDetay2.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtDetay2.button(2).trigger();
    });
};