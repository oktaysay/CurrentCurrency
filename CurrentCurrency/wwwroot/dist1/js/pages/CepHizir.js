"use strict";

var dtCepHizir;
function LoadCepHizir(filter) {
    dtCepHizir = $('#dtCepHizir').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/CepHizir/GetCepHizir",
            data: filter
        },
        columns: [
            { data: 'Timkodu' },
            { data: 'Marka' },
            { data: 'TimAdi' },
            { data: 'Bolge' },
            { data: 'Sehir' },
            { data: 'ServisMerkezi' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var Objversion = row.Objversion;
                    var columnResult = '';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateCepHizir(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/CepHizir/RemoveCepHizir\',\'' + data + '\',\'' + Objversion + '\',\'dtCepHizir\')"> <i class="far fa-trash-alt"></i></button>';
                    return columnResult;
                },
            }
        ],
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCepHizir.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCepHizir.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtCepHizir.button(2).trigger();
    });
};

function UpdateCepHizir(Objid) {
    $.ajax({
        url: "/CepHizir/UpdateCepHizir",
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

function ModifyCepHizir(data) {
    $.ajax({
        url: '/CepHizir/ModifyCepHizir',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtCepHizir.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

var frmCepHizirTimList;
function LoadDrpCepHizir() {
    if (Dropzone.instances.length > 0) {
        Dropzone.instances.forEach(function (dz) {
            if (dz.element.id == "frmCepHizirTimList") {
                dz.removeAllFiles(true);
                dz.destroy();
            }
        });
    };
    frmCepHizirTimList = $('#frmCepHizirTimList').dropzone({
        autoProcessQueue: false,
        paramName: "files",
        timeout: 180000,
        maxFilesize: 100,
        maxThumbnailFilesize: 1,
        maxFiles: 500,
        parallelUploads: 500,
        uploadMultiple: true,
        createImageThumbnails: true,
        acceptedFiles: '.csv',
        useFontAwesome: true,
        dictDefaultMessage: "Dökümanları Buraya Sürükleyip Bırakayabilirsiniz. Max : 500 Adet",
        init: function () {
            var thisDropzone = this;
            $('#btnDocument').on("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                if (thisDropzone.getQueuedFiles().length > 0) {
                    thisDropzone.processQueue();
                }
                else {
                    thisDropzone.uploadFiles([]);
                    $.ajax({
                        type: "POST",
                        url: "/CepHizir/UploadCepHizirTimListesi",
                        data: new FormData($('#frmCepHizirTimList')[0]),
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            if (result.Success) {
                                ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                                LoadDrpIrsaliyeSatirlari();
                            }
                            else {
                                ScreenMessage("error", "Hata Oluştu", result.Message);
                                document.getElementById('lblResultDocMessage').innerHTML = result.Message;
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                            document.getElementById('lblResultDocMessage').innerHTML = err.Message;
                        }
                    });
                }
            });
            thisDropzone.on("error", function (files, result) {
                ScreenMessage("error", "Hata Oluştu", result.Message);
                LoadDrpCepHizir();
            });
            thisDropzone.on("successmultiple", function (files, result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", "Tüm dosyalar kaydedildi");
                    LoadDrpCepHizir();
                }
                else {
                    ScreenMessage("error", "Hata Oluştu", result.Message);
                    LoadDrpCepHizir();
                }
            });
        }
    });
};