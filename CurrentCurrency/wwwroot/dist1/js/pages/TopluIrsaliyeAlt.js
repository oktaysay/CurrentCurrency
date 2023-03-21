"use strict";

var dataFilter;
var dtTopluIrsaliye;
var selectedItems = [];
var dataSource = [];

function LoadTopluIrsaliyeAlt(filter,addAll) {
    dtTopluIrsaliye = $('#dtTopluIrsaliye').DataTable({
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
            url: "/TopluIrsaliyeAlt/TopluIrsaliyeAltFilter",
            data: filter
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'LocalState' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'CustomerNo' },
            { data: 'Unvan' },
            { data: 'CustomerDated', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'PartNo' },
            { data: 'Urunadi' },
            { data: 'ImeiNo' },
            { data: 'Kayityapan' },
            { data: 'PrevContract' },
            { data: 'Cnsn' },
            { data: 'Geridonussayisi' },
            { data: 'Gelissayisi' },
            { data: 'Addr1' },
            { data: 'Addr2' },
            { data: 'County' },
            { data: 'City' },
            { data: 'TeslimatTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : ''; } },
            { data: 'Kargo' },
            { data: 'AddrNo' }
        ],
        initComplete: function (settings, json) {
            if (addAll) {
                if (json.data.length > 0) SearchAddAll(json.data);
            }
        }
    });

    $('#rac_export_excel').on('click', function (e) {
        e.preventDefault();
        dtTopluIrsaliye.button(0).trigger();
    });

    $('#rac_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtTopluIrsaliye.button(1).trigger();
    });

    $('#rac_export_print').on('click', function (e) {
        e.preventDefault();
        dtTopluIrsaliye.button(2).trigger();
    });

    //$('#dtTopluIrsaliye tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtTopluIrsaliye').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divSendToApple").contextMenu({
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
    //                else if (selectedMenu.text() == "Form Bilgilerini Görüntüle") {
    //                    InitFormBilgileriGoruntuleme(data);
    //                }
    //                else if (selectedMenu.text() == "Kayıt Formu") {
    //                    InitKayıtFormu(data);
    //                }
    //                else if (selectedMenu.text() == "Özel Not Tanımlama") {
    //                    InitOzelNot(data);
    //                }

    //            }
    //        });
    //    };
    //});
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

function SearchAddAll(data) {
    selectedItems = [];
    data.forEach(function (item) {
        selectedItems.push({ FormNo: item.FormNo, Years: item.Years, CustomerNo: item.CustomerNo, AddrNo: item.AddrNo });
    });
    $('#tSecilenler').val(selectedItems.length);
    $('#tImei').val('');
    $('#tFormNo').val('');
    if (selectedItems.length > 0) {
        $("#saMainChange").removeAttr("disabled", "disabled");
    }
    else {
        $("#saMainChange").attr("disabled", true);
    }
}

function AddItem() {
    //$("#saMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();
    if (imeiNo!='' || formNo!='') {
        $.ajax({
            url: '/TopluIrsaliyeAlt/CheckPrevPrinted',
            method: "post",
            data: {
                'imeiNo': imeiNo,
                'formNo': formNo
            },
            success: function (result) {
                if (result.Adet > 0) {
                    Swal.fire({
                        text: result.Message,
                        title: "Dikkat",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonText: "Evet",
                        cancelButtonText: "Hayır",
                        customClass: {
                            confirmButton: 'btn btn-success btn-shadow font-weight-bold min-w-100px',
                            cancelButton: 'btn btn-primary btn-shadow font-weight-bold min-w-100px'
                        },
                        reverseButtons: true
                    }).then(function (emmaConfirm) {
                        if (emmaConfirm.value) {
                            $.getJSON('/TopluIrsaliyeAlt/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
                                if (result.Success && result.Data) {
                                    var exists = selectedItems.find(item => {
                                        return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                                    });

                                    if (!exists) {
                                        if (selectedItems.length === 0) {
                                            dataSource = [];
                                            dtTopluIrsaliye.clear();
                                        }

                                        selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years, CustomerNo: result.Data.CustomerNo, AddrNo: result.Data.AddrNo });

                                        $('#tSecilenler').val(selectedItems.length);

                                        if (imeiNo) {
                                            $('#tOkutulan').val(imeiNo);
                                        }

                                        dataSource.push(result.Data);

                                        dtTopluIrsaliye.row.add(result.Data).draw();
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
                                    };
                                }
                            });
                        }
                        else {
                            $('#tImei').val('');
                            $('#tFormNo').val('');
                            if (selectedItems.length === 0) {
                                $("#saMainChange").attr("disabled", true);
                            };
                            return false;
                        }
                    });
                }
                else {
                    $.getJSON('/TopluIrsaliyeAlt/GetItem', { imeiNo: imeiNo, formNo: formNo }, function (result) {
                        if (result.Success && result.Data) {
                            var exists = selectedItems.find(item => {
                                return item.Years === result.Data.Years && item.FormNo === result.Data.FormNo;
                            });

                            if (!exists) {
                                if (selectedItems.length === 0) {
                                    dataSource = [];
                                    dtTopluIrsaliye.clear();
                                }

                                selectedItems.push({ FormNo: result.Data.FormNo, Years: result.Data.Years, CustomerNo: result.Data.CustomerNo, AddrNo: result.Data.AddrNo });

                                $('#tSecilenler').val(selectedItems.length);

                                if (imeiNo) {
                                    $('#tOkutulan').val(imeiNo);
                                }

                                dataSource.push(result.Data);

                                dtTopluIrsaliye.row.add(result.Data).draw();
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
                            };
                        }
                    });
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });        
    };
    if (imeiNo) {
        $('#tOkutulan').val(imeiNo);
    }
    $('#tImei').val('');
    $('#tFormNo').val('');
    $('#tFormNo').focus();
    if (selectedItems.length > 0) {
        $("#saMainChange").removeAttr("disabled", "disabled");
    };
};

function RemoveItem(input, years, formNo) {
    var row = $(input).parents('tr');
    dtTopluIrsaliye.row(row).remove().draw();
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
    $("#dtTopluIrsaliye").val('').trigger('change');
    $('#tSecilenler').val('');
    $('#tOkutulan').val('');
    $("#saMainChange").attr("disabled", true);
    selectedItems = [];
    LoadTopluIrsaliye(filter, false);    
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
            url: '/TopluIrsaliyeAlt/ReceiveForms',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(data),
            success: function (result) {
                if (result.Success) {
                    window.open('/FormIrsaliyesi/Index?Objid=' + encodeURIComponent(result.ReturnId), '_blank');
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                }
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
};