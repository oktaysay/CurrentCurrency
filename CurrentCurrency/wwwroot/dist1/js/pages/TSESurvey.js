"use strict";

function LoadSurvey(Years, FormNo, isUpdate) {
    LoadPartial('anket', '~/Views/General/Partial/_TseSurvey.cshtml');
    if (Years == '' && FormNo == '') {
        var Years = document.getElementsByName('hdnYears').value;
        var FormNo = document.getElementsByName('hdnFormNo').value;
    }
    $.ajax({
        url: '../General/LoadSurveyHead',
        type: "POST",
        data: { 'Years': Years, 'FormNo': FormNo },
        success: function (result) {
            if (result.Success) {
                $('#newTseSurvey').addClass('d-none');
                document.getElementsByName('hdnYears').value = Years;
                document.getElementsByName('hdnFormNo').value = FormNo;
                document.getElementsByName('hdnHeadId').value = result.Data.Id;
                document.getElementById('spnImei').innerHTML = result.Data.ImeiNo;
                if (result.BarcodeImage != '') {
                    $('#imgQr').attr('src', result.BarcodeImage);
                    $('#divimgQr').removeClass('d-none');
                }
                LoadSurveyDetail(isUpdate);
            }
            else {
                $('#newTseSurvey').removeClass('d-none');
                $('#tseSurvey').addClass('d-none');
                $('#divimgQr').addClass('d-none');
            }
        },
        error: function (result) {
            ScreenMessage("error", "Hata Oluştu", result);
            $("#anket").html("");
        }
    });
}

function LoadSurveyDetail(isUpdate) {
    var Id = document.getElementsByName('hdnHeadId').value;
    if (Id) {
        $.ajax({
            url: '../General/LoadSurveyDetail',
            type: "POST",
            data: { 'HeadId': Id },
            success: function (result) {
                if (result.Success) {
                    $('#tseSurvey').removeClass('d-none');
                    for (var i = 1; i < result.Data.length; i++) {
                        var questionId = result.Data[i]['QuestionId'];
                        if (questionId != 'q36' && questionId != 'q37') {
                            document.getElementById(questionId + 'QuestionName').innerHTML = result.Data[i]['QuestionName'];
                            document.getElementById(questionId + 'CheckControl').checked = result.Data[i]['CheckControl'];
                            document.getElementById(questionId + 'ProcessDone').value = result.Data[i]['ProcessDone'];
                            document.getElementById(questionId + 'ChangedPart').value = result.Data[i]['ChangedPart'];
                            document.getElementById(questionId + 'IsOriginal').checked = result.Data[i]['IsOriginal'];
                            document.getElementById(questionId + 'IsNew').checked = result.Data[i]['IsNew'];
                        }
                        else {
                            document.getElementById(questionId + 'QuestionName').innerHTML = result.Data[i]['QuestionName'];
                            document.getElementById(questionId + 'ProcessDone').value = result.Data[i]['ProcessDone'];
                        }
                    }
                    if (isUpdate == true) {
                        for (var i = 1; i < 41; i++) {
                            if (i != 36 || i != 37) {
                                $('#q' + i + 'QuestionName').attr('readonly', false);
                                $('#q' + i + 'CheckControl').attr('disabled', false);
                                $('#q' + i + 'ProcessDone').attr('readonly', false);
                                $('#q' + i + 'ChangedPart').attr('readonly', false);
                                $('#q' + i + 'IsOriginal').attr('disabled', false);
                                $('#q' + i + 'IsNew').attr('disabled', false)
                            }
                            else {
                                $('#q' + i + 'QuestionName').attr('readonly', false);
                                $('#q' + i + 'ProcessDone').attr('readonly', false);
                            }
                        }
                        $('#btnSaveModify').removeClass('d-none');
                        $('#btnCnclSurveyDetail').removeClass('d-none');
                    }
                    else {
                        $('#tseSignature').removeClass('d-none');
                        $('#btnModSurveyDetail').removeClass('d-none');
                        $('#btnPrntSurveyDetail').removeClass('d-none');
                    }
                }
                else {
                    $('#tseSurvey').removeClass('d-none');
                    for (var i = 1; i < 41; i++) {
                        if (i != 36 || i != 37) {
                            $('#q' + i + 'QuestionName').attr('readonly', false);
                            $('#q' + i + 'CheckControl').attr('disabled', false);
                            $('#q' + i + 'ProcessDone').attr('readonly', false);
                            $('#q' + i + 'ChangedPart').attr('readonly', false);
                            $('#q' + i + 'IsOriginal').attr('disabled', false);
                            $('#q' + i + 'IsNew').attr('disabled', false)
                        }
                        else {
                            $('#q' + i + 'QuestionName').attr('readonly', false);
                            $('#q' + i + 'ProcessDone').attr('readonly', false);
                        }
                    }
                    $('#btnNewSurveyDetail').removeClass('d-none');
                    $('#btnCnclSurveyDetail').removeClass('d-none');
                }
            },
            error: function (result) {
                ScreenMessage("error", "Hata Oluştu", result.Message);
                $("#anket").html("");
            }
        });
    }
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Anket Bilgisi Bulunamadı');
    }
}


