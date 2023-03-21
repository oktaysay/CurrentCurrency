Intranet = function () {
    return {
        General: function () {
            $('#allsearch #allsearchitem').typeahead({
                menu: '<ul class="typeahead dropdown-menu"></ul>',
                item: '<li><a href="#"><div class="coverimage"></div><div class="info"><span id="title"></span><span id="spot"></span><span id="searchtag" style="display:none;"></span></div></a></li>',
                ajax: {
                    url: Url_AllSearch,
                    method: 'post',
                    triggerLength: 3,
                    valueField: 'SearchTag',
                    displayField: 'Title',
                    pictureField: 'CoverImageUrl',
                    spotField: 'ModulsTitle',
                    urlField: 'ContentUrl',
                    searchTagField: 'SearchTag'
                },
                onSelect: function (item) {
                    window.location = item.url.replace("@", "%40");
                }
            });

            $('.dropdown-inbox').on('show.bs.dropdown', function () {
                userSessionCheck();
                var Ajax_MessageList = $.fn.ajaxprocess(Url_MessageList);
                $(".messagelist").html(Ajax_MessageList);
            });

            function userSessionTimer() {
                var LoginRefresh = setTimeout(function () {
                    userSessionCheck();
                }, 6000);
            }
            function userSessionCheck() {
                var Ajax_LoginCheck = $.fn.ajaxprocess(Url_AuthControl, {});
                if (Ajax_LoginCheck.Status === false) {
                    alertify.alert(Ajax_LoginCheck.Content);
                    setTimeout(function () {
                        window.location.href = $("#logoutbutton").attr("href") + "?Reason=" + Ajax_LoginCheck.Content;
                    }, 1000);
                }
            }
            userSessionTimer();
        },
        MeetingRoom: function () {
            function sizeHandler() {
                if ($('#meetingrooms').parents(".portlet").width() <= 720) {
                    h = {
                        left: 'title, prev, next',
                        center: '',
                        right: 'today,month,agendaWeek,agendaDay'
                    };
                    defaultView = "agendaDay";
                } else {
                    h = {
                        left: 'title',
                        center: '',
                        right: 'prev,next,today,month,agendaWeek,agendaDay'
                    };
                    defaultView = "agendaWeek";
                }
            }
            var currentDay = new Date();
            var sDate = Date.parse(new Date(currentDay.getFullYear(), currentDay.getMonth(), currentDay.getDate(), 0, 0, 0, 0));
            var DetailisOpened = false;
            sizeHandler();
            $('#meetingrooms').fullCalendar({
                height: "auto",
                startParam: "start",
                endParam: "end",
                dateFormat: "DD.MM.YYYY",
                timeFormat: "H:mm",
                ignoreTimezone: false,
                timezone: "local",
                header: h,
                views: {
                    agendaWeek: { // name of view
                        titleFormat: "DD MMMM YYYY",
                        columnFormat: "ddd D",
                        allDaySlot: false
                    }
                },
                defaultView: defaultView,
                slotMinutes: 60,
                events: function (start, end, timezone, callback) {
                    $.ajax({
                        url: Url_MeetingRoom,
                        dataType: 'json',
                        type: "POST",
                        data: {
                            Params: { CalendarId: var_Id, Start: start.format("DD.MM.YYYY HH:mm"), End: end.format("DD.MM.YYYY HH:mm"), }
                        },
                        success: function (result) {
                            if (result !== null) {
                                for (i in result) {
                                    var calEvent = result[i];
                                    calEvent.start = new Date(parseInt(calEvent.start.replace("/Date(", "").replace(")/", ""), 10));
                                    calEvent.end = new Date(parseInt(calEvent.end.replace("/Date(", "").replace(")/", ""), 10));
                                    calEvent.title = calEvent.title
                                }
                            }
                            var calevents = result;
                            callback(calevents);
                        },
                        complete: function () {
                            App.unblockUI();
                        },
                        beforeSend: function () {
                            App.blockUI({
                                boxed: true
                            });
                        }
                    });
                },
                dayRender: function (date, element) {
                    var createEvents = false;
                    if (var_Id != 'AylikFaturalar' && var_Id != 'YillikAlimlar') {
                        createEvents = sDate <= Date.parse(date.format()) ? true : false;
                    } else {
                        createEvents = true;
                    }
                    element.bind('dblclick', function () {
                        if (!DetailisOpened) {
                            if (createEvents) {
                                var startDate = date.format("DD.MM.YYYY HH:SS")
                                var HtmlContent = $.fn.ajaxprocess(Url_GetMeetingDetail, { Params: { CalendarId: var_Id, AppointmentId: "", Start: startDate } });
                                $("#eventpopup").html(HtmlContent);
                                $("#eventpopup").modal({ backdrop: "static" });
                                DetailisOpened = true;
                                $("#eventpopup").on('hidden.bs.modal', function (e) {
                                    DetailisOpened = false;
                                    $('#meetingrooms').fullCalendar('refetchEvents');
                                });
                            } else {
                                alertify.alert("Geçmiş güne ait toplantı oluşturamazsınız");
                            }
                        }
                    });
                },
                eventClick: function (calEvent, jsEvent, view) {
                    if (!DetailisOpened) {
                        if (calEvent.isModifyUser) {
                            var HtmlContent = $.fn.ajaxprocess(Url_GetMeetingDetail, { Params: { CalendarId: var_Id, AppointmentId: calEvent.Id, Start: calEvent.start.format("DD.MM.YYYY HH:SS") } });
                            $("#eventpopup").html(HtmlContent);
                            $("#eventpopup").modal({ backdrop: "static" });
                            DetailisOpened = true;
                            $("#eventpopup").on('hidden.bs.modal', function (e) {
                                DetailisOpened = false;
                                $('#meetingrooms').fullCalendar('refetchEvents');
                            });
                        }
                    }
                },
                eventRender: function (event, element) {
                    var AttendionList = event.Attendees.join(", ");
                    var popoverContent = '<div style="font-size:12px;">' +
                        '<strong style="width:70px;float:left;">Oluşturan</strong>: ' + event.OrganizerAddress + '<br />' +
                        '<strong style="width:70px;float:left;">Oluşturulma</strong>: ' + moment(event.CreateDate).format("DD.MM.YYYY HH:mm") + '<br />' +
                        '<strong style="width:70px;float:left;">Başlangıç</strong>: ' + event.start.format("DD.MM.YYYY HH:mm") + '<br />' +
                        '<strong style="width:70px;float:left;">Bitiş</strong>: ' + event.end.format("DD.MM.YYYY HH:mm") + '<br />' +
                        '<strong style="width:70px;float:left;">Katılımcılar</strong>: ' + AttendionList + '<br />' +
                        (event.description!="" ? '<strong style="width:70px;float:left;">Açıklama</strong>: ' + event.description : "")+
                        '</div>';
                    element.popover({
                        trigger: 'hover', html: true,
                        title: event.title,
                        placement: 'top',
                        container: 'body',
                        content: popoverContent
                    });
                },
                dayClick: function (date, allDay, jsEvent, view) {
                    if (!DetailisOpened) {
                        prevTime = typeof currentTime === 'undefined' || currentTime === null ? new Date().getTime() - 1000000 : currentTime;
                        currentTime = new Date().getTime();
                        if (currentTime - prevTime < 500) {
                            var createEvents = false;
                            if (var_Id != 'AylikFaturalar' && var_Id != 'YillikAlimlar') {
                                createEvents = sDate <= Date.parse(date.format()) ? true : false;
                            } else {
                                createEvents = true;
                            }
                            if (createEvents) {
                                var selectedDay = moment(date).day();
                                var selectedHour = moment(date).hour();
                                var dayAccept = (selectedDay == 2 || selectedDay == 4);
                                if (dayAccept && selectedHour >= 18 && var_EtkinlikOdasi == $("#frmAppointment").find("#CalendarId").val()) {
                                    alertify.alert("Bu toplantı odasına Salı ve Perşembe günleri 18:00'dan sonra rezervasyon yapamazsınız");
                                } else {
                                    var startDate = date.format("DD.MM.YYYY HH:mm")
                                    var HtmlContent = $.fn.ajaxprocess(Url_GetMeetingDetail, { Params: { CalendarId: var_Id, AppointmentId: "", Start: startDate } });
                                    $("#eventpopup").html(HtmlContent);
                                    $("#eventpopup").modal({ backdrop: "static" });
                                    DetailisOpened = true;
                                    $("#eventpopup").on('hidden.bs.modal', function (e) {
                                        DetailisOpened = false;
                                        $('#meetingrooms').fullCalendar('refetchEvents');
                                    });
                                }
                            } else {
                                alertify.alert("Geçmiş güne ait toplantı oluşturamazsınız");
                            }
                        }
                    }
                },
                eventLimit: false,
                language: "tr"
            });

            window.onresize = function (event) {
                sizeHandler();
                $('#meetingrooms').fullCalendar('changeView', defaultView);
            };
        },
        MeetingDetail: function () {
            $.fn.select2.defaults.set("theme", "bootstrap");
            $.fn.modal.Constructor.prototype.enforceFocus = function () { };
            var minDate = new Date();

            $('.date-picker').datepicker({
                autoclose: true,
                format: 'dd.mm.yyyy',
                language: "tr"
            });
            $('.timepicker-24').timepicker({
                autoclose: true,
                minuteStep: 10,
                showSeconds: false,
                showMeridian: false
            });
            $("#btnSaveAppointment").click(function () {
                var startDate = $("#frmAppointment").find("#startDate").val() + " " + $("#frmAppointment").find("#startTime").val();
                var endDate = $("#frmAppointment").find("#endDate").val() + " " + $("#frmAppointment").find("#endTime").val();
                var startParsedData = $("#frmAppointment").find("#startDate").val().split(".");
                var endParsedData = $("#frmAppointment").find("#endDate").val().split(".");
                var parsedStartDate = startParsedData[2] + '-' + startParsedData[1] + '-' + startParsedData[0] + " " + $("#frmAppointment").find("#startTime").val();
                var parsedEndDate = endParsedData[2] + '-' + endParsedData[1] + '-' + endParsedData[0] + " " + $("#frmAppointment").find("#endTime").val()
                var a = moment(parsedStartDate);
                var b = moment(parsedEndDate);
                var minuteDiff = b.diff(a, 'minutes');
                if (minuteDiff > 30 && var_EtkinlikOdasi == $("#frmAppointment").find("#CalendarId").val()) {
                    alertify.alert("Bu toplantı odası için en fazla 30 Dakikalık  rezervasyon yapabilirsiniz.");
                    return false;
                }
                $("#frmAppointment").find("#start").val(startDate);
                $("#frmAppointment").find("#end").val(endDate);

                var detailAppointment = $("#frmAppointment").toObject();
                var Ajax_addAppointment = $.fn.ajaxprocess(Url_ModifyAppointment, { Meeting: detailAppointment });
                if (Ajax_addAppointment.Status === true) {
                    $("#eventpopup").modal("hide");
                }
                alertify.alert(Ajax_addAppointment.Content);
            });

            function etkinlikOdasiKontrol(startDate, endDate) {
                if (var_EtkinlikOdasi == $("#CalendarId").val()) {
                    var d = new Date();
                    var n = startDate.getDay()
                    var n = startDate.getDay()
                }
            }
            $("#btnDeleteAppointment").click(function () {
                alertify.confirm("Toplantıyı iptal etmek istediğinize emin misiniz?", function () {
                    var Ajax_DeleteAppointment = $.fn.ajaxprocess(Url_CancelAppointment, { appointmentId: $(".appointmentId").val(), calendarId: $("#CalendarId").val() });
                    if (Ajax_DeleteAppointment.Status === true) {
                        $("#eventpopup").modal("hide");
                    }
                    alertify.alert(Ajax_DeleteAppointment.Content);
                }, function () { });
            });
            $(".meetingAttendees").select2({
                language: 'tr',
                id: function (obj) {
                    return obj.EMailAddress;
                },
                createTag: function (tag) {
                    if (tag.term.indexOf("@") > 0 && tag.term.indexOf(".") > 0) {
                        return {
                            id: tag.term,
                            text: tag.term,
                            tag: true
                        };
                    }
                },
                width: "off",
                ajax: {
                    url: Url_UserSearch,
                    dataType: 'json',
                    type: "POST",
                    async: true,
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
                            obj.text = obj.DisplayName + ' - ' + obj.JobTitle + ' - ' + obj.CompanyTitle;
                            return obj;
                        });
                        return {
                            results: select2Data
                        };
                    },
                    cache: false
                },
                escapeMarkup: function (markup) {
                    return markup;
                },
                tags: true,
                minimumInputLength: 3
            });
        },
        Event: function () {
            $(".addUserCalendar").click(function () {
                var Ajax_addUserCalendar = $.fn.ajaxprocess(Url_UserCalendarSend, { Id: var_Id });
                alertify.alert(Ajax_addUserCalendar.Content);
            });
        },
        NewMessage: function () {
            $.fn.select2.defaults.set("theme", "bootstrap");
            $.fn.modal.Constructor.prototype.enforceFocus = function () { };
            $(".userselect").select2({
                language: 'tr',
                id: function (obj) {
                    return obj.EMailAddress;
                },
                minimumInputLength: 3,
                placeholder: "Kişileri Seçin",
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
                },
            });
        },
        SurveyDetail: function () {
            var OptionList = new Array();
            $('.optionselect').change(function () {
                var $this = $(this);
                if ($this.is(":checked")) {
                    var replyCount = 0;
                    var OptionData = new Object();
                    var CountData = new Object();
                    OptionData["SurveyReplyId"] = "0";
                    OptionData["SurveyOptionId"] = $this.attr("data-optionid");
                    OptionData["SurveyAnswerId"] = $this.attr("data-answerid");

                    //if ($("#optionselectid").is(':checked')) {
                    //    var_reployCount = $this.is(":checked").val;
                    //}

                    $.each(OptionList, function (o, j) {
                        if (j.SurveyAnswerId === OptionData.SurveyAnswerId) {
                            replyCount = replyCount + 1;
                        }
                    });
                    //if ($this.is("radio")===false) {
                    //	if (replyCount<4) {
                    //		OptionList.push(OptionData);
                    //	} else {
                    //		$this.attr("checked",false);
                    //		alertify.alert("En fazla 4 Adet seçenek işaretleyebilirsiniz");
                    //	}
                    //} else if ($this.is("radio") === false) {
                    var s = -1;
                    $.each(OptionList,
                        function (o, j) {
                            if (j.SurveyAnswerId === OptionData.SurveyAnswerId /* && j.SurveyOptionId === OptionData.SurveyOptionId */) {
                                s = o;
                            }
                        });
                    if (s > -1) {
                        OptionList.splice(s, 1);
                    }
                    OptionList.push(OptionData);
                } 
                //if ($this.is(":checked")===false) {
                //	console.log("false");
                //	console.log(OptionList);
                //	var s = -1;
                //    $.each(OptionList,
                //        function(o, j) {
                //            if (j.SurveyAnswerId ===
                //                OptionData.SurveyAnswerId /* && j.SurveyOptionId === OptionData.SurveyOptionId */) {
                //                s = o;
                //           }
                //       });
                //	if (s > -1) {
                //		OptionList.splice(s, 1);
                //	}
                //}

                //if ($this.is(":checked")) {
                //    var OptionData = new Object();
                //    OptionData["SurveyReplyId"] = "0";
                //    OptionData["SurveyOptionId"] = $this.attr("data-optionid");
                //    OptionData["SurveyAnswerId"] = $this.attr("data-answerid");
                //    OptionList.push(OptionData);
                //} else {
                //    if (OptionList.length > -1) {
                //        var s = -1;
                //        $.each(OptionList, function (o, j) {
                //            if (o.SurveyOptionId === OptionData.SurveyOptionId) {
                //                s = j;
                //            }
                //        });
                //        if (s > -1) {
                //            OptionList.splice(s, 1);
                //        }
                //    }
                //}
            });

            $("#btnCompleteSurvey").click(function () {
                var allAnswerControl = true;
                if (var_AllAnswered == true) {
                    allAnswerControl = allAnsweredCheck();
                }
                if (allAnswerControl === false) {
                    alertify.alert("Ankette yer alan tüm soruları yanıtlamalısınız.");
                } else {
                    var CommentList = new Array();
                    $(".commentallow").each(function () {
                        var CommentData = new Object();
                        CommentData["SurveyCommentId"] = "0";
                        CommentData["SurveyId"] = $(this).attr("data-surveyid");
                        CommentData["SurveyAnswerId"] = $(this).attr("data-answerid");
                        CommentData["ReturnComment"] = $(this).val();
                        CommentList.push(CommentData);
                    });
                    var Ajax_SurveyResponse = $.fn.ajaxprocess(Url_SurveyResponse, {
                        Reply: OptionList,
                        Comment: CommentList, SurveyId: var_Id              });
                    alertify.alert(Ajax_SurveyResponse.Content);
                    if (Ajax_SurveyResponse.Status) {
                        setTimeout(function () {
                            window.location = Url_SurveyList;
                        }, 3000);
                    }
                }
            });

            function allAnsweredCheck() {
                var NotAnswered = new Array();
                $("body").find(".answer").each(function () {
                    var AnswerObject = $(this);
                    var AnswerId = AnswerObject.attr("data-answerid");
                    var Answered = false;
                    $.each(OptionList, function (j, o) {
                        if (AnswerId === o.SurveyAnswerId && Answered === false) {
                            Answered = true;
                        }
                    });
                    if (Answered === false) {
                        NotAnswered.push(AnswerId);
                        AnswerObject.addClass("warning");
                    }
                });
                console.log("sadad" + NotAnswered.length);
                return NotAnswered.length > 0 ? false : true;
            }
        },
        NewsWidget: function () {
            $("a[href='#tabEarth']").on('show.bs.tab', function (e) {
                if (!$("#rss").find("li").length) {
                    var Ajax_RSSLink = $.fn.ajaxprocess(URL_RSSLink, {});
                    $.each(Ajax_RSSLink, function (i, q) {
                        $("#rss").append('<li><a href="' + q.Link + '" target="_blank"><div class="col1"><div class="cont"><div class="cont-col1">'
                            + '<img src="/design/img/cnn.png" style="width:32px;padding:1px;margin-left:3px;"/></div><div class="cont-col2"><div class="desc">' + q.Title + '</div></div></div></div><div class="col2">'
                            + '<time class="date timeago" datetime="' + q.PubDate + '"></time></div></a></li>');
                    });
                    $(".timeago").timeago();
                }
            });
            $(".newsalert").pulsate({
                color: "#4B77BE",
                reach: 10,
                speed: 1000,
                pause: 1000,
                glow: true,
                repeat: true,
                onHover: false
            });
        },
        SingleImageUpload: function () {
            if ($(".singleImageUpload").length) {
                var imageMasterElement = $(".singleImageUpload"); imageMasterElement.find(".fileinput-exists").removeClass("hidden");
                var d = new Object();
                if ($(".imageFileUrl").val() !== "") {
                    imageMasterElement.find(".thumbnail").attr("src", $(".imageFileUrl").val().replace("~/Content/" + var_Moduls, Url_ContentDirectoryUrl));
                    d["Moduls"] = var_Moduls;
                    d["PreviousUrl"] = $(".imageFileUrl").val();
                    imageMasterElement.find("#imageUploaderElement").attr("data-form-data", JSON.stringify(d));
                } else {
                    $(".singleImageUpload").find(".fileinput-new").removeClass("hidden");
                    d["Moduls"] = var_Moduls;
                    d["PreviousUrl"] = "";
                    imageMasterElement.find("#imageUploaderElement").attr("data-form-data", JSON.stringify(d));
                };
                imageMasterElement.find("#imageUploaderElement").fileupload({
                    url: Url_SingleFileUpload,
                    autoUpload: true,
                    uploadTemplateId: null,
                    downloadTemplateId: null,
                    done: function (e, data) {
                        if (data.result !== null) {
                            $(".imageFileUrl").val(data.result);
                            imageMasterElement.find(".thumbnail").attr("src", data.result.toString().replace("~/", "../../../"));
                            imageMasterElement.find("#imageUploaderElement").attr("data-form-data", '{"Moduls": "' + var_Moduls + '",PreviousUrl="' + data.result + '"}');
                        } else {
                            alert("Dosya yüklenemedi");
                        }
                    },
                    add: function (e, data) {
                        var uploadErrors = [];
                        var acceptFileTypes = /^image\/(gif|jpe?g|png)$/i;
                        if (data.originalFiles[0]['type'].length && !acceptFileTypes.test(data.originalFiles[0]['type'])) {
                            uploadErrors.push('Sadece GIF,JPEG,JPG,PNG türlerinde dosya yükleyebilirsiniz');
                        }
                        if (data.originalFiles[0]['size'].length && data.originalFiles[0]['size'] > 5000000) {
                            uploadErrors.push('Yüklemek istediğiniz dosya izin verilen boyuttan fazla!!!');
                        }
                        if (uploadErrors.length > 0) {
                            alert(uploadErrors.join("\n"));
                        } else {
                            $(".imageFileUrl").val(fileRoot + data.originalFiles[0]['name']);
                            imageMasterElement.find(".thumbnail").attr("src", data.originalFiles[0]["blob"]);
                            data.submit();
                        }
                    },
                });

            }
        },
        SingleFileUpload: function () {
            if ($(".singleFileUpload").length) {
                var d = new Object();
                if ($(".fileUrl").val() !== "") {
                    $(".singleFileUpload").find(".fileinput-exists").removeClass("hidden");
                    d["Moduls"] = var_Moduls;
                    d["PreviousUrl"] = $(".fileUrl").val();
                    $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
                } else {
                    $(".singleFileUpload").find(".fileinput-new").removeClass("hidden");
                    d["Moduls"] = var_Moduls;
                    d["PreviousUrl"] = "";
                    $("#fileUploaderElement").attr("data-form-data", JSON.stringify(d));
                };
                $("#fileUploaderElement").fileupload({
                    url: Url_SingleFileUpload,
                    autoUpload: true,
                    uploadTemplateId: null,
                    downloadTemplateId: null,
                    done: function (e, data) {
                        if (data.result !== null) {
                            console.log(data.result);
                            $(".fileUrl").val(data.result);
                            $("#fileUploaderElement").attr("data-form-data", '{"Moduls": "' + var_Moduls + '",PreviousUrl="' + data.result + '"}');
                        } else {
                            alert("Dosya yüklenemedi");
                        }
                    },
                    add: function (e, data) {
                        var uploadErrors = [];
                        if (data.originalFiles[0]['size'].length && data.originalFiles[0]['size'] > 500000000) {
                            uploadErrors.push('Yüklemek istediğiniz dosya izin verilen boyuttan fazla!!!');
                        }
                        if (uploadErrors.length > 0) {
                            alert(uploadErrors.join("\n"));
                        } else {
                            $(".fileUrl").val("~/Content/" + $(".singleFileUpload").attr("data-moduls") + "/" + data.originalFiles[0]['name']);
                            data.submit();
                        }
                    },
                });

            }
        }
    }
}();