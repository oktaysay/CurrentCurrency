"use strict";
var dtServicePriceRefund;
function LoadServicePriceRefunds(filter) {
    dtServicePriceRefund = $('#dtServicePriceRefund').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            url: "/ServicePriceRefund/GetServicePriceRefunds",
            type: "POST",
            data: filter
           
        },
        columns: [
            { data: 'FormNo' },
            {
                data: 'BolgeOnayli', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            {
                data: 'MerkezOnayli', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            {
                data: 'DepoTeslim', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },},
            {
                data: 'UreticiGonderildi', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                }, },
            { data: 'BolgeOdemeNo' },
            { data: 'MerkezOdemeNo' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Contract' },
            { data: 'Sebep' },
            { data: 'ImeiNo' },
            { data: 'SwapImei' },
            { data: 'SwapImei2' },
            { data: 'Marka' },
            { data: 'MusteriAdi' },
            { data: 'IslemTipi' },
            { data: 'FaturaNo' },
            { data: 'FaturaTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Tutar' },
            { data: 'Kur' },
            { data: 'DovizTutar' },
            { data: 'GiderPusulaNo' },
            { data: 'GiderPusulaTarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'EvrakNo' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {

                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServicePriceRefund(\'' + data + '\')"> <i class="far fa-edit"></i></button>'

                },
            }
        ],
    });

    $('#ls_export_excel').on('click', function (e) {
        dtServicePriceRefund.button(0).trigger();
    });

    $('#ls_export_pdf').on('click', function (e) {
        dtServicePriceRefund.button(1).trigger();
    });

    $('#ls_export_print').on('click', function (e) {
        dtServicePriceRefund.button(2).trigger();
    });

    //$('#dtServicePriceRefund tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtServicePriceRefund').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#dtServicePriceRefund").contextMenu({
    //            menuSelector: "#context-menu",
    //            menuSelected: function (invokedOn, selectedMenu) {

    //                var dataFilter = {
    //                    ObjId: data['Objid'],
    //                    FormNo: data['FormNo'],
    //                    Years: data['Years']
    //                };

    //                if (selectedMenu.text() == "Merkez Onaylı Ödemeyi İptal Et") {

    //                    $.ajax({
    //                        url: "/ServicePriceRefund/MerkezOnayiIptalEt",
    //                        method: "post",
    //                        data: dataFilter,
    //                        success: function (result) {
    //                            if (result.Success) {
    //                                ScreenMessage("success", "İşlem Başarılı", result.Message);

    //                            } else {
    //                                ScreenMessage("error", "Hata Oluştu", result.Message);
    //                            }
    //                        },
    //                        error: function (err) {
    //                            ScreenMessage("error", "Hata Oluştu", err.Message);
    //                        }
    //                    });

    //                }
    //            }
    //        });
    //    };
    //});

    var RowData = null;
    $('#dtServicePriceRefund tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtServicePriceRefund').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    vardtServicePriceRefundMenu = new BootstrapMenu('#dtServicePriceRefund tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actions: {
            CancelPayment: {
                name: 'Merkez Onaylı Ödemeyi İptal Et',
                onClick: function (row) {
                    var dataFilter = {
                        ObjId: RowData['Objid'],
                        FormNo: RowData['FormNo'],
                        Years: RowData['Years']
                    };

                    $.ajax({
                        url: "/ServicePriceRefund/MerkezOnayiIptalEt",
                        method: "post",
                        data: dataFilter,
                        success: function (result) {
                            if (result.Success) {
                                ScreenMessage("success", "İşlem Başarılı", result.Message);

                            } else {
                                ScreenMessage("error", "Hata Oluştu", result.Message);
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            }
        }
    });
}

function NewServicePriceRefund() {
    $.ajax({
        url: "/ServicePriceRefund/NewServicePriceRefound",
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
};

function UpdateServicePriceRefund(data) {
    $.ajax({
        url: "/ServicePriceRefund/UpdateServicePriceRefund",
        method: "post",
        data: { 'Objid': data },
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
