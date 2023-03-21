"use strict";

var dataFilter;
var dtReceiveHighLevel;
var selectedItems = [];
var dataSource = [];

function LoadReceiveHighLevel(filter) {
    dtReceiveHighLevel = $('#dtReceiveHighLevel').DataTable({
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
            url: "/ReceiveHighLevel/ReceiveHighLevelFilter",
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
            { data: 'YuksekSeviyeSebep' },
            { data: 'ReceivedPart' },
            { data: 'Note' },
            { data: 'LocalState' }
        ]
    });

    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtReceiveHighLevel.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtReceiveHighLevel.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtReceiveHighLevel.button(2).trigger();
    });

    //$('#dtReceiveHighLevel tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtReceiveHighLevel').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divReceiveHighLevel").contextMenu({
    //            menuSelector: "#context-menu",
    //            menuSelected: function (invokedOn, selectedMenu) {

    //                dataFilter = {
    //                    ObjId: data['Objid'],
    //                    FormNo: data['FormNo'],
    //                    Years: data['Years']
    //                };

    //                if (selectedMenu.text() == "Küçük Barkod") {
    //                    InitSmallBarcode(data);
    //                }
    //                else if (selectedMenu.text() == "Özel Not Tanımlama") {
    //                    InitOzelNot(data);
    //                }
    //                else if (selectedMenu.text() == "Büyük Barkod") {
    //                    InitBigBarcode(data);
    //                }

    //            }
    //        });
    //    };
    //});

    var RowData = null;
    $('#dtReceiveHighLevel tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtReceiveHighLevel').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtReceiveHighLevelMenu = new BootstrapMenu('#dtReceiveHighLevel tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            SmallBarcode: {
                name: 'Küçük Barkod',
                onClick: function (row) {
                    InitSmallBarcode(RowData);
                }
            },
            OzelNot: {
                name: 'Özel Not Tanımlama',
                onClick: function (row) {
                    InitOzelNot(RowData);
                }
            },
            BigBarcode: {
                name: 'Büyük Barkod',
                onClick: function (row) {
                    InitBigBarcode(RowData);
                }
            }
        }
    });
};

function InitSmallBarcode(data) {
    $.ajax({
        url: "/Home/CreateKucukBarcode",
        method: "post",
        data: {
            'Years': data.Years,
            'FormNo': data.FormNo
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

function InitOzelNot(data) {
    $.ajax({
        url: '/Repair/InitOzelNotModal',
        method: "post",
        data: data,
        success: function (result) {
            $("#divOzelNotModal").html(result);
            LoadServiceSpecialNote(data.Years, data.FormNo, false, true, 5, true);
            LoadServiceSpecialNote2(data.Years, data.FormNo, false, false, 5, true);
            $("#modalOzelNot").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function SaveOzelNot(isForKVK) {
    var formNoFilter = {
        Note: $("#onDescription").val().trim(),
        OzelOnay: $("#onOzelOnay").is(":checked") ? "TRUE" : "FALSE",
        FormNo: $("#sFormNo").val().trim(),
        Years: $("#sYears").val().trim(),
        ChangeUser: $("#rChangeUser").val(),
        isForKVK: isForKVK
    };

    $.ajax({
        url: '/Repair/SaveOzelNot',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(formNoFilter),
        success: function (result) {
            if (result.Success) {
                $("#onDescription").val('');
                $("#onOzelOnay").removeAttr('checked');

                dtServiceSpecialNote.ajax.reload();
                dtServiceSpecialNote2.ajax.reload();

                ScreenMessage("success", "İşlem Başarılı", result.Message);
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


function InitBigBarcode(data) {
    $.ajax({
        url: "/Home/CreateBuyukBarcode",
        method: "post",
        data: {
            'Years': data.Years,
            'FormNo': data.FormNo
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
};

function AddItem() {
    $("#rhlMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        $.getJSON('/ReceiveHighLevel/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtReceiveHighLevel.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtReceiveHighLevel.row.add(result.Data).draw();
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
                    $("#rhlMainChange").attr("disabled", true);
                };
            }
        }).fail(function (err) { ScreenMessage("error", "Hata Oluştu", err.Message); });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtReceiveHighLevel.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#rhlMainChange").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {
    $("#dtReceiveHighLevel").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#rhlMainChange").attr("disabled", true);
    selectedItems = [];
    LoadReceiveHighLevel(filter, false);
};

function ReceiveHighLevelItem() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/ReceiveHighLevel/ReceiveForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    selectedItems.forEach(function (arrayItem) {
                        var formData = {
                            Years : arrayItem.Years,
                            FormNo : arrayItem.FormNo
                        };
                        InitBigBarcode(formData);
                    });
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