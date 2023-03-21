/*const alertify = require("../../design/00_sistem/16_alertify");*/

purchaseRequisition = function () {

    return {
        purchaseRequisitionLoad: function () {
            var activeTable = "#tblApprovePurchaseRequisitionlist";
            $(activeTable).bootstrapTable(
                {
                    cache: false,
                    striped: true,
                    pagination: true,
                    sortable: true,
                    pageSize: 10,
                    pageList: [10, 25, 50, 100, 200],
                    search: true,
                    showColumns: false,
                    showToggle: false,
                    columns: [
                        [
                            { field: 'RequisitionNo', title: 'Talep No', sortable: true, align: 'center' },
                            { field: 'State', title: 'Talep No', sortable: true, align: 'center' },
                            { field: 'LineNo', title: 'Satır No', sortable: true, align: 'center' },
                            { field: 'RekeaseNo', title: 'Yayın No', sortable: true, align: 'center' },
                            { field: 'VendorNo', title: 'Tedarikçi No', sortable: true, align: 'center' },
                            { field: 'VendorName', title: 'Tedarikçi Adı', sortable: true, align: 'center' },
                            { field: 'WantedDeliveryDate', title: 'İstenilen Teslim Tarihi', sortable: true, align: 'center', formatter: 'purchaseRequisition.dateFormatter' },
                            { field: 'description', title: 'Açıklama', sortable: true, align: 'center' },
                            { field: 'RequestType', title: 'İstek Türü', sortable: true, align: 'center' },
                            { field: 'DemandCode', title: 'Talep Kodu', sortable: true, align: 'center' },
                            { field: 'QriginalQty', title: 'Orijinal Adet', sortable: true, align: 'center' },
                            { field: 'FBuyUnitPrice', title: 'Satın Alma Birim Fiyatı', sortable: true, align: 'center' }
                        ]
                    ]
                });
            $.ajax({
                url: "/Profile/PurchaseRequisition/GetAllPurchaseRequisitionData/" + $('#hdnReqNo').val(),
                type: "POST",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (myData, textStatus, jqXHR) {

                    $(activeTable).bootstrapTable('load', myData);
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            });

        },
        dateFormatter: function (value, row, index) {
            return moment(value).format('DD/MM/YYYY');
        },
        buttonTransaction: function (modul) {
            var dboState = new Object();
            dboState["Process"] = modul;
            dboState["Id"] = $('#hdnReqNo').val();
            dboState["Notes"] = $("#Notes").val();

            var var_Message = "Satın almanın tümünü " + (dboState.Process == "Approve" ? "Onaylamak" : "Onayı Kaldırmak") + " istediğinize emin misiniz?";

            alertify.confirm(var_Message, function () {
                var Ajax_PurchaseRequisitionStateChange = $.fn.ajaxprocess('/Profile/PurchaseRequisition/StateProcess', { Params: dboState });
                if (Ajax_PurchaseRequisitionStateChange.Status) {
                    purchaseRequisition.purchaseRequisitionLoad();
                    $('#purchaseRequisitionPending').modal('hide');
                    alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                }
            });
        },
        init: function () {
            purchaseRequisition.purchaseRequisitionLoad();

        }
    };

}();







