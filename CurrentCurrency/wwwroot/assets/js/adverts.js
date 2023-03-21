/*const alertify = require("../../design/00_sistem/16_alertify");*/

adverts = function () { 
    return {
        advertImagesLoad: function () {
            var activeTable = "#tblAdverts";
            $(activeTable).bootstrapTable(
                {
                    cache: true,
                    striped: true,
                    pagination: true,
                    sortable: true,
                    pageSize: 5,
                    pageList: [5,10,15,20],
                    search: false,
                    showColumns: false,
                    showToggle: false,
                    fixedColumns: true,
                    state: true,
                    columns: [
                        [
                            { field: null, title: 'Görsel', align: 'center', formatter: 'adverts.imageFormatter' },
                            { field: 'FileName',title:'Görsel Adı',align: 'center' },
                            { field: 'EntryId', title: 'Kapak Görseli Mi ?', align: 'center', formatter: 'adverts.checkboxFormatter' }
                        ]
                    ]
                });

            var relatedObjId = $('#hdnRelatedObjId').val();

            $.ajax({
                url: "/Profile/Advertisement/GetFiles/" + relatedObjId,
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
        advertisementsLoad: function (modul) {
            var activeTable = "#tblAdvertisements";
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
                            { field: 'StatusStr', title: 'Durum', align: 'center' },
                            { field: 'Category', title: 'Kategori', align: 'center' },
                            { field: 'Title', title: 'Başlık', align: 'center' },
                            { field: 'DisplayName', title: 'Kullanıcı Adı', align: 'center' },
                            { field: 'PublishDate', title: 'Eklenme Tarihi', align: 'center', formatter: 'adverts.dateFormatter' },
                            { field: null, align: 'center', formatter: 'adverts.editButtonFormatter' },
                            { field: null, align: 'center', formatter: 'adverts.showButtonFormatter' },
                            { field: null, align: 'center', formatter: 'adverts.removeButtonFormatter' },
                        ]
                    ]
                });

            var postData = new Object();

            if (modul == "Management") {

                postData = $("#frmManagementAdvertList").toObject();
            }

            $.ajax({
                url: "/" + modul + "/Advertisement/GetAllAdverts",
                type: "POST",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                data:JSON.stringify(postData),
                success: function (myData, textStatus, jqXHR) {

                    $(activeTable).bootstrapTable('load', myData);
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            });

        },
        addAdvertisement: function (modul) {

            $('#btnSendApprove').prop('disabled', true);

            var postData = $("#formAdvertDetail").toObject();           

            var formMethodUrl = $('#hdnFormMethodUrl').val();
            var coverImageUrl = $('#hdnCoverImage').val();
            var coverImageId = $('#hdnCoverImageId').val();
            var objId = $('#hdnObjId').val();
            var objVersion = $('#hdnObjVersion').val();

            postData.CoverImageUrl = coverImageUrl;
            postData.CoverImageId = coverImageId;
            postData.Objid = objId;
            postData.Objversion = objVersion;

            $.ajax({
                url: "/" + modul + "/Advertisement/" + formMethodUrl,
                type: "POST",
                data: JSON.stringify(postData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data) {
                    var msg = adverts.getMessages(data);
                    if (data.Status || data.Succeed) {
                        alertify.success(msg);
                        window.location = '/' + modul + '/Advertisement/Index';
                    }
                    else {
                        $('#btnSendApprove').prop('disabled', false);
                        alertify.error(msg);
                    }
                },
                error: function (data) {
                    var msg = adverts.getMessages(data);
                    $('#btnSendApprove').prop('disabled', false);
                    alertify.error(msg);
                }
            }).done(function () {
                adverts.advertisementsLoad(modul);
                window.location = '/'+modul+'/Advertisement';
            });

        },
        getList: function (modul) {

            adverts.advertisementsLoad(modul);

        },
        dateFormatter: function (value, row, index) {
            return moment(value).format('DD/MM/YYYY');
        },
        editButtonFormatter: function (value, row, index) {

            return "<a class='edit' title='Düzelt' onclick='adverts.editAdverts(" + row.AdvertisementId + ");'><i class='fa fa-pencil fa-lg'></i></a>";

        },
        showButtonFormatter: function (value, row, index) {

            return "<a class='show' title='Göster' onclick='adverts.showAdverts(" + row.AdvertisementId + ");'><i class='fa fa-eye fa-lg'></i></a>";

        },
        removeButtonFormatter: function (value, row, index) {

            return "<a class='remove' title='Arşivle' onclick='adverts.removeAdverts(" + row.AdvertisementId + ");'><i class='fa fa-trash fa-lg'></i></a>";

        },
        imageFormatter: function (value, row, index) {
            return "<img src='" + "/Content/Files/" + row.FileName +"' style='width:100px;padding:5px;'>";

        },
        editAdverts: function (id) {
            var modul = $('#hdnModul').val();
            window.location = "/"+modul+"/Advertisement/Detail/" + id;
            
        },
        showAdverts: function (id) {
            window.location = "/Advertisement/Detail/" + id;
        },
        removeAdverts: function (advId) {
            var modul = $('#hdnModul').val();
            $.ajax({
                url: "/"+modul+"/Advertisement/Remove",
                type: "POST",
                data: { id: advId },
                dataType: "json",
            }).done(function () {
                adverts.advertisementsLoad(modul);
            });
        },
        checkboxFormatter: function (value, row, index) {
            var isCoverImage = '';
            if (value == $('#hdnCoverImageId').val()) {
                isCoverImage = 'checked';
            }
            var chkId = 'chkIsCoverImage-' + row.EntryId;
            var checkbox = '<input type="checkbox" id="' + chkId + '" class="coverImage" ' + isCoverImage + '>';
            return checkbox;

        },
        checkboxChange: function (id) {

            $.each($('input[type="checkbox"].coverImage'), function () {
                var checkbox = $(this);
                if (checkbox.context.id != id) {
                    checkbox.context.checked = false;
                }
            });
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
            adverts.advertImagesLoad();

            $.fn.detailWarningStyle = function (row, index) {
                return {
                    classes: permissions.rowWarningFormat(row, "Style")
                };
            };
        }
    };

}();


$(document).ready(function () {

    $(document).on('change', 'input[type="checkbox"].coverImage', function (event) {
        var id = event.target.id;
        var entryId = id.split('-')[1];
        adverts.checkboxChange(id);
        if (event.target.checked) {

            var data = $('#tblAdverts').bootstrapTable('getData');
            $.each(data, function (index, value) {
                if (value.EntryId == entryId) {
                    $('#hdnCoverImage').val(value.FileUrl);
                    $('#hdnCoverImageId').val(value.EntryId);
                }
            });
        }
    });


});


