"use strict";

var dtSendLab;
var selectedItems = [];
var dataSource = [];
function LoadSendLab(filter) {
    dtSendLab = $('#dtSendLab').DataTable({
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
            url: "/SendLab/SendLabFilter",
            data: filter
        },
        order: [0,5],
        columns: [
            { data: 'Point' },
            { data: 'Years' },
            { data: 'Contract' },
            { data: 'FormNo' },
            { data: 'StokKoduTanimi' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ImeiNo' },
            { data: 'DepartmanKodu' },
            { data: 'ReceptionUser' },
            { data: 'CustomerDated', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'CustomerName' },
            { data: 'WarrantyType' },
            { data: 'Gd', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } }
        ]
    });
}


function AddItem() {
    $("#saMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();
    if (imeiNo || formNo) {
        $.getJSON('/SendLab/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtSendLab.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtSendLab.row.add(result.Data).draw();
                    $('.remove-item').show();
                }
                //}

                $('#tImei').val('');
                $('#tFormNo').val('');
                $('#tImei').focus();
            }
            else {
                ScreenMessage('error', 'Hata Oluştu', result.Message);
                $('#tImei').val('');
                $('#tFormNo').val('');
                if (selectedItems.length === 0) {
                    $("#saMainChange").attr("disabled", true);
                };
            }
        });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtSendLab.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#saMainChange").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {
    $("#dtSendLab").val('').trigger('change');
    $("#CreTechnician").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#saMainChange").attr("disabled", true);
    selectedItems = [];
    LoadSendLab(filter, false);
};

function SendToLab() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems,
            Technician: $('#CreTechnician').val()
        };
        $.ajax({
            url: '/SendLab/SendForms',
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
