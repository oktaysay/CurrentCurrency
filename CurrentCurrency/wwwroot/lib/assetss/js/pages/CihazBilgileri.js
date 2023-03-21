"use strict";
var dtCihazBilgileri;
function LoadCihazBilgileri(id) {
    var i = 0;
    $('#dtCihazBilgileri').dataTable().fnDestroy();
    dtCihazBilgileri = $("#dtCihazBilgileri").DataTable({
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
            url: "/CihazBilgileri/GetBakilanMarkaModeller/" + id,
            data: id
        },
        columns: [
            { data: 'FormNo' },
            { data: 'Years' },
            { data: 'ImeiNo' },
            { data: 'Garanti' },
            { data: 'DepartmanKodu' },
            { data: 'LocalState' },
            { data: 'PriceDesc' },
            { data: 'KayitTarihi', render: function (data) { return moment(data).format('DD/MM/YYYY') } },
            { data: 'Musteri' },
            { data: 'Email' },
            { data: 'ContactPhone' },
            { data: 'Ililce' },
            { data: 'Tanim' },
            { data: 'Model' },
            { data: 'TeslimAlan' },
            { data: 'TeslimatAciklama' },
            { data: 'TeslimatTarih', render: function (data) { return moment(data).format('DD/MM/YYYY') } }
        ],
        order: [[0, "desc"]],
        createdRow: function (row, data, rowIndex) {
            // Per-cell function to do whatever needed with cells
            i = i + 1;
            $(row).attr('data-row-id', i);
            var doa = data['Doa'];
            if (doa) {
                $(row).addClass('bg-primary text-white');
            }
            //$.each($('td', row), function (colIndex) {
            //    $(this).attr('data-row-id', i+1);
            //});
        }
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCihazBilgileri.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCihazBilgileri.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtCihazBilgileri.button(2).trigger();
    });
    LoadRightClick();
};

function LoadRightClick() {
    var RowData = null;
    var RowData = null;
    $('#dtCihazBilgileri tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtCihazBilgileri').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
}