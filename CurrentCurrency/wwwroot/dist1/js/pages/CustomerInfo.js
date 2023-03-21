"use strict";

function LoadCustomer(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedCustomer").innerText = "";
    ClearAll("divCustomerInfo");
    $.ajax({
        url: "/CustomerInfo/FilterCustomer",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpCustomerId', "Müşteri Kodu");
            if (Object.keys(result).length > 0) {
                $('#drpCustomerId').val($('#drpCustomerId option:eq(1)').val()).trigger('change');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CustomerSelected() {
    var Objid = $("#drpCustomerId").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/CustomerInfo/CustomerSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedCustomer").innerText = 'Customer No : ' + result.CustomerId;
                document.getElementById("cName").value = result.Name;
                document.getElementById("cAssociationNo").value = result.AssociationNo;
                document.getElementById("cPassiveAccount").checked = result.PassiveAccount;
                document.getElementById("cZincirMagza").checked = result.ZincirMagza;
                document.getElementById("cDefaultLanguage").value = result.DefaultLanguage;
                document.getElementById("cCountry").value = result.Country;
                document.getElementById("cCreationDate").value = moment(result.CreationDate).format('DD/MM/YYYY');
                document.getElementById("cCorporateForm").value = result.CorporateForm;
                //document.getElementById("cCorporateFormDesc").value = result.CorporateFormDesc;
                document.getElementById("cIdentifierReference").value = result.IdentifierReference;
                document.getElementById("cIdentifierRefValidation").value = result.IdentifierRefValidation;
                document.getElementById("cLimitControlType").value = result.LimitControlType;

                GetCommMethods(result.CustomerId);
                GetAddressIds(result.CustomerId);
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedCustomer").innerText = "";
                ClearAll('divCustomerInfo');
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedCustomer").innerText = "";
        ClearAll('divCustomerInfo');
    }
};

var dtCommMethods;
function GetCommMethods(CustomerId) {
    dtCommMethods = $('#dtCommMethods').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/CustomerInfo/GetCommMethods",
            data: { 'CustomerId': CustomerId }
        },
        order: [4, 'asc'],
        columns: [
            { data: 'Name' },
            { data: 'Description' },
            { data: 'MethodId' },
            { data: 'Value' },
            { data: 'AddressId' },
            { data: 'MethodDefault', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'AddressDefault', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'ValidFrom', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'ValidTo', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateCommMethod(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
        dom: 'l<"toolbar CommMethodN">frtip'
    });
    $("div.CommMethodN").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewCommMethod(' + CustomerId + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
};
function GetAddressIds(CustomerId) {
    $.ajax({
        url: '/CustomerInfo/GetAddressIds',
        type: "POST",
        data: { 'CustomerId': CustomerId },
        success: function (c) {
            $('#drpAddressId').empty();
            $.each(c, function (index, addressIds) {
                $('#drpAddressId').append($('<option/>', {
                    value: addressIds.Value,
                    text: addressIds.Text
                }));
            });
            $('#drpAddressId').val($('#drpAddressId option:eq(0)').val()).trigger('change');
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseJSON);
        }
    });
};

function AddressSelected() {
    var Objid = $("#drpAddressId").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/CustomerInfo/CustomerAddressSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("aEanLocation").value = result.EanLocation;
                document.getElementById("aTim").checked = result.Tim;
                document.getElementById("aPassiveAccount").checked = result.PassiveAccount;
                document.getElementById("aMusteriAranmasin").checked = result.MusteriAranmasin;
                document.getElementById("aCountry").value = result.Country;
                document.getElementById("aAddress").value = result.Address;
                document.getElementById("aInCity").checked = result.InCity;
                document.getElementById("aValidFrom").value = result.ValidFrom ? moment(result.ValidFrom).format('DD/MM/YYYY') : result.ValidFrom;
                document.getElementById("aValidTo").value = result.ValidFrom ? moment(result.ValidTo).format('DD/MM/YYYY') : result.ValidTo;
                document.getElementById("aPrimaryContact").value = result.PrimaryContact;
                document.getElementById("aSecondaryContact").value = result.SecondaryContact;

                GetAddressType(result.CustomerId, result.AddressId);
                GetAddressCommMethods(result.CustomerId, result.AddressId);
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                ClearAll('divCustomerAddress');
            }
        });
    }
    else {
        ClearAll('divCustomerAddress');
    }
};

