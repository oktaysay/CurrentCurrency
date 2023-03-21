"use strict";
var frmDrop;
function LoadFiles(Years, FormNo) {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmDropzone") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmDrop = $('#frmDropzone').dropzone({
        autoProcessQueue: false,
        paramName: "files",
        timeout: 180000,
        maxFilesize: 100,
        maxThumbnailFilesize: 1,
        maxFiles: 500,
        parallelUploads: 500,
        uploadMultiple: true,
        createImageThumbnails: true,
        acceptedFiles: '.jpg,.jpeg,.png,.bmp',
        useFontAwesome: true,
        dictDefaultMessage: "Resimleri Buraya Sürükleyip Bırakayabilirsiniz. Max : 500 Adet",
        init: function () {
            var thisDropzone = this;
            var obj = { 'Years': Years, 'FormNo': FormNo };
            $('#btnForm').on("click", function (e) {
                $('#Kategori').val($('#turselect').val().trim());
                $('#Aciklama').val($('#mesajarea').val().trim());
                e.preventDefault();
                e.stopPropagation();
                if (thisDropzone.getQueuedFiles().length > 0) {
                    thisDropzone.processQueue();
                }
                else {
                    thisDropzone.uploadFiles([]);
                    //$('#frmDropzone').submit();             
                    $.ajax({
                        type: "POST",
                        url: "/FileManager/SaveUploadedFile",
                        data: new FormData($('#frmDropzone')[0]),
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            console.dir(result);
                            if (result == "ok") {
                                LoadFiles(Years, FormNo);
                                //ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                            }
                            else {
                                //ScreenMessage("error", "Hata Oluştu", result);
                                document.getElementById('lblResultMessage').innerHTML = result;
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            });
            $.ajax({
                url: '../FileManager/GetPictures',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(obj),
                success: function (result) {
                    if (result.Data != '') {
                        $.each(result.Data, function (index, item) {
                            var mockFile = {
                                name: item.FileName,
                                size: item.FileSize,
                                status: Dropzone.ADDED,
                            };
                            thisDropzone.emit("addedfile", mockFile);
                            thisDropzone.emit("thumbnail", mockFile, getPicture(item.Resim));
                            thisDropzone.emit("complete", mockFile);
                            thisDropzone.files.push(mockFile);

                            var PreviewButton = Dropzone.createElement("<button id=\"btnPreviewPic" + item.Id + "\" type=\"button\" class=\"btn text-white gradient-45deg-indigo-light-blue gradient-shadow\" style=\"margin-top:3px\"> <i class=\"far fa-eye\"></i><span>Zoom</span></button>");
                            PreviewButton.addEventListener("click", function (e) {
                                e.preventDefault();
                                e.stopPropagation();
                                previewPicture(item.Id, Years, FormNo);
                            });
                            mockFile.previewElement.appendChild(PreviewButton);

                            var removeButton = Dropzone.createElement("<button id=\"btnRemovePic" + item.Id + "\" type=\"button\" class=\"btn text-white gradient-45deg-red-pink gradient-shadow\" style=\"margin-left:2px;margin-top:3px\"> <i class=\"far fa-trash-alt\"></i><span>Sil</span></button>");
                            var _this = this;
                            removeButton.addEventListener("click", function (e) {
                                e.preventDefault();
                                e.stopPropagation();
                                removePicture(item.Objid, Years, FormNo, thisDropzone, mockFile);
                            });
                            mockFile.previewElement.appendChild(removeButton);

                        });
                    }
                }
            });
            thisDropzone.on("successmultiple", function (files, response) {
                reloadFiles(Years, FormNo);
            });
        }
    });
};
function reloadFiles(Years, FormNo) {
    $.ajax({
        url: '../FileManager/LoadPictures',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            $("#resimler").html("");
            $("#resimler").html(result);
            LoadFiles(Years, FormNo);
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", result);
            $("#resimler").html("");
        }
    });
};
function removePicture(Objid, Years, FormNo, thisDropzone, mockFile) {
    Swal.fire({
        title: "Resim Silinsin mi?",
        text: "Bu işlem ile seçilen resim silinecektir.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet, Sil!",
        cancelButtonText: "İptal"
    }).then(function (confirm) {
        if (confirm.value) {
            $.ajax({
                url: '../FileManager/DeletePictures',
                method: "post",
                data: {
                    'Objid': Objid
                },
                success: function (result) {
                    LoadFiles(Years, FormNo);
                    ScreenMessage("success", "İşlem Başarılı", "Seçilen resim silindi");
                    //document.getElementById('lblResultMessage').innerHTML = "Seçilen resim silindi";
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
    });
};
function getPicture(root) {
    var response = '';
    $.ajax({
        async: false,
        url: '/FileManager/PhotoBase64ImgSrc',
        type: "POST",
        data: { 'fileNameandPath': root },
        success: function (result) {
            response = result;
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.responseText);
        }
    });
    return response;
};
function previewPicture(Id, Years, FormNo) {
    document.getElementById("my-popup").innerHTML = "";
    var items = [];
    $.ajax({
        url: '../FileManager/GetPictures',
        type: 'GET',
        data: { 'Years': Years, 'FormNo': FormNo, 'Id': Id },
        success: function (result) {
            $('#my-popup').html(
                $.each(result.Data, function (index, item) {
                    items.push({ src: getPicture(item.Resim), type: 'image', title: item.FileName });
                })
            );
        },
        complete: function () {
            $.magnificPopup.open({
                items: items,
                type: 'inline',
                image: {
                    markup: '<div class="mfp-figure">' +
                        '<div class="mfp-close"></div>' +
                        '<div class="mfp-img"></div>' +
                        '<div class="mfp-bottom-bar">' +
                        '<div class="mfp-title"></div>' +
                        '<div class="mfp-counter"></div>' +
                        '</div>' +
                        '</div>',
                },
                gallery: { enabled: true }
            });
        }
    });
};

var frmDoc;
function LoadDocuments(Years, FormNo) {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmDocuments") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmDoc = $('#frmDocuments').dropzone({
        autoProcessQueue: false,
        paramName: "files",
        timeout: 180000,
        maxFilesize: 100,
        maxThumbnailFilesize: 1,
        maxFiles: 500,
        parallelUploads: 500,
        uploadMultiple: true,
        createImageThumbnails: true,
        acceptedFiles: '.jpg,.jpeg,.png,.bmp,.pdf,.msg,.doc,.docx,.xls,.xlsx,.ppt,.pptx',
        useFontAwesome: true,
        dictDefaultMessage: "Dökümanları Buraya Sürükleyip Bırakayabilirsiniz. Max : 500 Adet",
        init: function () {
            var thisDropzone = this;
            var obj = { 'Years': Years, 'FormNo': FormNo };
            $('#btnDocument').on("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                if (thisDropzone.getQueuedFiles().length > 0) {
                    thisDropzone.processQueue();
                }
                else {
                    thisDropzone.uploadFiles([]);
                    //$('#frmDropzone').submit();             
                    $.ajax({
                        type: "POST",
                        url: "/FileManager/SaveUploadedDocument",
                        data: new FormData($('#frmDropzone')[0]),
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            console.dir(result);
                            if (result == "ok") {
                                LoadDocuments(Years, FormNo);
                                //ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                            }
                            else {
                                //ScreenMessage("error", "Hata Oluştu", result);
                                document.getElementById('lblResultDocMessage').innerHTML = result;
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            });
            $.ajax({
                url: '../FileManager/GetDocuments',
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(obj),
                success: function (result) {
                    if (result.Data != '') {
                        $.each(result.Data, function (index, item) {
                            var mockFile = {
                                name: item.FileName,
                                size: item.FileSize,
                                status: Dropzone.ADDED,
                            };
                            thisDropzone.emit("addedfile", mockFile);
                            if (item.Resim.indexOf("assets") > 0) {
                                thisDropzone.emit("thumbnail", mockFile, item.Resim);
                            }
                            else {
                                thisDropzone.emit("thumbnail", mockFile, getPicture(item.Resim));
                            }
                            thisDropzone.emit("complete", mockFile);
                            thisDropzone.files.push(mockFile);

                            var PreviewButton = Dropzone.createElement("<button id=\"btnPreviewPic" + item.Id + "\" type=\"button\" class=\"btn text-white gradient-45deg-indigo-light-blue gradient-shadow\" style=\"margin-top:3px\"> <i class=\"far fa-eye\"></i><span>Zoom</span></button>");
                            PreviewButton.addEventListener("click", function (e) {
                                e.preventDefault();
                                e.stopPropagation();
                                previewDocuments(item.Id, Years, FormNo);
                            });
                            mockFile.previewElement.appendChild(PreviewButton);

                            var removeButton = Dropzone.createElement("<button id=\"btnRemovePic" + item.Id + "\" type=\"button\" class=\"btn text-white gradient-45deg-red-pink gradient-shadow\" style=\"margin-left:2px;margin-top:3px\"> <i class=\"far fa-trash-alt\"></i><span>Sil</span></button>");
                            var _this = this;
                            removeButton.addEventListener("click", function (e) {
                                e.preventDefault();
                                e.stopPropagation();
                                removeDocuments(item.Objid, Years, FormNo, thisDropzone, mockFile);
                            });
                            mockFile.previewElement.appendChild(removeButton);

                        });
                    }
                }
            });
            thisDropzone.on("successmultiple", function (files, response) {
                reloadDocuments(Years, FormNo);
            });
        }
    });
};
function reloadDocuments(Years, FormNo) {
    $.ajax({
        url: '../FileManager/LoadDocuments',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            $("#dokumanlar").html("");
            $("#dokumanlar").html(result);
            LoadDocuments(Years, FormNo);
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", result);
            $("#dokumanlar").html("");
        }
    });
};
function removeDocuments(Objid, Years, FormNo, thisDropzone, mockFile) {
    Swal.fire({
        title: "Döküman Silinsin mi?",
        text: "Bu işlem ile seçilen döküman silinecektir.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet, Sil!",
        cancelButtonText: "İptal"
    }).then(function (confirm) {
        if (confirm.value) {
            $.ajax({
                url: '../FileManager/DeleteDocuments',
                method: "post",
                data: {
                    'Objid': Objid
                },
                success: function (result) {
                    LoadDocuments(Years, FormNo);
                    ScreenMessage("success", "İşlem Başarılı", "Seçilen döküman silindi");
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
    });
};
function previewDocuments(Id, Years, FormNo) {
    document.getElementById("my-popup").innerHTML = "";
    var items = [];
    $.ajax({
        url: '../FileManager/GetDocuments',
        type: 'GET',
        data: { 'Years': Years, 'FormNo': FormNo, 'Id': Id },
        success: function (result) {
            $('#my-popup').html(
                $.each(result.Data, function (index, item) {
                    if (item.Resim.indexOf("assets") > 0) {
                        items.push({ src: item.Resim, type: 'image', title: item.FileName });
                    }
                    else {
                        items.push({ src: getPicture(item.Resim), type: 'image', title: item.FileName });
                    }
                })
            );
        },
        complete: function () {
            $.magnificPopup.open({
                items: items,
                type: 'inline',
                image: {
                    markup: '<div class="mfp-figure">' +
                        '<div class="mfp-close"></div>' +
                        '<div class="mfp-img"></div>' +
                        '<div class="mfp-bottom-bar">' +
                        '<div class="mfp-title"></div>' +
                        '<div class="mfp-counter"></div>' +
                        '</div>' +
                        '</div>',
                },
                gallery: { enabled: true }
            });
        }
    });
};

function reloadVideos(Years, FormNo) {
    LoadPartial("video", "~/Views/FileManager/Partial/_Camera.cshtml");

    //$('#start').attr('disabled', false);
    //var dtVideos = $('#dtVideos').DataTable({
    //    responsive: true,
    //    autoWidth: false,
    //    destroy: true,
    //    filter: false,
    //    lengthChange: false,
    //    pageLength: 10,
    //    ajax: {
    //        type: "GET",
    //        url: "/FileManager/LoadVideos",
    //        data: { 'Years': Years, 'FormNo': FormNo }
    //    },
    //    columns: [
    //        { data: 'Resim', render: function (data) { return data != null ? data.substring(data.lastIndexOf('/') + 1) : '' } },
    //        { data: 'Resim' },
    //        { data: 'Resim' }
    //    ],
    //    columnDefs: [
    //        {
    //            targets: 1,
    //            title: 'İzle',
    //            orderable: false,
    //            className: "dt-center",
    //            render: function (data, type, row) {
    //                return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="İzle" onclick="PlayVideo(\'' + data + '\')"> <i class="fas fa-play"></i></button>';
    //            },
    //        },
    //        {
    //            targets: 2,
    //            title: 'İndir',
    //            orderable: false,
    //            className: "dt-center",
    //            render: function (data, type, row) {
    //                return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="İndir" onclick="DownloadVideo(\'' + data + '\')"> <i class="fas fa-cloud-download-alt"></i></button>';
    //            },
    //        }
    //    ]
    //});
}

var frmDevForms;
function LoadDevForms() {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmDevForms") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmDevForms = $('#frmDevForms').dropzone({
        autoProcessQueue: false,
        paramName: "files",
        timeout: 1800000,
        maxFilesize: 100,
        maxThumbnailFilesize: 1,
        maxFiles: 50,
        parallelUploads: 50,
        uploadMultiple: true,
        createImageThumbnails: true,
        acceptedFiles: '.pdf',
        useFontAwesome: true,
        dictDefaultMessage: "Dökümanları Buraya Sürükleyip Bırakayabilirsiniz.",
        init: function () {
            var thisDropzone = this;
            $('#btnDevForms').on("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                if (thisDropzone.getQueuedFiles().length > 0) {
                    loading.show();
                    thisDropzone.processQueue();
                }
                else {
                    
                    thisDropzone.uploadFiles([]);
                    //$('#frmDropzone').submit();             
                    $.ajax({
                        type: "POST",
                        url: "/FileManager/SaveUploadedForms",
                        data: new FormData($('#frmDropzone')[0]),
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            if (result == "ok") {
                                document.getElementById('lblResultDocMessage').innerHTML = result;
                                $("#lblResultDocMessage").css({ display: "block" });
                            }
                            else {
                                document.getElementById('lblResultDocMessage').innerHTML = result;
                                $("#lblResultDocMessage").css({ display: "block" });
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                }
            });
            thisDropzone.on("successmultiple", function (files, response) {
                loading.hide();
                if (response.Success) {
                    document.getElementById('lblResultDocMessage').innerHTML = response.Message;
                    $("#lblResultDocMessage").css({ display: "block" });
                    var respText = "";
                    for (var i = 0; i < response.ReturnId.length; i++) {
                        respText += response.ReturnId[i] + "<br/>";
                    }
                    document.getElementById('lblResponseMessage').innerHTML = respText;
                    $("#lblResponseMessage").css({ display: "block" });
                }
                else {
                    document.getElementById('lblResultDocMessage').innerHTML = response.Message;
                    $("#lblResultDocMessage").css({ display: "block" });
                    var respText = "";
                    for (var i = 0; i < response.ReturnId.length; i++) {
                        respText += response.ReturnId[i] + "<br/>";
                    }
                    document.getElementById('lblResponseMessage').innerHTML = respText;
                    $("#lblResponseMessage").css({ display: "block" });
                }
            });
        }
    });
};