"use strict";

$('#picture-tab').click(function () {
    Webcam.set({
        width: 1024,
        height: 800,
        image_format: 'jpeg',
        jpeg_quality: 400
    });
    Webcam.attach('#my_camera');
    window.RTCPeerConnection = window.RTCPeerConnection || window.mozRTCPeerConnection || window.webkitRTCPeerConnection;//compatibility for Firefox and chrome
    var pc = new RTCPeerConnection({ iceServers: [] }), noop = function () { };
    pc.createDataChannel('');//create a bogus data channel
    pc.createOffer(pc.setLocalDescription.bind(pc), noop);// create offer and set local description
    pc.onicecandidate = function (ice) {
        if (ice && ice.candidate && ice.candidate.candidate) {
            pc.onicecandidate = noop;
            $.ajax({
                type: "POST",
                url: "/Picture/LoadImage",
                dataType: "json",
                success: function (image) {
                    $('#fotograflar').empty();
                    $.each(image.files, function (index, item) {
                        var fotodiv = '<div class="col-md-2 col-lg-2 col-sm-6 col-xs-7" style="margin-bottom:10px;">' +
                            '<input name="fotocheckbox" value="' + item + '" id="' + item + '" type="checkbox" unchecked>' +
                            '<img id="' + item + '" src="/Temp/' + image.ipAddress + '/' + item + '" style="max-width:150px;" onclick="resimsecildi(this)"/>' +
                            '<div/>';
                        $('#fotograflar').append(fotodiv);
                    });
                    $.each($("input[name='fotocheckbox']"), function () {
                        $(this).prop("checked", false);
                        console.log($(this).prop("checked"));
                    });
                },
                error: function () {
                }
            });
        }
    };
});