function AddSurveyHead() {
    var headData = {
        Years: $('#qYears').val().trim(),
        FormNo: $('#drpFormNo :selected').text(),
        ImeiNo: $('#qImeiNo').val().trim(),
        TeknisyenKodu: $('#qTeknisyenKodu').val().trim(),
        Objid: $('#drpFormNo').val().trim()
    };
    $.ajax({
        url: '/General/InsertSurveyHead',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(headData),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadSurvey(result.ReturnId.Years, result.ReturnId.FormNo);
                //$('#newTseSurvey').addClass('d-none');
                //document.getElementsByName('hdnHeadId').value = result.ReturnId;
                //LoadSurveyDetail();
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

function AddSurveyDetail() {
    var Years = document.getElementsByName('hdnYears').value;
    var FormNo = document.getElementsByName('hdnFormNo').value;
    var headId = document.getElementsByName('hdnHeadId').value;
    if (headId) {
        let surveyDetail = [];
        for (var i = 1; i < 41; i++) {
            if (i != 36 || i != 37) {
                var questionName = document.getElementById('q' + i + 'QuestionName').innerHTML;
                var checkControl = $('#q' + i + 'CheckControl').is(":checked") == null ? false : $('#q' + i + 'CheckControl').is(":checked");
                var processDone = $('#q' + i + 'ProcessDone').val().trim();
                var changedPart = $('#q' + i + 'ChangedPart').val();
                var isOriginal = $('#q' + i + 'IsOriginal').is(":checked") == null ? false : $('#q' + i + 'IsOriginal').is(":checked");
                var isNew = $('#q' + i + 'IsNew').is(":checked") == null ? false : $('#q' + i + 'IsNew').is(":checked");
                var questionId = 'q' + i;
                surveyDetail.push({ Id: headId, QuestionName: questionName, QuestionId: questionId, CheckControl: checkControl, ProcessDone: processDone, ChangedPart: changedPart, IsOriginal: isOriginal, IsNew: isNew });
            }
            else {
                var questionName = document.getElementById('q' + i + 'QuestionName').innerHTML;
                var checkControl = null;
                var processDone = $('#q' + i + 'ProcessDone').val().trim();
                var changedPart = null;
                var isOriginal = null;
                var isNew = null;
                surveyDetail.push({ Id: headId, QuestionName: questionName, CheckControl: checkControl, ProcessDone: processDone, ChangedPart: changedPart, IsOriginal: isOriginal, IsNew: isNew });
            }
        }
        $.ajax({
            url: '/General/InsertSurveyDetail',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(surveyDetail),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);                    
                    LoadSurvey(Years, FormNo);
                    convertPdf(Years, FormNo);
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
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Anket Bilgisi Bulunamadı');
    }
}

function SaveSurveyDetail() {
    var Years = document.getElementsByName('hdnYears').value;
    var FormNo = document.getElementsByName('hdnFormNo').value;
    var headId = document.getElementsByName('hdnHeadId').value;
    if (headId) {
        let surveyDetail = [];
        for (var i = 1; i < 41; i++) {
            if (i != 36 || i != 37) {
                var questionName = document.getElementById('q' + i + 'QuestionName').innerHTML;
                var checkControl = $('#q' + i + 'CheckControl').is(":checked") == null ? false : $('#q' + i + 'CheckControl').is(":checked");
                var processDone = $('#q' + i + 'ProcessDone').val().trim();
                var changedPart = $('#q' + i + 'ChangedPart').val();
                var isOriginal = $('#q' + i + 'IsOriginal').is(":checked") == null ? false : $('#q' + i + 'IsOriginal').is(":checked");
                var isNew = $('#q' + i + 'IsNew').is(":checked") == null ? false : $('#q' + i + 'IsNew').is(":checked");
                var questionId = 'q' + i;
                surveyDetail.push({ Id: headId, QuestionName: questionName, QuestionId: questionId, CheckControl: checkControl, ProcessDone: processDone, ChangedPart: changedPart, IsOriginal: isOriginal, IsNew: isNew });
            }
            else {
                var questionName = document.getElementById('q' + i + 'QuestionName').innerHTML;
                var checkControl = null;
                var processDone = $('#q' + i + 'ProcessDone').val().trim();
                var changedPart = null;
                var isOriginal = null;
                var isNew = null;
                surveyDetail.push({ Id: headId, QuestionName: questionName, CheckControl: checkControl, ProcessDone: processDone, ChangedPart: changedPart, IsOriginal: isOriginal, IsNew: isNew });
            }
        }
        $.ajax({
            url: '/General/ModifySurveyDetail',
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(surveyDetail),
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    document.getElementsByName('hdnHeadId').value = headId;                    
                    LoadSurvey(Years, FormNo);
                    convertPdf(Years, FormNo);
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
    else {
        ScreenMessage('error', 'Hata Oluştu', 'Anket Bilgisi Bulunamadı');
    }
}

function ShowPdf() {
    var Years = document.getElementsByName('hdnYears').value;
    var FormNo = document.getElementsByName('hdnFormNo').value;
    window.open('/Home/PdfHtml?Years=' + Years + '&FormNo=' + FormNo, 'blank_');
}

function convertPdf(Years, FormNo) {
    window.open('/General/ConvertToPdf?Years=' + Years + '&FormNo=' + FormNo,'blank_');
}