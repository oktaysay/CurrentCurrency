"use strict";

function LoadSchenkerList(filter) {
    var dtSchenker = $('#dtSchenker').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            url: "/Schenker/GetSchenkerList",
            type: "POST",
            data: filter
            
        },
        columns: [            
            { data: 'FormNo' },
            { data: 'SoldTo' },
            { data: 'ShipTo' },
            { data: 'SalesDoc' },
            { data: 'InvoiceNo' },
            { data: 'Delivery' },
            { data: 'Tarih', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } },
            { data: 'Param1' },
            { data: 'Param2' }
        ]
    });

    $('#ap_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSchenker.button(0).trigger();
    });

    $('#ap_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSchenker.button(1).trigger();
    });

    $('#ap_export_print').on('click', function (e) {
        e.preventDefault();
        dtSchenker.button(2).trigger();
    });
};

jQuery(document).ready(function () {
    LoadSchenkerList();
});