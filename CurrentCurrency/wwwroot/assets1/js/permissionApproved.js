/*const alertify = require("../../design/00_sistem/16_alertify");*/

permissionApproved = function () {

    return {
        PermissionApprovedLoad: function () {
            var activeTable = "#tblPermissionApproved";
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
                            { field: 'RequestNo', title: 'İzin Talep No', sortable: true, align: 'center' },
                            { field: 'PermissionType', title: 'İzin Kodu', sortable: true, align: 'center' },
                            { field: 'TalepEden', title: 'Talep Eden', sortable: true, align: 'center' },
                            { field: 'StartDate', title: 'Çıkış Tarihi', sortable: true, align: 'center', formatter: 'permissionApproved.dateFormatter' },
                            { field: 'EndDate', title: 'Dönüş Tarihi', sortable: true, align: 'center', formatter: 'permissionApproved.dateFormatter' },
                            { field: 'Days', title: 'Gün', sortable: true, align: 'center' },
                            { field: 'Notes', title: 'Notlar', sortable: true, align: 'center' },
                            { field: 'Onaylayan', title: 'Onaylayan', sortable: true, align: 'center' },
                            { field: 'State', title: 'Durum', sortable: true, align: 'center' },
                            { field: 'CompanyId', title: 'Şirket', sortable: true, align: 'center' }
                        ]
                    ]
                });
            $.ajax({
                url: "/Profile/Permission/GetAllPermissionApprovedData",
                type: "POST",
                data: null,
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
        init: function () {
            permissionApproved.PermissionApprovedLoad();

        }
    };

}();







