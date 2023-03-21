$(document).ready(function () {
    LoadData();
});

function LoadData() {
    LoadRequestedItems();
    LoadWaitingReturnItems();
    LoadWaitingScraps();
    LoadHtcOldSerialNoEntries();
}

var dtRequestedItems;
function LoadRequestedItems() {
    dtRequestedItems = $('#dtRequestedItems').DataTable({
        responsive: true,
        autoWidth: false,
        //processing: true,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/LabSupplyRequest/GetRequestedItems"
        },
        columns: [
            { data: 'QtyAvailable' },
            { data: 'Birebir', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TeknisyenKodu' },
            { data: 'Qty' },
            { data: 'StatusCode' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'FormTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'SubPartNo' },
            { data: 'PartDefLoc' },
            { data: 'ParcaTanm' },
            { data: 'OrgPartNo' },
            { data: 'OrgPartDesc' },
            { data: 'DueDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ImeiNo' },
            { data: 'OrderNo' },
            { data: 'Contract' },
            { data: 'LocalState' },
            { data: 'CommodityCode' },
            { data: 'Gd', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Unvan' },
            { data: 'AlternatifMalzeme' },
            { data: 'AlterMlzEldekiMik' },
            { data: 'CafeId' },
            { data: 'YoldakiMiktar' },
            { data: 'MrcMi', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ZincirMagza', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Cephizir', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Rmano' },
            { data: 'SerialNo' },
            { data: 'Tat' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateRequestedItem(\'' + data + '\')"> <i class="far fa-edit"></i></button>'
                },
            }
        ],
    });

    var dtRequestedItemsMenu = new BootstrapMenu('#dtRequestedItems tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            Reserve: {
                name: 'Rezerve Et',
                onClick: function (row) {
                    InitReserve(RowData);
                }
            },
            UnReserve: {
                name: 'Rezerve İptal Et',
                onClick: function (row) {
                    InitUnReserve(RowData);
                }
            },
            PrintBarcodeParca: {
                name: 'Barkod Bas',
                onClick: function (row) {
                    InitPrintBarcode(RowData);
                }
            }
        }
    });
};


function InitReserve(RowData) {
    $.ajax({
        url: "/General/CheckReservePart",
        method: "post",
        data: {
            'Objid': RowData.Objid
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

function InitUnReserve(RowData) {
    var filter = {
        OrderNo: RowData.OrderNo,
        LineNo: RowData.LineNo,
        ReleaseNo: RowData.ReleaseNo,
        LineItemNo: RowData.LineItemNo
    };

    $.ajax({
        url: '/LabSupplyRequest/InitUnReserve',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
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

function InitUnShip(RowData) {
    var filter = {
        OrderNo: RowData.OrderNo,
        LineNo: RowData.LineNo,
        ReleaseNo: RowData.ReleaseNo,
        LineItemNo: RowData.LineItemNo
    };

    $.ajax({
        url: '/LabSupplyRequest/InitUnShip',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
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

function InitScrap(RowData) {
    $.ajax({
        url: "/LabSupplyRequest/InitScrapModal",
        method: "post",
        data: {
            Objid: Objid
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

function InitScrapDo(filter) {
    $.ajax({
        url: '/LabSupplyRequest/InitScrapDo',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(filter),
        success: function (result) {
            if (result.Success) {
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

function InitPrintBarcode(RowData) {
    var formNo = RowData.FormNo;
    var years = RowData.Years;
    if (formNo != "" && years != "") {
        $.ajax({
            url: "/Home/CreateAppleBarcode",
            method: "post",
            data: {
                'Years': years,
                'FormNo': formNo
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
    
}

var dtWaitingReturnItems;
function LoadWaitingReturnItems() {
    dtWaitingReturnItems = $('#dtWaitingReturnItems').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/LabSupplyRequest/GetWaitingReturnItems"
        },
        columns: [
            
            { data: 'TeknisyenKodu' },
            { data: 'CikilanLokasyon' },
            { data: 'Qty' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'FormTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'SubPartNo' },
            { data: 'ParcaTanm' },
            { data: 'OrgPartNo' },
            { data: 'OrgPartDesc' },
            { data: 'DueDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ImeiNo' },
            { data: 'OrderNo' },
            { data: 'PartDefLoc' },
            { data: 'QtyAvailable' },
            //{ data: 'Objid', responsivePriority: -1 }
        ],
        //columnDefs: [
        //    {
        //        targets: -1,
        //        title: 'İşlemler',
        //        orderable: false,
        //        className: "dt-center",
        //        render: function (data, type, row) {
        //                return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceStates(\'' + data + '\')"> <i class="far fa-edit"></i></button>'
        //        },
        //    }
        //],
    });

    var dtWaitingReturnItemsMenu = new BootstrapMenu('#dtWaitingReturnItems tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            UnReserve: {
                name: 'Rezerve İptal Et',
                onClick: function (row) {
                    InitUnReserve(RowData);
                }
            },
            UnShip: {
                name: 'Malzemeyi Geri Al',
                onClick: function (row) {
                    InitUnShip(RowData);
                }
            },
            PrintBarcodeParca: {
                name: 'Barkod Bas',
                onClick: function (row) {
                    InitPrintBarcode(RowData);
                }
            }
        }
    });
};

var dtWaitingScraps;
function LoadWaitingScraps() {
    dtWaitingScraps = $('#dtWaitingScraps').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/LabSupplyRequest/GetWaitingScraps"
        },
        columns: [

            { data: 'TeknisyenKodu' },
            { data: 'Qty' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'FormTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'SubPartNo' },
            { data: 'ParcaTanm' },
            { data: 'OrgPartNo' },
            { data: 'OrgPartDesc' },
            { data: 'DueDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ImeiNo' },
            { data: 'OrderNo' },
            { data: 'PartDefLoc' }
        ]
    });

    var dtWaitingScrapsMenu = new BootstrapMenu('#dtWaitingScraps tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            Scrap: {
                name: 'Hurdayı Al',
                onClick: function (row) {
                    InitScrap(RowData);
                }
            }
        }
    });
};

var dtHtcOldSerialNoEntries;
function LoadHtcOldSerialNoEntries() {
    dtHtcOldSerialNoEntries = $('#dtHtcOldSerialNoEntries').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/LabSupplyRequest/GetHtcOldSerialNoEntries"
        },
        columns: [

            { data: 'EskiSn' },
            { data: 'EskiSn2' },
            { data: 'EskiSn3' },
            { data: 'SubPartNo' },
            { data: 'TeknisyenKodu' },
            { data: 'FormNo' },
            { data: 'Years' },
            { data: 'OrderNo' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Contract' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateHtcOldSerialNoEntry(\'' + data + '\')"> <i class="far fa-edit"></i></button>'
                },
            }
        ],
    });

};

function UpdateRequestedItem(Objid) {
    $.ajax({
        url: "/LabSupplyRequest/UpdateRequestedItem",
        method: "post",
        data: {
            Objid: Objid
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
};

function ModifyRequestedItem(data) {
    $("#LoadModal").modal("hide");
    $.ajax({
        url: '/LabSupplyRequest/ModifyRequestedItem',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadRequestedItems();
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

function UpdateHtcOldSerialNoEntry(Objid) {
    $.ajax({
        url: "/LabSupplyRequest/UpdateHtcOldSerialNoEntry",
        method: "post",
        data: {
            Objid: Objid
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
};

function ModifyHtcOldSerialNoEntry(data) {
    $("#LoadModal").modal("hide");
    $.ajax({
        url: '/LabSupplyRequest/ModifyHtcOldSerialNoEntry',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadHtcOldSerialNoEntries();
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