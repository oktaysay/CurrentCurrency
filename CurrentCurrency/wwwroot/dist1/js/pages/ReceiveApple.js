"use strict";

var dtReceiveApple;
var selectedItems = [];
var dataSource = [];

function LoadReceiveApple(filter) {
    dtReceiveApple = $('#dtReceiveApple').DataTable({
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
            url: "/ReceiveApple/ReceiveAppleFilter",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'CafeId' },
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

    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtReceiveApple.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtReceiveApple.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtReceiveApple.button(2).trigger();
    });

    //$('#dtReceiveApple tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtReceiveApple').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divReceiveApple").contextMenu({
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
    $('#dtReceiveApple tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtReceiveApple').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtReceiveAppleMenu = new BootstrapMenu('#dtReceiveApple tbody', {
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
    $("#raMainChange").removeAttr("disabled", "disabled");
    var cafeId = $('#tCafeId').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (cafeId || formNo) {
        $.getJSON('/ReceiveApple/GetItem', { cafeId: cafeId, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtReceiveApple.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (cafeId) {
                        $('#tOkutulan').val(cafeId);
                    }

                    dataSource.push(result.Data);

                    dtReceiveApple.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                //}

                $('#tCafeId').val('');
                $('#tFormNo').val('');
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tCafeId').val('');
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#raMainChange").attr("disabled", true);
                };
            }
        });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtReceiveApple.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#raMainChange").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {
    $("#dtReceiveApple").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#raMainChange").attr("disabled", true);
    selectedItems = [];
    LoadReceiveApple(filter, false);
};

function ReceiveAppleItem() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/ReceiveApple/ReceiveForms',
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