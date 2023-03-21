"use strict";

function LoadFilterId(divId) {
    $.ajax({
        url: '/Filter/LoadFilterHeads?divId=' + divId,
        type: "POST",
        success: function (result) {
            $('#drpFilterId').select2();
            $('#drpFilterId').empty();
            $('#drpFilterId').append($('<option/>', {
                value: "",
                text: "Seçiniz"
            }));
            for (var i = 0; i < result.length; i++) {
                $('#drpFilterId').append($('<option/>', {
                    value: result[i]["Id"],
                    text: result[i]["Description"]
                }));
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function FilterIdSelected() {
    var headId = $('#drpFilterId').val().trim();
    $.ajax({
        url: '/Filter/LoadFilterDetail?headId=' + headId,
        type: "POST",
        success: function (result) {
            for (var i = 0; i < result.length; i++) {
                $('#' + result[i]["InputId"]).val(result[i]["InputValue"]);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function showSave() {
    $('#filterSelect').addClass('d-none');
    $('#filterSave').removeClass('d-none');
    $('#txtFilterDesc').focus();
}
function cancelSaveFilter() {
    $('#filterSelect').removeClass('d-none');
    $('#filterSave').addClass('d-none');
    $('#txtFilterDesc').val('');
}
function SaveFilter(divId) {
    var desc = $('#txtFilterDesc').val().trim();
    if (desc) {
        let filterDetail = [];
        var filterHead = {
            DivId: divId,
            Description: desc
        }
        const forms = document.querySelectorAll('form');
        const form = forms[0];
        var inputs = form.querySelectorAll('input, textarea');
        for (var i = 0; i < inputs.length; i++) {
            filterDetail.push({ InputId: inputs[i].id, InputValue: inputs[i].value, DataType: inputs[i].name })
        }
        var baseFilter = {
            filterHead: filterHead,
            filterDetail: filterDetail
        };
        $.ajax({
            url: '/Filter/SaveFilter',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(baseFilter),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    LoadFilterId(divId);
                    cancelSaveFilter();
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
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Filtre Açıklaması Boş Geçilemez');
    }
}
function UpdateFilter(divId) {
    var filterId = $('#drpFilterId').val().trim();
    var desc = $('#drpFilterId :selected').text();
    if (filterId) {
        let filterDetail = [];
        var filterHead = {
            Id: filterId,
            DivId: divId,
            Description: desc
        }
        const forms = document.querySelectorAll('form');
        const form = forms[0];
        var inputs = form.querySelectorAll('input, textarea');
        for (var i = 0; i < inputs.length; i++) {
            console.dir(inputs[i].id + ' - ' + inputs[i].name + ' - ' + inputs[i].value);
            filterDetail.push({ Id: filterId, InputId: inputs[i].id, InputValue: inputs[i].value, DataType: inputs[i].name })
        }
        var baseFilter = {
            filterHead: filterHead,
            filterDetail: filterDetail
        };
        $.ajax({
            url: '/Filter/ModifyFilter',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(baseFilter),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    LoadFilterId(divId);
                    cancelSaveFilter();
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
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Filtre Açıklaması Boş Geçilemez');
    }
}
function DeleteFilter(divId) {
    var filterId = $('#drpFilterId').val().trim();
    var desc = $('#drpFilterId :selected').text();
    if (filterId) {
        var filterHead = {
            Id: filterId,
            DivId: divId,
            Description: desc
        }
        $.ajax({
            url: '/Filter/DeleteFilter',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(filterHead),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    LoadFilterId(divId);
                    cancelSaveFilter();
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
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Filtre Açıklaması Boş Geçilemez');
    }
}

function addFilter(tableName, columnName, inputId, modulDiv) {
    var items = $("#" + inputId).val().trim();
    if (items) {
        if (items.slice(-1) != ';') items += ';';
    }
    $('#' + tableName + ' tbody tr.selected').each(function () {
        var pos = $('#' + tableName).DataTable().row(this).index();
        var row = $('#' + tableName).DataTable().row(pos).data();
        if (items.indexOf(row[columnName]) < 0) items += row[columnName] + ';';
    });
    $("#" + inputId).val(items);
    $("#" + inputId).trigger("set");
    ClearModal(modulDiv);
}

function CallSearchCustomer(inputId, isMulti) {
    var customerId = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallSearchCustomer",
        type: "POST",
        data: { 'CustomerId': customerId, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallSearchEndUser(inputId, isMulti) {
    var endUser = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallSearchEndUser",
        type: "POST",
        data: { 'SendUser': endUser, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallSearchAltBayi(inputId, isMulti) {
    var altBayi = $('#' + inputId).val().trim();
    $.ajax({
        url: "/General/CallSearchAltBayi",
        type: "POST",
        data: { 'AltBayi': altBayi, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallContract(inputId, isMulti) {
    var contract = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallContract",
        type: "POST",
        data: { 'Contract': contract, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallDepartment(inputId, isMulti) {
    var departmanKodu = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallDepartment",
        type: "POST",
        data: { 'DepartmanKodu': departmanKodu, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallCommodityCode(inputId, isMulti) {
    var commodityCode = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallCommdityCode",
        type: "POST",
        data: { 'CommodityCode': commodityCode, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallTechnician(inputId, departmanInputId, isMulti) {
    var technicianCode = $('#' + inputId).val().trim();
    var departmanKodu = $('#' + departmanInputId).val().trim();
    $.ajax({
        url: "/Filter/CallTechnician",
        type: "POST",
        data: { 'TechnicianCode': technicianCode, 'DepartmanKodu': departmanKodu, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallState(inputId, isMulti) {
    $.ajax({
        url: "/Filter/CallState",
        type: "POST",
        data: { 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function CallLocalState(inputId, departmaninputId, isMulti) {
    var localState = $('#' + inputId).val().trim();
    var departmanKodu = $('#' + departmaninputId).val().trim();
    $.ajax({
        url: "/Filter/CallLocalState",
        type: "POST",
        data: { 'LocalState': localState, 'DepartmanKodu': departmanKodu, 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CallPaymentTypes(inputId, isMulti) {
    $.ajax({
        url: "/Filter/CallPaymentTypes",
        type: "POST",
        data: { 'inputId': inputId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CallInventoryPartFilter(inputId, contractId, isMulti) {
    var partNo = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallInventoryPart",
        type: "POST",
        data: { 'PartNo': partNo, 'inputId': inputId, 'contractId': contractId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CallSalesPartFilter(inputId, contractId, isMulti) {
    var partNo = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallSalesPart",
        type: "POST",
        data: { 'PartNo': partNo, 'inputId': inputId, 'contractId': contractId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CallSalesPriceList(inputId, contractId, isMulti) {
    var priceList = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallSalesPriceList",
        type: "POST",
        data: { 'PriceList': priceList, 'inputId': inputId, 'contractId': contractId, 'isMulti': isMulti },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function CallCashAccount(inputId, contractId, bank, paymentType) {
    var priceList = $('#' + inputId).val().trim();
    $.ajax({
        url: "/Filter/CallCashAccount",
        type: "POST",
        data: { 'contract': contractId, 'bank': bank, 'paymentType': paymentType, 'inputId': inputId },
        success: function (result) {
            $("#FilterModal").html("");
            $("#FilterModal").append(result);
            $("#FilterModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

var dtCustomerInfo;
function SearchFilterCustomer(filter, inputId, isMulti) {
    $('#dtCustomerInfo').dataTable().fnDestroy();
    dtCustomerInfo = $('#dtCustomerInfo').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/General/SearchCustomerInfo",
            data: filter
        },
        columns: [
            { data: 'CUSTOMER_ID' },
            { data: 'NAME' },
            { data: 'ASSOCIATION_NO' },
            { data: 'CORPORATE_FORM' },
            { data: 'CHECK_LIMIT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'LIMIT_CONTROL_TYPE' },
            { data: 'PASSIVE_ACCOUNT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TIM', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ZINCIR_MAGZA', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'UCRET_GORUNMESIN', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'IDENTIFIER_REFERENCE' },
            { data: 'IDENTIFIER_REF_VALIDATION' }/*,
            { data: 'ADDRESS1' },
            { data: 'ADDRESS2' }*/
        ]
    });
    $('#dtCustomerInfo tbody').on('dblclick', 'tr', function () {
        var data = $('#dtCustomerInfo').DataTable().row(this).data();
        $("#" + inputId).val(data['CUSTOMER_ID']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtEndUser;
function SearchEndUser(filter, InputId, isMulti) {
    $('#dtEndUser').dataTable().fnDestroy();
    dtEndUser = $('#dtEndUser').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/General/SearchEndUserInfo",
            data: filter
        },
        columns: [
            { data: 'EndUserCode' },
            { data: 'EndUser' },
            { data: 'EndUserCity' },
            { data: 'EndUserCounty' },
            { data: 'EndUserAddr1' },
            { data: 'EndUserAddr2' },
            { data: 'EndUserPhone' },
            { data: 'EndUserPhone2' },
            { data: 'ContactPhone' }
        ]
    });
    $('#dtEndUser tbody').on('dblclick', 'tr', function () {
        var data = $('#dtEndUser').DataTable().row(this).data();
        $("#" + InputId).val(data['EndUserCode']);
        $("#" + InputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtAltBayi;
function SearchAltBayi(filter, inputId, isMulti) {
    $('#dtAltBayi').dataTable().fnDestroy();
    dtAltBayi = $('#dtAltBayi').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/General/SearchCustomerInfo",
            data: filter
        },
        columns: [
            { data: 'CUSTOMER_ID' },
            { data: 'NAME' },
            { data: 'ASSOCIATION_NO' },
            { data: 'CORPORATE_FORM' },
            { data: 'CHECK_LIMIT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'LIMIT_CONTROL_TYPE' },
            { data: 'PASSIVE_ACCOUNT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TIM', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ZINCIR_MAGZA', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'UCRET_GORUNMESIN', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'IDENTIFIER_REFERENCE' },
            { data: 'IDENTIFIER_REF_VALIDATION' }
        ]
    });
    $('#dtAltBayi tbody').on('dblclick', 'tr', function () {
        var data = $('#dtAltBayi').DataTable().row(this).data();
        $("#" + inputId).val(data['CUSTOMER_ID']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtContract;
function SearchContract(filter, inputId, isMulti) {
    $('#dtContract').dataTable().fnDestroy();
    dtContract = $('#dtContract').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchContract",
            data: filter
        },
        columns: [
            { data: 'Contract' },
            { data: 'Description' }
        ]
    });
    $('#dtContract tbody').on('dblclick', 'tr', function () {
        var data = $('#dtContract').DataTable().row(this).data();
        $("#" + inputId).val(data['Contract']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtDepartman;
function SearchDepartman(filter, inputId, isMulti) {
    $('#dtDepartman').dataTable().fnDestroy();
    dtDepartman = $('#dtDepartman').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchDepartman",
            data: filter
        },
        columns: [
            { data: 'DepartmanKodu' }
        ]
    });
    $('#dtDepartman tbody').on('dblclick', 'tr', function () {
        var data = $('#dtDepartman').DataTable().row(this).data();
        $("#" + inputId).val(data['DepartmanKodu']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtCommodityCode;
function SearchCommodityGroup(filter, inputId, isMulti) {
    $('#dtCommodityCode').dataTable().fnDestroy();
    dtCommodityCode = $('#dtCommodityCode').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchCommodityGroup",
            data: filter
        },
        columns: [
            { data: 'CommodityCode' },
            { data: 'Description' },
            { data: 'PartProductFamily' }
        ]
    });
    $('#dtCommodityCode tbody').on('dblclick', 'tr', function () {
        var data = $('#dtCommodityCode').DataTable().row(this).data();
        $("#" + inputId).val(data['CommodityCode']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtTechinician;
function SearchTechinician(filter, inputId, isMulti) {
    $('#dtTechinician').dataTable().fnDestroy();
    dtTechinician = $('#dtTechinician').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchTechinician",
            data: filter
        },
        columns: [
            { data: 'TeknisyenKodu' },
            { data: 'DepartmanKodu' }
        ]
    });
    $('#dtTechinician tbody').on('dblclick', 'tr', function () {
        var data = $('#dtTechinician').DataTable().row(this).data();
        $("#" + inputId).val(data['TeknisyenKodu']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtServiceState;
function SearchState(inputId, isMulti) {
    $('#dtServiceState').dataTable().fnDestroy();
    dtServiceState = $('#dtServiceState').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchState"
        },
        columns: [
            { data: 'Value' },
            { data: 'Text' }
        ]
    });
    $('#dtServiceState tbody').on('dblclick', 'tr', function () {
        var data = $('#dtServiceState').DataTable().row(this).data();
        $("#" + inputId).val(data['Value']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtLocalStates;
function SearchLocalStates(filter, inputId, isMulti) {
    $('#dtLocalStates').dataTable().fnDestroy();
    dtLocalStates = $('#dtLocalStates').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchLocalStates",
            data: filter
        },
        columns: [
            { data: 'DepartmanKodu' },
            { data: 'State' },
            { data: 'Active', render: function (data) { return data == true ? 'Evet' : 'Hayır' } }
        ]
    });
    $('#dtLocalStates tbody').on('dblclick', 'tr', function () {
        var data = $('#dtLocalStates').DataTable().row(this).data();
        $("#" + inputId).val(data['State']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtPaymentTypes;
function SearchPaymentTypes(inputId, isMulti) {
    $('#dtPaymentTypes').dataTable().fnDestroy();
    dtPaymentTypes = $('#dtPaymentTypes').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) { style: 'multi' }
        },
        ajax: {
            url: "/Filter/SearchPaymentTypes"
        },
        columns: [
            { data: 'Value' },
            { data: 'Text' }
        ],
        aaSorting: []
    });
    $('#dtPaymentTypes tbody').on('dblclick', 'tr', function () {
        var data = $('#dtPaymentTypes').DataTable().row(this).data();
        $("#" + inputId).val(data['Value']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtInventoryPartFilter;
function SearchInventoryPartFilter(filter, inputId, isMulti) {
    $('#dtInventoryPartFilter').dataTable().fnDestroy();
    dtInventoryPartFilter = $('#dtInventoryPartFilter').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) {
                style: 'multi'
            }
        },
        ajax: {
            url: "/Filter/SearchInventoryPart",
            data: filter
        },
        columns: [
            { data: 'Contract' },
            { data: 'PartNo' },
            { data: 'Description' },
            { data: 'PrimeCommodity' },
            { data: 'SecondCommodity' },
            { data: 'PartProductFamily' },
            { data: 'PartProductCode' },
            { data: 'PartProductCode' }
        ]
    });
    $('#dtInventoryPartFilter tbody').on('dblclick', 'tr', function () {
        var data = $('#dtInventoryPartFilter').DataTable().row(this).data();
        $("#" + inputId).val(data['PartNo']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtSalesPartFilter;
function SearchSalesPartFilter(filter, inputId, isMulti) {
    $('#dtSalesPartFilter').dataTable().fnDestroy();
    dtSalesPartFilter = $('#dtSalesPartFilter').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) {
                style: 'multi'
            }
        },
        ajax: {
            url: "/Filter/SearchSalesPart",
            data: filter
        },
        columns: [
            { data: 'Contract' },
            { data: 'CatalogNo' },
            { data: 'CatalogDesc' },
            { data: 'PartNo' },
            { data: 'ListPrice' },
            { data: 'DeliveryConfirmation' },
            { data: 'CatalogGroup' }
        ]
    });
    $('#dtSalesPartFilter tbody').on('dblclick', 'tr', function () {
        var data = $('#dtSalesPartFilter').DataTable().row(this).data();
        $("#" + inputId).val(data['CatalogNo']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtSalesPriceList;
function SearchSalesPriceList(filter, inputId, isMulti) {
    $('#dtSalesPriceList').dataTable().fnDestroy();
    dtSalesPriceList = $('#dtSalesPriceList').DataTable({
        responsive: true,
        autoWidth: false,
        select: {
            if(isMulti) {
                style: 'multi'
            }
        },
        ajax: {
            url: "/Filter/SearchSalesPriceList",
            data: filter
        },
        columns: [
            { data: 'SalesPriceGroupId' },
            { data: 'Contract' },
            { data: 'PriceListNo' },
            { data: 'CurrencyCode' },
            { data: 'Description' },
            { data: 'ValidToDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } }
        ]
    });
    $('#dtSalesPriceList tbody').on('dblclick', 'tr', function () {
        var data = $('#dtSalesPriceList').DataTable().row(this).data();
        $("#" + inputId).val(data['PriceListNo']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};

var dtCashAccount;
function SearchCashAccount(contract, bank, paymentType, inputId) {
    $('#dtCashAccount').dataTable().fnDestroy();
    dtCashAccount = $('#dtCashAccount').DataTable({
        responsive: true,
        autoWidth: false,
        ajax: {
            url: "/Filter/SearchCassAccount",
            data: { 'contract': contract, 'bank': bank, 'paymentType': paymentType }
        },
        columns: [
            { data: 'Value' },
            { data: 'Text' }
        ],
        aaSorting: []
    });
    $('#dtCashAccount tbody').on('dblclick', 'tr', function () {
        var data = $('#dtCashAccount').DataTable().row(this).data();
        $("#" + inputId).val(data['Value']);
        $("#" + inputId).trigger("set");
        ClearModal('FilterModal');
    });
};
