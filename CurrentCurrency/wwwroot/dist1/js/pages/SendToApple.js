"use strict";

var dataFilter;
var dtSendToApple;
var selectedItems = [];
var dataSource = [];

function LoadSendToApple(filter) {
    dtSendToApple = $('#dtSendToApple').DataTable({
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
            url: "/SendToApple/SendToAppleFilter",
            data: filter
        },
        columns: [
            { data: 'Objid' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'ToContract' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerName' },
            { data: 'City' },
            { data: 'PartCatalogDescription' },
            { data: 'ImeiNo' },
            { data: 'SwapImei' },
            { data: 'WarrantyType' },
            { data: 'ReceivedPart' }
        ],
        columnDefs: [
            {
                targets: [0],
                visible: false
            }
        ]
    });

    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSendToApple.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSendToApple.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtSendToApple.button(2).trigger();
    });

    $('#dtSendToApple tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtSendToApple').DataTable().row(this).data();
        if (e.button == 2) {
            $("#divSendToApple").contextMenu({
                menuSelector: "#context-menu",
                menuSelected: function (invokedOn, selectedMenu) {

                    dataFilter = {
                        ObjId: data['Objid'],
                        FormNo: data['FormNo'],
                        Years: data['Years']
                    };

                    if (selectedMenu.text() == "Irsaliye Oluştur") {
                        InitIrsaliyeOlustur(data);
                    }
                    else if (selectedMenu.text() == "Form Bilgilerini Görüntüle") {
                        InitFormBilgileriGoruntuleme(data);
                    }
                    else if (selectedMenu.text() == "Kayıt Formu") {
                        InitKayıtFormu(data);
                    }
                    else if (selectedMenu.text() == "Özel Not Tanımlama") {
                        InitOzelNot(data);
                    }

                }
            });
        };
    });
};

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

function InitFormBilgileriGoruntuleme(data) {
    window.open('/Reports/ServiceRequest?ObjId=' + data.Objid, "_blank");
}

function InitKayıtFormu(data) {
    if (filter.ObjId != "") {
        var formNo = data.FormNo;
        var years = data.Years;
        if (formNo != "" && years != "") {
            Swal.fire({
                text: "Lütfen çıktı almak istediğiniz kağıt boyutunu seçiniz.",
                title: "Form Boyutu",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "A4",
                //cancelButtonText: "A5",
                customClass: {
                    confirmButton: 'btn btn-success btn-shadow font-weight-bold min-w-100px',
                    cancelButton: 'btn btn-primary btn-shadow font-weight-bold min-w-100px'
                },
                reverseButtons: true
            }).then(function (emmaConfirm) {
                if (emmaConfirm.value) {
                    window.open('/Home/RegistrationFormNew?Years=' + years + '&FormNo=' + formNo, '_blank');
                }
                /*else {
                    window.open('/Home/HRegistrationForm?Years=' + years + '&FormNo=' + formNo + '&PageSize=A5', '_blank');
                }*/
            });

        };
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}

function InitIrsaliyeOlustur(data) {
    $.ajax({
        url: '/SendAnotherLevel/InitIrsaliyeOlustur',
        method: "post",
        data: data,
        success: function (result) {
            //$("#divIrsaliyeModal").html(result);
            //$("#modalIrsaliye").modal("show");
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
    $("#saMainChange").removeAttr("disabled", "disabled");
    $("#saMainChange2").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        $.getJSON('/SendToApple/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
            if (result.Success && result.Data) {
                var exists = selectedItems.find(item => {
                    return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                });

                if (!exists) {
                    if (selectedItems.length === 0) {
                        dataSource = [];
                        dtSendToApple.clear();
                    }

                    selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years });

                    $('#tSecilenler').val(selectedItems.length);

                    if (imeiNo) {
                        $('#tOkutulan').val(imeiNo);
                    }

                    dataSource.push(result.Data);

                    dtSendToApple.row.add(result.Data).draw();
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
                    $("#saMainChange").attr("disabled", true);
                    $("#salMainChange2").attr("disabled", true);
                };
            }
        });
    }
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtSendToApple.row(row).remove().draw();
    selectedItems = selectedItems.filter(item => {
        return item.Years !== years && item.FormNo !== formNo
    });
    if (selectedItems.length > 0) {
        $('#tSecilenler').val(selectedItems.length);
    }
    else {
        $("#saMainChange").attr("disabled", true);
        $("#saMainChange2").attr("disabled", true);
        ResetTable();
    }
};

function ResetTable() {
    $("#dtSendToApple").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#saMainChange").attr("disabled", true);
    selectedItems = [];
    LoadSendToApple(filter, false);    
};

function SendApple() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        $.ajax({
            url: '/SendToApple/SendForms',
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
            url: '/SendToApple/CreateIrsaliye',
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

function CreIrsSendApple() {
    if (selectedItems.length === 0) {
        ScreenMessage("error", "Hata Oluştu", "Hiç form seçmediniz.");
    }
    else {
        var data = {
            SendForms: selectedItems
        };
        var isOk = false;
        isOk = $.ajax({
            url: '/SendToApple/CreateIrsaliye',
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
                url: '/SendToApple/SendForms',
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
                        ScreenMessage("error", result.ReturnId+" Nolu Form Bölgeye Gönderilemedi", result.Message);
                        isOk = false;
                    }
                },
                error: function (err) {
                    ScreenMessage("error", err.ReturnId+" - Hata Oluştu", err.Message);
                    isOk = false;
                }
            });
        }
        if (isOk) {
            ResetTable();
        }
    }
};