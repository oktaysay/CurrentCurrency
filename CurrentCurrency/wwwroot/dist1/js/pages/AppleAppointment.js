"use strict";

function LoadAppointmentList() {
    var dtAppleAppointment = $('#dtAppleAppointment').DataTable({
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
            url: "/AppleAppointment/GetAppointmentList"
        },
        columns: [
            { data: 'RandevuNo' },
            { data: 'KayitTarihi', render: function (data) { return moment(data).format('DD.MM.YYYY') } },
            { data: 'Tarih' },
            { data: 'Saat' },
            { data: 'Bolge' },
            { data: 'BolgeId' },
            { data: 'Imei' },
            { data: 'MusteriAd' },
            { data: 'GsmNo' },
            { data: 'Email' },
            { data: 'Sikayet' },
            { data: 'Statu' },
            { data: 'StatuId' },
            { data: 'Years' },
            { data: 'FormNo' }
        ]
    });

    $('#aat_export_excel').on('click', function (e) {
        e.preventDefault();
        dtAppleAppointment.button(0).trigger();
    });

    $('#aat_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtAppleAppointment.button(1).trigger();
    });

    $('#aat_export_print').on('click', function (e) {
        e.preventDefault();
        dtAppleAppointment.button(2).trigger();
    });
};

jQuery(document).ready(function () {
    LoadAppointmentList();
});