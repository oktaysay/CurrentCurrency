/*const alertify = require("../../design/00_sistem/16_alertify");*/

widget = function () {
    return {
        widgetLoad: function () {
            var activeTable = "#tblWidgets";
            $(activeTable).bootstrapTable(
                {
                    cache: true,
                    striped: true,
                    pagination: true,
                    sortable: true,
                    pageSize: 5,
                    pageList: [5, 10, 15, 20],
                    search: false,
                    showColumns: false,
                    showToggle: false,
                    fixedColumns: true,
                    state: true,
                    columns: [
                        [
                            { field: 'Title', title: 'Başlık', align: 'center' },
                            { field: 'PublishDate', title: 'Yayınlanma Tarihi', align: 'center', formatter: 'widget.dateFormatter' },
                            { field: 'DisplayName', title: 'Kullanıcı', align: 'center' },
                            { field: null, title: 'Görsel', align: 'center', formatter: 'widget.imageFormatter' },
                            { field: null, align: 'center', formatter: 'widget.detailButtonFormatter' }
                        ]
                    ]
                });


            $.ajax({
                url: "/Advertisement/GetWidgetsList",
                type: "POST",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (myData, textStatus, jqXHR) {

                    $(activeTable).bootstrapTable('load', myData.List);
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            });
        },
        dateFormatter: function (value, row, index) {
            return moment(value).format('DD/MM/YYYY');
        },
        detailButtonFormatter: function (value, row, index) {

            return "<a class='btn btn-primary red' title='Detay Bilgi' onclick='widget.detailWidget(" + row.AdvertisementId + ");'>Detay Göster</a>";

        },
        imageFormatter: function (value, row, index) {
            return "<img src='"+ row.CoverImageUrl + "' style='width:100px;padding:5px;'>";

        },
        detailWidget: function (id) {
            window.location = "/Advertisement/Detail/" + id;
        },
        getMessages: function (data) {
            var msg = '';
            if (data.Status != undefined && data.Content != undefined) {
                msg = data.Content;
            }
            if (data.Succeed != undefined && data.Message != undefined) {
                msg = data.Message;
            }
            return msg;
        },
        init: function () {
            widget.widgetLoad();
        }
    };

}();


$(document).ready(function () {


});