function goruntulerisifirla() {
    $.ajax({
        type: "POST",
        url: "/Picture/GoruntuleriSil",
        dataType: "json",
        success: function (data) {
            if (data) {
                $('#fotograflar').empty();
            }
        },
        error: function () {
        }
    });
};
function take_snapshot() {
    window.RTCPeerConnection = window.RTCPeerConnection || window.mozRTCPeerConnection || window.webkitRTCPeerConnection;//compatibility for Firefox and chrome
    var pc = new RTCPeerConnection({ iceServers: [] }), noop = function () { };
    pc.createDataChannel('');//create a bogus data channel
    pc.createOffer(pc.setLocalDescription.bind(pc), noop);// create offer and set local description
    pc.onicecandidate = function (ice) {
        if (ice && ice.candidate && ice.candidate.candidate) {
            pc.onicecandidate = noop;

            // take snapshot and get image data
            Webcam.snap(function (data_uri) {
                // display results in page
                document.getElementById('results').innerHTML =
                    '<img id="base64image" src="' + data_uri + '"/>';
            });

            var file = document.getElementById("base64image").src;

            $.ajax({
                type: "POST",
                url: "/Picture/SaveImageTemp",
                data: { 'formdata': file },
                dataType: "json",
                success: function (data) {
                    $.ajax({
                        type: "POST",
                        url: "/Picture/LoadImage",
                        dataType: "json",
                        success: function (image) {
                            $('#fotograflar').empty();
                            $.each(image.files, function (index, item) {
                                var fotodiv = '<div class="col-md-2 col-lg-2 col-sm-6 col-xs-7" style="margin-bottom:10px;">' +
                                    '<input name="fotocheckbox" value="' + item + '" id="' + item + '" type="checkbox" checked>' +
                                    '<img id="' + item + '" src="/Temp/' + image.ipAddress + '/' + item + '" style="max-width:150px;" onclick="resimsecildi(this)"/>' +
                                    '<div/>';
                                $('#fotograflar').append(fotodiv);
                            });
                        },
                        error: function () {
                        }
                    });
                },
                error: function () {
                }
            });
        }
    };
};
function resimsecildi(data) {
    var src = $(data).attr("src");
    var array = src.split("/");
    var id = array[3];

    var secilmisMi = $(data).prop("checked");
    if (secilmisMi) {
        $(data).attr('checked', 'unchecked');
    }
    else {
        $(data).attr('checked', 'checked');
    }
};
function save_image() {
    var FormNo = $("#drpFormNo option:selected").text();
    var Aciklama = $("#mesajtextarea").val().trim();
    var Kategori = $("#turselect").val().trim();
    console.log("formno:" + FormNo + "  aciklama:" + Aciklama + "  kategori:" + Kategori);
    if (FormNo.length != 10) {
        ScreenMessage("error", "Form No", "Lütfen form numarasını seçiniz.");
    }
    else if (Kategori == "") {
        ScreenMessage("error", "Kategori", "Lütfen kategori seçiniz.");
    }
    else if (Aciklama == "") {
        ScreenMessage("error", "Açıklama", "Lütfen bir açıklama seçiniz.");
    }
    else {
        var Checkedcheckbox = "";
        $.each($("input[name='fotocheckbox']:checked"), function () {
            Checkedcheckbox += $(this).val() + ',';
        });

        console.log(Checkedcheckbox);
        if (Checkedcheckbox.length > 0) {
            $.ajax({
                type: "POST",
                url: "/Picture/SaveImage",
                data: { 'Checkedcheckbox': Checkedcheckbox, 'FormNo': FormNo, 'Aciklama': Aciklama, 'Kategori': Kategori },
                dataType: "json",
                success: function (message) {
                    ScreenMessage("success", "İşlem Başarılı", message);
                },
                error: function () {
                }
            });

        }
        else {
            ScreenMessage("error", "Hata Oluştu", "Lütfen en az bir adet resim seçiniz");
        }
    }
};
function kamerachanged() {
    $("#fileuploadbutton").css("display", "none");
    $("#fotograflardiv").css("display", "block");
    $("#dosyagonderbuttondiv").css("display", "none");
    $("#kamerakaydetbuttondiv").css("display", "block");
};
function filechanged() {
    $("#fileuploadbutton").css("display", "block");
    $("#fotograflardiv").css("display", "none");
    $("#dosyagonderbuttondiv").css("display", "block");
    $("#kamerakaydetbuttondiv").css("display", "none");
};
$("#dosyalarikaydetbutton").click(function () {
    var FormNo = $("#drpFormNo option:selected").text();
    var Aciklama = $("#mesajtextarea").val().trim();
    var Kategori = $("#turselect").val().trim();
    console.log("formno:" + FormNo + "  aciklama:" + Aciklama + "  kategori:" + Kategori);
    if (FormNo.length != 10) {
        ScreenMessage("error", "Form No", "Lütfen form numarasını seçiniz.");
    }
    else if (Kategori == "") {
        ScreenMessage("error", "Kategori", "Lütfen kategori seçiniz.");
    }
    else if (Aciklama == "") {
        ScreenMessage("error", "Açıklama", "Lütfen bir açıklama seçiniz.");
    }
    else {
        //FormData object
        var formdata = new FormData();
        var fileInput = document.getElementById('dosyayukle');
        //alert(fileInput.files.length);
        //Iterating through each files selected in fileInput
        for (var i = 0; i < fileInput.files.length; i++) {
            //Appending each file to FormData object
            formdata.append(fileInput.files[i].name, fileInput.files[i]);
        }
        formdata.append("FormNo", FormNo);
        formdata.append("Aciklama", Aciklama);
        formdata.append("Kategori", Kategori);
        //Creating an XMLHttpRequest and sending
        var xhr = new XMLHttpRequest();
        xhr.open('POST', '/Picture/Upload');
        xhr.send(formdata);
        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                ScreenMessage("success", "İşlem Başarılı", xhr.responseText);
                $('#fotograflar').empty();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", xhr.responseText);
            }
        }
        return false;
    }
});