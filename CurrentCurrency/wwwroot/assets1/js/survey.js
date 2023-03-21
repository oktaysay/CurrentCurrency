/*const alertify = require("../../design/00_sistem/16_alertify");*/

survey = function () {

    return {

        init: function () {
            survey.refresh();
        },

        fillPersonListDropdown : function(comId) {
        var data = comId != null && comId != undefined ? comId : $("#drpCompany option:selected").val();
        $.ajax({
            url: "/Management/Survey/GetCustomerInfo",
            type: "POST",
            data: { companyId: data },
            dataType: "json",
            beforeSend: function () {
                $("#drpCustomerList").empty();
            }
        }).done(function (data) {
            var selectedNames = [];
            $.each(data, function (i, state) {

                $('#drpCustomerList').append('<option value="' + state.CustomerId + '">' + state.CustomerId + "| " + state.CustomerName + '</option>');

                if ($('#hdnCustomers').val().indexOf(',') > -1) {
                    $.each($('#hdnCustomers').val().split(','), function (index, val) {

                        if (val.split('|')[0] == state.CustomerId && val.split('| ')[1] == state.CustomerName) {
                            selectedNames.push(state.CustomerId);
                        }
                    });
                }
                else {

                    if ($('#hdnCustomers').val().split('|')[0] == state.CustomerId && $('#hdnCustomers').val().split('| ')[1] == state.CustomerName) {
                        selectedNames.push(state.CustomerId);
                    }
                }

            });

            $('#drpCustomerList').val(selectedNames).trigger('chosen:updated');
            $("#drpCustomerList").trigger("chosen:updated");
            $("#drpCustomerList").trigger("liszt:updated");


        });
        },
        addSurveys : function(element) {

        var postData = $("#frmSurvey").toObject();
        var nameList = [];

        $.each($('#drpCustomerList option:selected'), function (index, val) {
            nameList.push(val.text);

        });
        postData.DelaerCodes = nameList;

        $.ajax({
            url: "/Management/Survey/Store",
            type: "POST",
            data: JSON.stringify(postData),
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (data, textStatus, jqXHR) {
                if (data.Succeed) {
                    alertify.success(data.Message);
                    window.location = '/Management/Survey';
                }
                else {
                    $('#btnSaveSurvey').prop('disabled', false);
                    alertify.error(data.Message);
                }
            },
            error: function (data, textStatus, errorThrown) {
                $('#btnSaveSurvey').prop('disabled', false);
                alertify.error(data.Message);
            }

        }).done(function () {
            survey.refresh();
        });
        },
        refresh: function () {
        $.ajax({
            url: "/Management/Survey/Index",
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
        redirectReport: function () {
            window.location = '/Management/Survey/Report/'+$('#hdnSurveyId').val();
        },
        redirectQues: function () {
            window.location = '/Management/Survey/Answer/' + $('#hdnSurveyId').val();
        }
    };

}();

$(document).ready(function () {

    $("#drpCompany").change(function () {

        survey.fillPersonListDropdown();
    });

    $(".chosen-select").chosen({
        no_results_text: "Kayıt bulunamadı",
    });

    $('#drpCustomerList').attr('data-placeholder', 'Seçiniz').trigger("chosen:updated");


    if ($('#hdnCompany').val() != '' && $('#hdnCompany').val() != undefined) {
        survey.fillPersonListDropdown($('#hdnCompany').val());
    }
    /*Url_ReportView = Url_ReportView.replace("var_IdList", var_RequestNoList).replace("var_SurveyId", var_SurveyId);*/

    $('aReport').attr('href','/Management/Survey/Report/1');

});


