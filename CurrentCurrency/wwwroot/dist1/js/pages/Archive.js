"use strict";

var selectedItems = [];
var dataSource = [];

var dtSendCenter;
function LoadSendCenter() {
    dtSendCenter = $('#dtSendCenter').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/Archive/GetSendCenter"
            /*,data: filter*/
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' }
        ]
    });

    $('#sc_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSendCenter.button(0).trigger();
    });

    $('#sc_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSendCenter.button(1).trigger();
    });

    $('#sc_export_print').on('click', function (e) {
        e.preventDefault();
        dtSendCenter.button(2).trigger();
    });
};
function AddSendCenterItem() {    
    var formNo = $('#tFormNo').val().trim();
    if (formNo != null || formNo!='') {
        $.getJSON('/Archive/GetSendCenterItem', {formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtSendCenter.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (formNo) {
                        $('#tOkutulan').val(formNo);
                    }

                    dataSource.push(result.Data);

                    dtSendCenter.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                $("#scMainChange").removeAttr("disabled", "disabled");
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#scMainChange").attr("disabled", true);
                }
            }
        });
    }
};
function RemoveScItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtSendCenter.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#scMainChange").attr("disabled", true);
        ResetScTable();
    }
};
function ResetScTable() {
    $("#dtSendCenter").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#scMainChange").attr("disabled", true);
    selectedItems = [];
    LoadSendCenter();
};
function SendCenter() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/Archive/SendCenterForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetScTable();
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
};

var dtReceiveCenter;
function LoadReceiveCenter() {
    dtReceiveCenter = $('#dtReceiveCenter').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/Archive/GetReceiveCenter"
            /*,data: filter*/
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' }
        ]
    });

    $('#rc_export_excel').on('click', function (e) {
        e.preventDefault();
        dtReceiveCenter.button(0).trigger();
    });

    $('#rc_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtReceiveCenter.button(1).trigger();
    });

    $('#rc_export_print').on('click', function (e) {
        e.preventDefault();
        dtReceiveCenter.button(2).trigger();
    });
};
function AddReceiveCenterItem() {
    var formNo = $('#tFormNo').val().trim();
    if (formNo != null || formNo != '') {
        $.getJSON('/Archive/GetReceiveCenterItem', { formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtReceiveCenter.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (formNo) {
                        $('#tOkutulan').val(formNo);
                    }

                    dataSource.push(result.Data);

                    dtReceiveCenter.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                $("#rcMainChange").removeAttr("disabled", "disabled");
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#rcMainChange").attr("disabled", true);
                }
            }
        });
    }
};
function RemoveRcItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtReceiveCenter.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#rcMainChange").attr("disabled", true);
        ResetRcTable();
    }
};
function ResetRcTable() {
    $("#dtReceiveCenter").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#rcMainChange").attr("disabled", true);
    selectedItems = [];
    LoadReceiveCenter();
};
function ReceiveCenter() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/Archive/ReceiveCenterForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetRcTable();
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
};

var dtReceiveRegion;
function LoadReceiveRegion() {
    dtReceiveRegion = $('#dtReceiveRegion').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/Archive/GetReceiveRegion"
            /*,data: filter*/
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' }
        ]
    });

    $('#rr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtReceiveRegion.button(0).trigger();
    });

    $('#rr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtReceiveRegion.button(1).trigger();
    });

    $('#rr_export_print').on('click', function (e) {
        e.preventDefault();
        dtReceiveRegion.button(2).trigger();
    });
};
function AddReceiveRegionItem() {
    var formNo = $('#tFormNo').val().trim();
    if (formNo != null || formNo != '') {
        $.getJSON('/Archive/GetReceiveRegionItem', { formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtReceiveRegion.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (formNo) {
                        $('#tOkutulan').val(formNo);
                    }

                    dataSource.push(result.Data);

                    dtReceiveRegion.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                $("#rrMainChange").removeAttr("disabled", "disabled");
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#rrMainChange").attr("disabled", true);
                }
            }
        });
    }
};
function RemoveRrItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtReceiveRegion.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#rrMainChange").attr("disabled", true);
        ResetRrTable();
    }
};
function ResetRrTable() {
    $("#dtReceiveRegion").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#rrMainChange").attr("disabled", true);
    selectedItems = [];
    LoadReceiveRegion();
};
function ReceiveRegion() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/Archive/ReceiveRegionForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetRrTable();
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
};

var dtSendRegion;
function LoadSendRegion() {
    dtSendRegion = $('#dtSendRegion').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/Archive/GetSendRegion"
            /*,data: filter*/
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' }
        ]
    });

    $('#sr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSendRegion.button(0).trigger();
    });

    $('#sr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSendRegion.button(1).trigger();
    });

    $('#sr_export_print').on('click', function (e) {
        e.preventDefault();
        dtSendRegion.button(2).trigger();
    });
};
function AddSendRegionItem() {
    var formNo = $('#tFormNo').val().trim();
    if (formNo != null || formNo != '') {
        $.getJSON('/Archive/GetSendRegionItem', { formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtSendRegion.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (formNo) {
                        $('#tOkutulan').val(formNo);
                    }

                    dataSource.push(result.Data);

                    dtSendRegion.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                $("#srMainChange").removeAttr("disabled", "disabled");
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#srMainChange").attr("disabled", true);
                }
            }
        });
    }
};
function RemoveSrItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtSendRegion.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#srMainChange").attr("disabled", true);
        ResetSrTable();
    }
};
function ResetSrTable() {
    $("#dtSendRegion").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#rrMainChange").attr("disabled", true);
    selectedItems = [];
    LoadSendRegion();
};
function SendRegion() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/Archive/SendRegionForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetSrTable();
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
};