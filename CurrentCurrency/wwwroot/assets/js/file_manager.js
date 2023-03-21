
fileManager = function () {

    return {
        uploadContracts: function () {
            var d = new Object();
            if ($(".fileUrl").val() !== "") {
                $(".multipleFileUpload").find(".fileinput-exists").removeClass("hidden");
                d["Moduls"] = var_Moduls;
                d["PreviousUrl"] = $(".fileUrl").val();
                $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
            } else {
                $(".multipleFileUpload").find(".fileinput-new").removeClass("hidden");
                d["Moduls"] = var_Moduls;
                d["PreviousUrl"] = "";
                $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
            };

            var files = $("#fileInput").get(0).files;
            var fileData = new FormData();

            for (var i = 0; i < files.length; i++) {
                fileData.append("fileInput", files[i]);
            }
            var relatedFileId = $('#hdnRelatedFileId').val();

            $.ajax({
                type: "POST",
                url: "/Profile/Contracts/UploadFiles/" + relatedFileId,
                dataType: "json",
                contentType: false, // Not to set any content header
                processData: false, // Not to process data
                data: fileData,
                success: function (result, status, xhr) {
                    var list = result.join(' , ');
                    $(".fileUrl").val(list);
                }
            });
        },      
        uploadAdvertImages: function () {
            var d = new Object();
            if ($(".fileUrl").val() !== "") {
                $(".multipleFileUpload").find(".fileinput-exists").removeClass("hidden");
                d["Moduls"] = var_Moduls;
                d["PreviousUrl"] = $(".fileUrl").val();
                $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
            } else {
                $(".multipleFileUpload").find(".fileinput-new").removeClass("hidden");
                d["Moduls"] = var_Moduls;
                d["PreviousUrl"] = "";
                $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
            };

            var files = $("#fileImageUpload").get(0).files;
            var fileData = new FormData();

            for (var i = 0; i < files.length; i++) {
                fileData.append("fileImageUpload", files[i]);
            }

            var relatedObjId = $('#hdnRelatedObjId').val();
            fileData.append('relatedObjId', relatedObjId);

            $.ajax({
                type: "POST",
                url: "/Profile/Advertisement/UploadFiles",
                dataType: "json",
                contentType: false, // Not to set any content header
                processData: false, // Not to process data
                data: fileData
            }).done(function () {
                adverts.advertImagesLoad();
            });
        },
        init: function () {
            //Sözleşmeler Doküman Yükleme
            $("#fileInput").change(function () {
                fileManager.uploadContracts();
            });
        }
    };

}();

$(document).ready(function () {

    //İlanlar Resim Yükleme
    $("#fileImageUpload").change(function () {
        fileManager.uploadAdvertImages();
    });

});