var dtAddressType;
function GetAddressType(CustomerId, AddressId) {
    dtAddressType = $('#dtAddressType').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        searching: false,
        lengthChange: false,
        ajax: {
            type: "POST",
            url: "/CustomerInfo/GetAddressTypes",
            data: { 'CustomerId': CustomerId, 'AddressId': AddressId }
        },
        columns: [
            { data: 'AddressTypeCode' },
            { data: 'DefAddress', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } }
        ]
    });
};

var dtAddressCommMethods;
function GetAddressCommMethods(CustomerId, AddressId) {
    dtAddressCommMethods = $('#dtAddressCommMethods').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/CustomerInfo/GetCommMethods",
            data: { 'CustomerId': CustomerId, 'AddressId': AddressId }
        },
        order: [4, 'asc'],
        columns: [
            { data: 'Name' },
            { data: 'Description' },
            { data: 'MethodId' },
            { data: 'Value' },
            { data: 'AddressId' },
            { data: 'MethodDefault', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'AddressDefault', render: function (data) { if (data) { return 'Evet' } else { return 'Hayır' } } },
            { data: 'ValidFrom', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'ValidTo', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateCommMethod(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
        dom: 'l<"toolbar CommMethodA">frtip'
    });
    $("div.CommMethodA").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewCommMethod(\'' + CustomerId + '\',\'' + AddressId + '\')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
};

function NewCustomer() {
    $.ajax({
        url: "/CustomerInfo/NewCustomer",
        method: "post",
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function UpdateCustomer() {
    var Objid = $("#drpCustomerId").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: "/CustomerInfo/UpdateCustomer",
            method: "post",
            data: {
                'Objid': Objid
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Müşteri Seçmelisiniz");
    }
}

function InsertCustomer(data) {
    $.ajax({
        url: '/CustomerInfo/InsertCustomer',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                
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

function ModifyCustomer(data) {
    $.ajax({
        url: '/CustomerInfo/ModifyCustomer',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                CustomerSelected();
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


function NewCommMethod(CustomerId, AddressId) {
    if (CustomerId != '') {
        $.ajax({
            url: "/CustomerInfo/NewCommMethod",
            method: "post",
            data: {
                'CustomerId': CustomerId,
                'AddressId': AddressId
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Müşteri Seçmelisiniz");
    }
}
function UpdateCommMethod(Objid) {
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: "/CustomerInfo/UpdateCommMethod",
            method: "post",
            data: {
                'Objid': Objid
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Müşteri Seçmelisiniz");
    }
}

function InsertCommMethod(data) {
    $.ajax({
        url: '/CustomerInfo/InsertCommMethod',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                CustomerSelected();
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

function ModifyCommMethod(data) {
    $.ajax({
        url: '/CustomerInfo/ModifyCommMethod',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                CustomerSelected();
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

function NewAddress() {
    var CustomerId = $("#drpCustomerId :selected").text();
    if (CustomerId != '') {
        $.ajax({
            url: "/CustomerInfo/NewAddress",
            method: "post",
            data: {
                'CustomerId': CustomerId
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Müşteri Seçmelisiniz");
    }
}
function UpdateAddress() {
    var CustomerId = $("#drpCustomerId :selected").text();
    if (CustomerId != '') {
        var Objid = $("#drpAddressId").val().trim();
        if (Objid != "" && Objid != 0) {
            $.ajax({
                url: "/CustomerInfo/UpdateAddress",
                method: "post",
                data: {
                    'Objid': Objid
                },
                success: function (result) {
                    $("#LoadModal").html("");
                    $("#LoadModal").append(result);
                    $("#LoadModal").modal("show");
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
        else {
            ScreenMessage("error", "Hata Oluştu", "Müşteri Adresi Seçmelisiniz");
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Müşteri Seçmelisiniz");
    }
}

function InsertAddress(data) {
    $.ajax({
        url: '/CustomerInfo/InsertAddress',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                CustomerSelected();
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

function ModifyAddress(data) {
    $.ajax({
        url: '/CustomerInfo/ModifyAddress',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal('LoadModal');
                CustomerSelected();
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