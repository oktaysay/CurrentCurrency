"use strict";

var dtTechnician;
var selectedItems = [];
var dataSource = [];

function LoadTechnician() {
    $("#tfMainChange").attr("disabled", true);
    dtTechnician = $('#dtTechnician').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        data: null,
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
            { data: 'LocalState' },
            { data: 'TeknisyenKodu' },
            { data: null, responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var getYear = row['Years'];
                    var getFormNumber = row['FormNo'];
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-primary btn-hover-primary mr-2" title="Teknisyeni Değiştir" onclick="GetTechnician(' + getYear + ',' + getFormNumber + ')"> <i class="fas fa-exchange-alt"></i></button><button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-danger btn-hover-danger remove-item" title="Kaldır" style="display:none;" onclick="RemoveItem(this, \'' + row['Years'] + '\', \'' + row['FormNo'] + '\')"> <i class="fas fa-broom"></i></button>';

                },
            }
        ],
    });

    $('#t_export_excel').on('click', function (e) {
        e.preventDefault();
        dtTechnician.button(0).trigger();
    });

    $('#t_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtTechnician.button(1).trigger();
    });

    $('#t_export_print').on('click', function (e) {
        e.preventDefault();
        dtTechnician.button(2).trigger();
    });
    //$('#dtTechnician tbody').on('click', 'tr', function () {
    //    var data = $('#dtTechnician').DataTable().row(this).data();
    //    document.getElementById("tImei").value = data['ImeiNo'];
    //    document.getElementById("tFormNo").value = data['FormNo'];
    //});
};

function GetTechnician(Years, FormNo) {
    $.ajax({
        url: "/Technician/LoadTechnician",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
        success: function (result) {
            $("#LoadTechnician").html("");
            $("#LoadTechnician").append(result);
            $("#LoadTechnician").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function ChangeTechnician(data) {
    $.ajax({
        url: '/Technician/ChangeTechnician',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadTechnician');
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

function AddItem() {
    $("#tfMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        $.getJSON('/Technician/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtTechnician.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtTechnician.row.add(result.Data).draw();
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
                    $("#tfMainChange").attr("disabled", true);
                }
            }
        });
    }
}

function GetTechnicianData(filter, initTable) {
    $.ajax({
        url: "/Technician/TechnicianFilter",
        method: "post",
        data: filter,
        success: function (result) {
            if (initTable) {
                LoadTechnician();
            }
            dataSource = result.data;
            dtTechnician.rows.add(dataSource).draw();
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtTechnician.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#tfMainChange").attr("disabled", true);
        ResetTable();
    }
}

function ChangeTechnic() {
    if (selectedItems.length === 0) {
        var data = {
            TeknisyenKodu: $("#drpTechnicianCode").val().trim(),
            Years: $('#Years').val().trim(),
            FormNo: $('#FormNo').val().trim()
        };
        ChangeTechnician(data);
      }
    else {
        var data = {
            TeknisyenKodu: $("#drpTechnicianCode").val().trim(),
            Technicians: selectedItems
        };
        $.ajax({
            url: '/Technician/ChangeTechnicians',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    ClearModal('LoadTechnician');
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

function ResetTable() {

    $("#drpTechnicianCode").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#tfMainChange").attr("disabled", true);
    selectedItems = [];
    GetTechnicianData(filter, false);
}

jQuery(document).ready(function () {
    GetTechnicianData(filter, true);
});