"use strict";

var dataFilter;
var dtSendToHighLevel;
var selectedItems = [];
var dataSource = [];

function LoadSendToHighLevel(filter) {
    dtSendToHighLevel= $('#dtSendToHighLevel').DataTable({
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
            url: "/SendToHighLevel/SendToHighLevelFilter",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'ToContract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'WarrantyType' },
            { data: 'CommodityCode' }
        ]
    });

    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSendToHighLevel.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSendToHighLevel.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtSendToHighLevel.button(2).trigger();
    });

    //$('#dtSendToHighLevel tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtSendToHighLevel').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divSendToHighLevel").contextMenu({
    //            menuSelector: "#context-menu",
    //            menuSelected: function (invokedOn, selectedMenu) {

    //                dataFilter = {
    //                    ObjId: data['Objid'],
    //                    FormNo: data['FormNo'],
    //                    Years: data['Years']
    //                };

    //                if (selectedMenu.text() == "Irsaliye Oluştur") {
    //                    InitIrsaliyeOlustur(data);
    //                }

    //            }
    //        });
    //    };
    //});

    var RowData = null;
    $('#divSendToHighLevel tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtUcretIadesi').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var divSendToHighLevelMenu = new BootstrapMenu('#divSendToHighLevel tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            IrsaliyeOlustur: {
                name: 'Irsaliye Oluştur',
                onClick: function (row) {
                    InitIrsaliyeOlustur(RowData);
                }
            }
        }
    });
};


function InitIrsaliyeOlustur(data) {
    $.ajax({
        url: '/SendToHighLevel/InitIrsaliyeOlustur',
        method: "post",
        data: data,
        success: function (result) {
            if (result.Success) {
                window.open('/FormIrsaliyesi/Index?Objid=' + encodeURIComponent(result.ReturnId), '_blank');
            }
            else {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });

}


function AddItem() {
    $("#shlMainChange").removeAttr("disabled", "disabled");
    $("#shlMainChange2").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        $.getJSON('/SendToHighLevel/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtSendToHighLevel.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtSendToHighLevel.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                //}

                $('#tImei').val('');
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tImei').val('');
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#shlMainChange").attr("disabled", true);
                    $("#shlMainChange2").attr("disabled", true);
                }
            }
        });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtSendToHighLevel.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#shlMainChange").attr("disabled", true);
        $("#shlMainChange2").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {

    $("#dtSendToHighLevel").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#shlMainChange").attr("disabled", true);
    $("#shlMainChange2").attr("disabled", true);
    selectedItems = [];
    LoadSendToHighLevel(filter, false);
};

function SendHighLevel() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/SendToHighLevel/SendForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetTable();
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

function CreateTopluIrsaliye() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/SendToHighLevel/CreateIrsaliye',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ResetTable();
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

function CreIrsSendHighLevel() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        var isOk = false;
        isOk = $.ajax({
            url: '/SendToHighLevel/CreateIrsaliye',
            async: false,
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İrsaliye Oluşturuldu, Bölgeye Gönderiliyor", result.Message);
                    window.open('/FormIrsaliyesi?IrsNo=' + encodeURIComponent(result.ReturnId), "_blank");
                    isOk = true;
                }
                else {
                    ScreenMessage("error", "İrsaliye Oluşturulamadı", result.Message);
                    isOk = false;
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                isOk = false;
            }
        });
        if (isOk) {
            isOk = $.ajax({
                url: '/SendToHighLevel/SendForms',
                async: false,
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(data),
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "Bölgeye Gönderildi", result.Message);
                        isOk = true;
                    }
                    else {
                        ScreenMessage("error", "Bölgeye Gönderilemedi", result.Message);
                        isOk = false;
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                    isOk = false;
                }
            });
        }
        if (isOk) {
            ResetTable();
        }
    }
};