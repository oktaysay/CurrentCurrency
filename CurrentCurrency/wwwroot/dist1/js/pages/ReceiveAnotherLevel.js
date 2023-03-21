"use strict";
var dtReceiveAnotherLevel;
var selectedItems = [];
var dataSource = [];


function LoadReceiveAnotherLevel(filter) {
    dtReceiveAnotherLevel = $('#dtReceiveAnotherLevel').DataTable({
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
            url: "/ReceiveAnotherLevel/ReceiveAnotherLevelFilter",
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
            { data: 'Technician' }
        ]
    });

    $('#ral_export_excel').on('click', function (e) {
        e.preventDefault();
        dtReceiveAnotherLevel.button(0).trigger();
    });

    $('#ral_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtReceiveAnotherLevel.button(1).trigger();
    });

    $('#ral_export_print').on('click', function (e) {
        e.preventDefault();
        dtReceiveAnotherLevel.button(2).trigger();
    });

    //$('#dtReceiveAnotherLevel tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtReceiveAnotherLevel').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divReceiveAnotherLevel").contextMenu({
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
    //                else if (selectedMenu.text() == "Büyük Barkod") {
    //                    InitBigBarcode(data);
    //                }

    //            }
    //        });
    //    };
    //});

    var RowData = null;
    $('#dtReceiveAnotherLevel tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtReceiveAnotherLevel').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtReceiveAnotherLevelMenu = new BootstrapMenu('#dtReceiveAnotherLevel tbody', {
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
    $("#ralMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        $.getJSON('/ReceiveAnotherLevel/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtReceiveAnotherLevel.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtReceiveAnotherLevel.row.add(result.Data).draw();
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
                    $("#ralMainChange").attr("disabled", true);
                };
            }
        });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtReceiveAnotherLevel.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#ralMainChange").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {
    $("#dtReceiveAnotherLevel").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#ralMainChange").attr("disabled", true);
    selectedItems = [];
    LoadReceiveAnotherLevel(filter, false);
};

function ReceivAnotherLevelItem() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/ReceiveAnotherLevel/ReceiveForms',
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