"use strict";

function LoadSmsLog() {
    var dtSmsLog = $('#dtSmsLog').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order:false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/SmsLog/GetSmsLogList"
        },
        columns: [
            { data: 'Tarih', render: function (data) { return moment(data).format('DD.MM.YYYY HH:mm:ss') } },
            { data: 'Kullanici' },
            { data: 'SmsTipi' },
            { data: 'Sorgulanan' },
            { data: 'Icerik' },
            { data: 'TelefonNo' },
            { data: 'Statu' },
            { data: 'GonderilenSms' },
            { data: 'Sonuc' }
        ]
    });

    $('#sl_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSmsLog.button(0).trigger();
    });

    $('#sl_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSmsLog.button(1).trigger();
    });

    $('#sl_export_print').on('click', function (e) {
        e.preventDefault();
        dtSmsLog.button(2).trigger();
    });
};

jQuery(document).ready(function () {
    LoadSmsLog();
});