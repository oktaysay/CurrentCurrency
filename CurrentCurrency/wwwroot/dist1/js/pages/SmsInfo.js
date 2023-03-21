"use strict";

function LoadSuccessfull(filter) {
    var dtBasarili = $('#dtBasarili').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/SmsInfo/GetSuccessfullMessages",
            data: filter
        },
        columns: [
            { data: 'ApplicationMessageId' },
            { data: 'FormNo' },
            { data: 'AddressData' },
            { data: 'Message' },
            { data: 'CreatedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'ErrorText' }
        ]
    });

    //$('#si_export_excel').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarili.button(0).trigger();
    //});

    //$('#si_export_pdf').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarili.button(1).trigger();
    //});

    //$('#si_export_print').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarili.button(2).trigger();
    //});
};

function LoadUnsuccessfull(filter) {
    var dtBasarisiz = $('#dtBasarisiz').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            type: "POST",
            url: "/SmsInfo/GetUnsuccessfullMessages",
            data: filter
        },
        columns: [
            { data: 'ApplicationMessageId' },
            { data: 'FormNo' },
            { data: 'AddressData' },
            { data: 'Message' },
            { data: 'CreatedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'ErrorText' }
        ]
    });

    //$('#si_export_excel').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarisiz.button(0).trigger();
    //});

    //$('#si_export_pdf').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarisiz.button(1).trigger();
    //});

    //$('#si_export_print').on('click', function (e) {
    //    e.preventDefault();
    //    dtBasarisiz.button(2).trigger();
    //});
};

function LoadSmsInfo() {
    LoadSuccessfull();
    LoadUnsuccessfull();
};

jQuery(document).ready(function () {
    LoadSuccessfull();
    LoadUnsuccessfull();
});