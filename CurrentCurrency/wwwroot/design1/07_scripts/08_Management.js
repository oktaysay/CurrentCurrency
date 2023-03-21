Management = function () {
    return {
        General: function () {
            var activeModuls = $.fn.getModulName();
            var activeActions = $.fn.getActionName();
            if (activeActions === "Detail") {
                activeActions = "Index";
            }
            $("#profilemenus").find("li").each(function () {
                if (($(this).attr("data-moduls") === activeModuls) && ($(this).attr("data-actions") === activeActions)) {
                    $(this).addClass("active");
                }
            });
            $("body").delegate(".deleteclick", "click", function () {
                $(this).parent().parent().parent("tr").addClass("deleteprocess");
            });
        },
        Gallery: function () {
            $("body").delegate(".removeContent", "click", function () {
                var clickButton = $(this);
                var Url, GalleryId, ContentId;
                Url = clickButton.attr("data-ContentUrl");
                ContentId = clickButton.attr("data-ContentId");
                $.post(Url_FileDelete, {
                    ContentId: ContentId,
                    ContentUrl: Url,
                }, function (d) {
                    if (d === true) {
                        clickButton.parents("tr").remove();
                    }
                });
            });

            if ($("#fileupload").length > 0) {
                var file = $("#fileupload");
                var d = JSON.parse(file.attr("data-form-data"));

                if (d.GalleryId > 0) {
                    $.post(Url_FileList, { GalleryId: d.GalleryId }, function (data) {
                        $("#burayakoy tbody").html(tmpl("template-download", data));
                    });
                }
                $('#fileupload').fileupload({
                    xhrFields: { withCredentials: true },
                    autoUpload: false,
                    url: Url_FileUpload,
                    stop: function () {
                        var d = JSON.parse($(this).attr("data-form-data"));
                        alertify.alert("Yükleme Tamamlandı");
                        $.post(Url_FileList, { GalleryId: d.GalleryId }, function (data) {
                            $("#burayakoy tbody").html(tmpl("template-download", data));
                        });
                    }

                });

                $('#fileupload').bind('fileuploadsubmit', function (e, data) {
                    data.formData = JSON.parse($(this).attr("data-form-data"));
                });
                $('#fileupload').on('fileuploadprocessstart', function () {
                    App.blockUI({
                        boxed: true
                    });
                }).on('fileuploadprocessstop', function () {
                    alertify.alert("Yüklemeyi başlatabilirsiniz");
                    App.unblockUI();
                });
            }
        },
        Survey: function () {
            $("body").delegate(".answerselect", "click", function () {
                var btnAnswerSelect = $(this);
                var Ajax_Answer = $.fn.ajaxprocess(Url_AnswerDetail, { AnswerId: btnAnswerSelect.attr("data-id"), SurveyId: var_SurveyId });
                $("#answerpopup").html(Ajax_Answer);
                $("#answerpopup").modal({ backdrop: "static" });
            });
            $("body").delegate("#btnNewAnswer", "click", function () {
                var btnAnswerSelect = $(this);
                var Ajax_Answer = $.fn.ajaxprocess(Url_AnswerDetail, { AnswerId: 0, SurveyId: var_SurveyId });
                $("#answerpopup").html(Ajax_Answer);
                $("#answerpopup").modal({ backdrop: "static" });
            });
            $('#answerpopup').on('hidden.bs.modal', function () {
                if (var_dataChange=== true) {
                    window.location.reload();
                }
            })
            

         /*   var Table = $("#tblAnswer tbody");
            var SurveyId = $("#SurveyId").val();

            $.fn.optionProcess = function (OptionId, OptionAnswerId, OptionTitle, OptionStatus, Process) {
                var btnProcess = $(this);
                var AnswerOption = new Object();
                var NewOptionStatus = OptionStatus === 1 ? 0 : 1;
                AnswerOption["SurveyId"] = SurveyId;
                AnswerOption["SurveyOptionId"] = OptionId;
                AnswerOption["SurveyAnswerId"] = OptionAnswerId;
                AnswerOption["Title"] = OptionTitle;
                AnswerOption["Status"] = Process === "StatusChange" ? NewOptionStatus : OptionStatus;

                var OptionType = Process === "StatusChange" ? "Update" : Process;
                var Ajax_Option = $.fn.ajaxprocess(Url_Option, { model: AnswerOption, Type: OptionType });
                if (Ajax_Option.Status) {
                    if (OptionType === "Insert") {
                        AnswerOption.SurveyOptionId = Ajax_Option.Id;
                        var OptionRow = "<a href='#' class='pull-left col-md-12 optionselect' " +
                        "data-status='" + AnswerOption.Status + "' " +
                        "data-answerid='" + AnswerOption.SurveyAnswerId + "' " +
                        "data-optionid='" + AnswerOption.SurveyOptionId + "' " +
                        "data-title='" + AnswerOption.Title + "' >" +
                        AnswerOption.Title+"</a>";
                        btnProcess.parents("tr").find(".option").append(OptionRow);
                    } else if (OptionType === "Update") {
                        AnswerOption.SurveyOptionId === Ajax_Option.Id;
                        btnProcess.parents("tr").find(".option").find("a").each(function () {
                            if ($(this).attr("data-optionid") === AnswerOption.SurveyOptionId) {
                                $(this).attr("data-status", AnswerOption.Status);
                                $(this).attr("data-title", AnswerOption.Title);
                                $(this).html(AnswerOption.Title);
                            }
                        });
                    }
                }
            }

            $.fn.answerListReload = function () {
                var Ajax_AnswerList = $.fn.ajaxprocess(Url_AnswerList, { SurveyId: SurveyId });
                for (var i = 0; i < Ajax_AnswerList.length; i++) {
                    var A = Ajax_AnswerList[i];
                    addRow(rowTemplate(A, "add"));
                }
            }

            $.fn.answerListReload();
            /*
            $("body").delegate(".answerremove", "click", function () {
                var buttonClick = $(this);
                var activeStatus = $(this).parents("tr").find(".status").text();
                var requestMessage = activeStatus === "Aktif" ? "Bu soruyu pasif yapmak istediğinizden emin misiniz?" : "Bu soruyu aktif yapmak istediğinizden emin misin?"
                alertify.confirm(requestMessage, function () {
                        var AnswerProcess = new Object;
                        AnswerProcess["SurveyAnswerId"] = buttonClick.attr("data-id");
                        var Ajax_Answer = $.fn.ajaxprocess(Url_Answer, { model: AnswerProcess, Type: "StatusChange" });
                        if (Ajax_Answer.Status) {
                            changeStatus(AnswerProcess.SurveyAnswerId);
                    }
                }, function () { });
            });

            $("body").delegate(".optionadd", "click", function () {
                var btnOptionAdd = $(this);
                bootbox.dialog({
                    message: "<input type='text' name='OptionTitle' id='OptionTitle' class='form-control'>" +
                            "<input type='hidden' name='OptionAnswerId' id='OptionAnswerId' value='" + btnOptionAdd.attr("data-answerid") + "'>" +
                            "<input type='hidden' name='OptionId' id='OptionId' value='0'>" +
                            "<input type='hidden' name='OptionStatus' id='OptionStatus' value='1'>",
                    title: "Belirlemek istediğiniz seçeneği giriniz",
                    buttons: {
                        save: {
                            label: "Kaydet",
                            className: "btn-primary",
                            callback: function () {
                                btnOptionAdd.optionProcess($("#OptionId").val(),
                                                            $("#OptionAnswerId").val(),
                                                            $("#OptionTitle").val(),
                                                            $("#OptionStatus").val(),
                                                            $("#OptionId").val() !== "0" ? "Update" : "Insert");
                            }
                        },
                        cancel: {
                            label: "Vazgeç",
                            className: "btn-primary",
                            callback: function () {
                            }
                        },
                    }
                });
            });

            $("#btnAnswer").click(function () {
                var AnswerProcess = new Object;
                AnswerProcess["SurveyAnswerId"] = $("#AnswerId").val();
                AnswerProcess["AnswerType"] = $("#AnswerType").val();
                AnswerProcess["Title"] = $("#Title").val();
                AnswerProcess["SurveyId"] = $("#SurveyId").val();
                AnswerProcess["Status"] = "Aktif";
                var Type = AnswerProcess.SurveyOptionId > 0 ? "Update" : "Insert";
                var Ajax_Answer = $.fn.ajaxprocess(Url_Answer, { model: AnswerProcess, Type: Type });
                if (Ajax_Answer.Status) {
                    AnswerProcess["SurveyAnswerId"] = Ajax_Answer.Id;
                    $("#Title").val("");
                    $("#AnwerId").val("0")
                    if (Type === "Insert") {
                        ;
                        addRow(rowTemplate(AnswerProcess, "add"));
                    } else if (Type === "Update") {
                        setRow(AnswerProcess.SurveyAnswerId, rowTemplate(AnswerProcess, "Change"));
                    }
                }
            });

            $("body").delegate(".optionselect", "click", function () {
                var btnOptionSelect = $(this);
                bootbox.dialog({
                    message: "<input type='text' name='OptionTitle' id='OptionTitle' class='form-control' value='" + btnOptionSelect.attr("data-title") + "'>" +
                            "<input type='hidden' name='OptionAnswerId' id='OptionAnswerId' value='" + btnOptionSelect.attr("data-answerid") + "'>" +
                            "<input type='hidden' name='OptionStatus' id='OptionStatus' value='" + btnOptionSelect.attr("data-status") + "'>" +
                            "<input type='hidden' name='OptionId' id='OptionId' value='" + btnOptionSelect.attr("data-optionid") + "'>",
                    title: "Belirlemek istediğiniz seçeneği giriniz",
                    buttons: {
                        delete: {
                            label: "Sil",
                            className: "btn-warning",
                            callback: function () {
                                btnOptionSelect.optionProcess($("#OptionId").val(),
                                                                $("#OptionAnswerId").val(),
                                                                $("#OptionTitle").val(),
                                                                $("#OptionStatus").val(),
                                                                "Remove");
                            }
                        },
                        save: {
                            label: "Kaydet",
                            className: "btn-primary",
                            callback: function () {
                                btnOptionSelect.optionProcess($("#OptionId").val(),
                                                                $("#OptionAnswerId").val(),
                                                                $("#OptionTitle").val(),
                                                                $("#OptionStatus").val(),
                                                                $("#OptionId").val() !== "0" ? "Update" : "Insert");
                            }
                        },
                        cancel: {
                            label: "Vazgeç",
                            className: "btn-primary",
                            callback: function () {
                            }
                        },
                    }
                });
            });
            function addRow(row) {
                Table.append(row);
            }

            function setRow(id, row) {
                Table.find("tr").each(function () {
                    if ($(this).attr("data-id") === Id) {
                        $(this).html(row);
                    }
                });
            }

            function changeStatus(id) {
                Table.find("tr").each(function () {
                    if ($(this).attr("data-id") === id && $(this).find(".status").text() === "Aktif") {
                        $(this).find(".status").text("Pasif");
                    } else if ($(this).attr("data-id") === id && $(this).find(".status").text() === "Pasif") {
                        $(this).find(".status").text("Aktif");
                    }
                });
            }

            function getStatus(id) {
                Table.find("tr").each(function () {
                    if ($(this).attr("data-id") === id) {
                        return $(this).find(".status").text();
                    }
                });
            }

            function rowTemplate(A, type) {
                var optionTemplate = "";
                $.each(A.OptionList, function (idx, o) {
                    var s = o.Status === "Aktif" ? 1 : 0;
                    optionTemplate += "<a href='#' class='optionselect' " +
                        "data-status='" + s + "' " +
                        "data-answerid='" + A.SurveyAnswerId + "' " +
                        "data-optionid='" + o.SurveyOptionId + "' " +
                        "data-title='" + o.Title + "' >" +
                        o.Title+"</a>";
                });
                var template = "<td>" + (A.AnswerType === "checkbox" ? "Çok seçmeli" : "Tek seçmeli") + "</td>" +
                                    "<td>" + A.Title + "</td>" +
                                    "<td class='option'>" + optionTemplate + "</td>" +
                                    "<td class='process'>" +
                                        "<button class='btn yellow btn-xs optionadd' type='button' data-answerid='" + A.SurveyAnswerId + "'>Seçenek Ekle</button>" +
                                        "<button class='btn red btn-xs answerremove' type='button' data-id='" + A.SurveyAnswerId + "'>Düzelt</button>" +
                                    "</td>";
                if (type !== "Change") {
                    template = "<tr data-id='" + A.SurveyAnswerId + "' >" + template + "</tr>";
                }
                return template;
            }*/
        },
        Training: function () {
            var Ajax_Process = null;
            $("body").delegate("#MeetingRoomId", "change", function () {
                var selectedText = $(this).find("option:selected").text();
                $("#Location").val(selectedText);
            });

            $("body").delegate(".userprocess", "click", function () {
                var HtmlContent = $.fn.ajaxprocess(Url_TrainingPartUserList, { Id: $(this).attr("data-id") });
                var Dynamic = '<div id="userselectpopup" class="modal fade" role="dialog" aria-hidden="true">' + HtmlContent + '</div>';
                $(Dynamic).modal();
            });
            $("body").delegate(".addAllInvite", "click", function () {
                var TraninPartId = $(this).attr("data-id");
                Ajax_Process = $.fn.ajaxprocess(Url_TrainingMeetingProcess, { TrainingPartId: TraninPartId });
                alertify.alert(Ajax_Process.Content);
                Ajax_Process = null;
            });
            $("body").delegate(".selectpart", "click", function () {
                var Ajax_PartDetail = $.fn.ajaxprocess(Url_PartDetail, {
                    Id: $(this).attr("data-id"),
                    MasterId: $(this).attr("data-masterid")
                });
                $("#SubDetailOutput").html(Ajax_PartDetail);
            });
            $("body").delegate(".newpart", "click", function () {
                event.preventDefault();
                var Ajax_PartDetail = $.fn.ajaxprocess(Url_PartDetail, { Id: 0, MasterId: var_Id });
                $("#SubDetailOutput").html(Ajax_PartDetail);
            });
        },
        TrainingUserProcess: function () {
            $("body").delegate(".removeList", "click", function () {
                var var_username = $(this).attr("data-username");
                var html_userlistrow = $(this).parents("tr");
                alertify.confirm("Seçili kullanıcıyı bu eğitimden çıkartmak istediğinizden emin misiniz?", function () {
                    Ajax_Process = $.fn.ajaxprocess(Url_TrainingPartUser, { TrainingPartId: TrainingPartId, Username: var_username, Process: "RemoveList" });
                    if (Ajax_Process.Status) {
                        html_userlistrow.remove();
                    }
                    alertify.alert(Ajax_Process.Content);
                    Ajax_Process = null;
                }, function () { });
            });
            if ($(".addList").length) {
                $(".addList").click(function () {
                    var username = $(".trainingAttende").val();
                    if (username === "") {
                        alertify.alert("Katılımcı seçmediniz");
                        return false;
                    }
                    Ajax_Process = $.fn.ajaxprocess(Url_TrainingPartUser, { TrainingPartId: TrainingPartId, Username: username, Process: "AddList" });
                    if (Ajax_Process.Status) {
                        $("#userListTable").append("<tr><td>" + $(".trainingAttende").text().split('-')[0] + "</td><td>Davet Gönderilmedi</td><td><button type='button' class='btn btn-xs red removeList' data-username='" + username + "'>Kaldır</button></td></tr>")
                    }
                    alertify.alert(Ajax_Process.Content);
                    Ajax_Process = null;
                });
            }

            $.fn.select2.defaults.set("theme", "bootstrap");
            $.fn.modal.Constructor.prototype.enforceFocus = function () { };
            if ($(".trainingAttende").length) {
                $(".trainingAttende").select2({
                    language: 'tr',
                    id: function (obj) {
                        return obj.EMailAddress;
                    },
                    minimumInputLength: 3,
                    width: "off",
                    ajax: {
                        url: Url_UserSearch,
                        dataType: 'json',
                        type: "POST",
                        delay: 250,
                        data: function (params) {
                            return {
                                q: params.term,
                                page: params.page
                            };
                        },
                        processResults: function (data, page) {
                            var select2Data = $.map(data, function (obj) {
                                obj.id = obj.EMailAddress;
                                obj.text = obj.DisplayName + ' - ' + obj.JobTitle + ' - ' + obj.CompanyId;
                                return obj;
                            });
                            return {
                                results: select2Data
                            };
                        },
                        cache: true
                    },
                    escapeMarkup: function (markup) {
                        return markup;
                    }
                });
            }
        },
        ExpensesApproveLinkIndex: function () {
        },
        ExpensesApproveLink: function () {
            loadList();
            function numberWithCommas(x) {
                return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            }
            $("#btnSaveApproveLink").click(function () {
                var approveLink = new Object();
                approveLink["ExpensesApproveLinkId"] = $(".detailrow").attr("data-id");
                approveLink["StepNo"] = $(".detailrow").find("#StepNo").val();
                approveLink["PosCode"] = $(".detailrow").find("#PosCode").val();
                approveLink["MinAmount"] = $(".detailrow").find("#MinAmount").val();
                approveLink["MaxAmount"] = $(".detailrow").find("#MaxAmount").val();
                approveLink["CompanyId"] = $(".detailrow").find("#CompanyId").val();
                approveLink["CodeB"] = $(".detailrow").find("#CodeB").val();
                var isExistItem = true;
                if (approveLink.ExpensesApproveLinkId === 0) {
                    isExistItem = isExist(approveLink.StepNo, approveLink.PosCode, approveLink.CodeB);
                }
                if (isExistItem) {
                    var Ajax_ApproveLink = $.fn.ajaxprocess(Url_ExpensesApproveLinkProcess, { Model: approveLink });
                    if (Ajax_ApproveLink.Status === true) {
                        approveLink["ExpensesApproveLinkId"] = Ajax_ApproveLink.Id;
                        $(".detailrow").attr("data-id", "0");
                        $(".detailrow").find("#StepNo").val("");
                        $(".detailrow").find("#PosCode").val();
                        $(".detailrow").find("#CompanyId").val();
                        $(".detailrow").find("#MaxAmount").val("0");
                        $(".detailrow").find("#MinAmount").val("0");
                        loadList();
                    }
                    alertify.alert(Ajax_ApproveLink.Content);
                }
            });

            $("#btnCancelApproveLink").click(function () {
                $(".detailrow").attr("data-id", "0");
                $(".detailrow").find("#StepNo").val("");
                $(".detailrow").find("#PosCode").val();
                $(".detailrow").find("#MaxAmount").val("0");
                $(".detailrow").find("#MinAmount").val("0");
            });

            $("body").delegate(".deleteclick", "click", function () {
                var Id = $(this).attr("data-id");
                var Ajax_RemoveRow = $.fn.ajaxprocess(Url_ExpensesApproveLinkRemove, { Id: Id });
                if (Ajax_RemoveRow.Status === true) {
                    loadList();
                }
                alertify.alert(Ajax_RemoveRow.Content);
            });

            $("body").delegate(".detailpin", "click", function () {
                var Id = $(this).attr("data-id");
                var Ajax_GetRow = $.fn.ajaxprocess(Url_ExpensesApproveLinkData, { Id: Id });
                $(".detailrow").attr("data-id", Ajax_GetRow.ExpensesApproveLinkId);
                $(".detailrow").find("#StepNo").val(Ajax_GetRow.StepNo);
                $(".detailrow").find("#PosCode").val(Ajax_GetRow.PosCode);
                $(".detailrow").find("#PosCode").selectpicker("render");
                $(".detailrow").find("#MaxAmount").val(Ajax_GetRow.MaxAmount);
                $(".detailrow").find("#MinAmount").val(Ajax_GetRow.MinAmount);
            });

            function loadList() {
                var Ajax_ExpensesApproveList = $.fn.ajaxprocess(Url_ExpensesApproveLinkList, { Id: var_Id });
                $("#tblApproveLink tbody").html('');
                $.each(Ajax_ExpensesApproveList, function (c, a) {
                    $("#tblApproveLink tbody").append('<tr data-id="' + a.ExpensesApproveLinkId + '"><td class="status">' + a.StepNo + ' </td>'
                        + '<td>' + a.PositionName + '</td>'
                        + '<td class="text-right">' + numberWithCommas(a.MinAmount.toFixed(2).replace(".", ",")) + '</td><td class="text-right">' + numberWithCommas(a.MaxAmount.toFixed(2).replace(".", ",")) + '</td>'
                        + '<td style="padding:0px;">'
                        + '<button type="button" class="btn blue btn-xs detailpin margin-right-10" style="margin-left:10px;" data-id="' + a.ExpensesApproveLinkId + '"><i class="icon-pin"></i> Düzelt</button>'
                        + '<button type="button" class="btn red btn-xs deleteclick" data-id="' + a.ExpensesApproveLinkId + '"><i class="icon-trash"></i> Sil</button>'
                        + '</td></tr>');
                });
            }

            function isExist(stepNo, posCode, codeB) {
                var Ajax_StepNoExist = $.fn.ajaxprocess(Url_ExpensesApproveLinkStepCheck, { StepNo: stepNo, CodeB: codeB, PosCode: posCode });
                if (Ajax_StepNoExist.Status === true) {
                    return true;
                } else {
                    alertify.alert(Ajax_StepNoExist.Content);
                    return false;
                }
            }
        },
        Permission: function () {
            $("body").delegate(".permissionState", "click", function () {
                var pendingCount = $("#tblApprovePermission tbody").find("tr").length;
                var trRow = $(this).parents("tr");
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-process");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = "";
                var var_Message = "İzni " + (dboState.State === "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_StateChange = $.fn.ajaxprocess(Url_PermissionState, { Params: dboState });
                    if (Ajax_StateChange.Status) {
                        $("#form0").submit();
                        alertify.alert(Ajax_StateChange.Content);
                    } else {
                        alertify.alert(Ajax_StateChange.Content);
                    }
                }, function () { });
            });
        },
        Ldap: function () {
            $(".contactSync").click(function () {
                var element = $(this);
                var dataUrl = element.attr("data-url");
                alertify.confirm("İntranet kişilerini güncellemek istediğinzden emin misiniz?", function () {
                    var Ajax_Contact = $.fn.ajaxprocess(dataUrl, {});
                    if (Ajax_Contact.Status) {
                        alertify.success(Ajax_StateChange.Content);
                    } else {
                        alertify.alert(Ajax_StateChange.Content);
                    }
                }, function () { });
            });

            $(".folderSync").click(function () {
                var element = $(this);
                var dataUrl = element.attr("data-url");
                alertify.confirm("İntranet ortak klasörlerini güncellemek istediğinzden emin misiniz?", function () {
                    var Ajax_Contact = $.fn.ajaxprocess(dataUrl, {});
                    if (Ajax_Contact.Status) {
                        alertify.success(Ajax_StateChange.Content);
                    } else {
                        alertify.alert(Ajax_StateChange.Content);
                    }
                }, function () { });
            });
        },
        VehicleTracking: function () {
            $('#LeaveTime').timepicker({
                autoclose: true,
                minuteStep: 10,
                showSeconds: false,
                showMeridian: false
            });
            $('#ReturnTime').timepicker({
                autoclose: true,
                minuteStep: 10,
                showSeconds: false,
                showMeridian: false
            });

            $('#LeaveDay').datepicker({
                autoclose: true, 
                format: 'dd.mm.yyyy',
                language: "tr",

            });

            $('#ReturnDay').datepicker({
                autoclose: true,
                format: 'dd.mm.yyyy',
                language: "tr"
            });


            $('#LeaveDay1').datetimepicker();
            $('#ReturnDay1').datetimepicker();

            $("#LeaveDay1").on("dp.change", function (e) {
                $('#LeaveDate').val($('#LeaveDay2').val());
            });
            $("#ReturnDay1").on("dp.change", function (e) {
                $('#ReturnDate').val($('#ReturnDay2').val());
            });

            $('#LeaveTime').timepicker().on('changeTime.timepicker', function (e) {
                $('#LeaveDate').val($('#LeaveDay').val() + " " + $('#LeaveTime').val());
            });
            $('#ReturnTime').timepicker().on('changeTime.timepicker', function (e) {
                $('#ReturnDate').val($('#ReturnDay').val() + " " + $('#ReturnTime').val());
            });
            $('#LeaveDay').change(function () {
                $('#LeaveDate').val($('#LeaveDay').val() + " " + $('#LeaveTime').val());
            });
            $('#ReturnDay').change(function () {
                $('#ReturnDate').val($('#ReturnDay').val() + " " + $('#ReturnTime').val());
            });
        }
    };
}();