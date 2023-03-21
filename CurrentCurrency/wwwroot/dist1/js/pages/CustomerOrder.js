"use strict";

var dtCustomerOrder;
function LoadCustomerOrder(filter) {
    $('#dtCustomerOrder').dataTable().fnDestroy();
    dtCustomerOrder = $('#dtCustomerOrder').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            url: "/CustomerOrder/GetCustomerOrderList",
            method: "post",
            dataType: "json",
            data: filter
        },
        columns: [
            {
                data: 'OrderNo' ,render: function (data, type, row) {
                    if (type === 'display') {
                        if (data != '') {
                            return '<a href="/CustomerOrder/New?OrderNo=' + encodeURIComponent(data) + '">' + data + '</a>';
                        } else {
                            return '';
                        }
                    }
                    return data;
                }
            },
            { data: 'Contract' },
            { data: 'CustomerNo' },
            { data: 'EndUser' },
            { data: 'Addr1' },
            { data: 'Addr2' },
            { data: 'City' },
            { data: 'County' },
            { data: 'Phone' },
            { data: 'EndUserAddr1' },
            { data: 'EndUserAddr2' },
            { data: 'EndUserCity' },
            { data: 'EndUserCounty' },
            { data: 'EndUserPhone' },
            { data: 'AssociationNo' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'KvktPaymentTypes' },
            { data: 'OrderPrice' },
            { data: 'CorporateForm' },
            { data: 'LabelNote' },
            { data: 'SalesmanCode' },            
            { data: 'NoteText' },            
            { data: 'OrderNo', responsivePriority: -1 }
        ]
        ,
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center min-w70",
                render: function (data, type, row) {
                    var columnResult = '';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Fatura Göster" onclick="ShowInvoice(\'' + data + '\')"> <i class="far fa-file-pdf text-black"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="İptal Et" onclick="CancelOrder(\'' + data + '\')"> <i class="far fa-window-close text-black"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="İade Et" onclick="ReturnOrder(\'' + data + '\')"> <i class="far fa-window-close text-black"></i></button>';
                    return columnResult;
                },
            }
        ],order: [[0, "desc"]]
    });

    $('#co_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCustomerOrder.button(0).trigger();
    });

    $('#co_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCustomerOrder.button(1).trigger();
    });

    $('#co_export_print').on('click', function (e) {
        e.preventDefault();
        dtCustomerOrder.button(2).trigger();
    });
};


function CancelOrder(data) {
    $.ajax({
        url: '/Retail/CancelOrder',
        type: "POST",
        data: { 'orderNo': data },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtCustomerOrder.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function ShowInvoice(data) {
    $.ajax({
        url: '/Retail/ShowInvoice',
        type: "POST",
        data: { 'orderNo': data },
        success: function (result) {
            if (result.Success) {
                window.open(result.Message, '_blank');
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function ReturnOrder(data) {
    $.ajax({
        url: "/CustomerOrder/ReturnOrder",
        method: "post",
        data: {
            'OrderNo': orderNo
        },
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
}