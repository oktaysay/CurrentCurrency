Profile = function () {
    return {
        General: function () {
            var activeModuls = $.fn.getModulName();
            $("#profilemenus").find("li").each(function () {
                if ($(this).attr("data-moduls") == activeModuls) {
                    $(this).addClass("active");
                }
            });
            $("body").delegate(".deleteclick", "click", function () {
                $(this).parent().parent().parent("tr").addClass("deleteprocess");
            });

        },
        ExpensesMaster: function () {
            $('.tblExpensesMstr').dataTable({
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                },
                "autoWidth": false,
                "paging": true
            });
        },
        ExpensesMasterDetail: function () {
            function loadExpensesDetail(ExpensesId) {
                $("#divExpensesDetail").removeClass("hidden");
                $("#divExpensesDetail").find("#detail").html($.fn.ajaxprocess(Url_ExpensesDetail.replace("ExpensesIdVal", ExpensesId).replace("IdVal", "0")));
            }

            function loadExpensesApproveStepList(ExpensesId) {
                $("#divExpensesApproveStep").removeClass("hidden");
                $("#divExpensesApproveStep").find("#list").html($.fn.ajaxprocess(Url_ExpensesApproveStep.replace("ExpensesIdVal", ExpensesId)));
            }

            function loadExpensesList(ExpensesId) {
                $("#divExpensesDetail").removeClass("hidden");
                $("#divExpensesDetail").find("#list").html($.fn.ajaxprocess(Url_ExpensesList.replace("ExpensesIdVal", ExpensesId)));
            }

            function sendExpensesApprove(ExpensesId) {
                var dboState = new Object();
                dboState["Process"] = "SendApprove";
                dboState["Id"] = ExpensesId;
                dboState["Notes"] = "";
                console.dir(Url_ExpensesState);
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_ExpensesState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnSendApprove").remove();
                    setTimeout(function () {
                        window.location.href = Url_ExpensesMasterList;
                    }, 2000);
                }
            }

            function returnExpensesNew(ExpensesId) {
                var dboState = new Object();
                dboState["Process"] = "New";
                dboState["Id"] = ExpensesId;
                dboState["Notes"] = "";
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_ExpensesState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnReturnNew").remove();
                    setTimeout(function () {
                        window.location.href = window.location.href;
                    }, 2000);
                }
            }

            $("#btnSendApprove").click(function () {
                $("#btnSendApprove").addClass('disabled');
                sendExpensesApprove(var_Id);
                $("#btnSendApprove").removeClass('disabled');
            });

            $("#btnReturnNew").click(function () {
                $("#btnReturnNew").addClass('disabled');
                returnExpensesNew(var_Id);
                $("#btnReturnNew").removeClass('disabled');
            });

            if (var_Id > 0) {
                loadExpensesList(var_Id);
                if (var_ExpensesState != "Yeni") {
                    loadExpensesApproveStepList(var_Id);
                }
            }

            if (var_ExpensesState == "Yeni" || var_ExpensesState == null) {
                loadExpensesDetail(var_Id);
            }
        },
        ExpensesPending: function () {
            $(".expensesDetail").click(function () {
                var varExpensesId = $(this).attr("data-id");
                var varExpensesApproveId = $(this).attr("data-approveid");
                var Ajax_ExpensesList = $.fn.ajaxprocess(Url_ExpensesList, { ExpensesId: varExpensesId, ExpensesApproveId: varExpensesApproveId });
                if ($("#expensesPending").length) {
                    $("#expensesPending").remove();
                }
                var Dynamic = '<div id="expensesPending" class="modal expensesmodal fade" role="dialog" aria-hidden="true">' + Ajax_ExpensesList + '</div>';
                $(Dynamic).modal();
            });
        },
        ExpensesPendingList: function () {
            $('#tblExpensesDetail').dataTable({
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                },
                "autoWidth": false,
                "paging": true,
                "order": [[1, 'desc']]
            });
            $("body").delegate(".expensesState", "click", function () {
                var btnClick = $(this);
                var pendingCount = $("#tblApproveExpenses tbody").find("tr").length;
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-state");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = $("#Notes").val();
                var var_Message = "Masrafın tümünü " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_ExpensesStateChange = $.fn.ajaxprocess(Url_ExpensesState, { Params: dboState });
                    if (Ajax_ExpensesStateChange.Status) {
                        $('#expensesPending').modal('hide');
                        $("#tblApproveExpenses tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == var_ExpensesId) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divExpensesApprove").addClass("hidden");
                                }
                            }
                        });
                        alertify.alert(Ajax_ExpensesStateChange.Content);
                    } else {
                        alertify.alert(Ajax_ExpensesStateChange.Content);
                    }
                }, function () { });
            });
        },
        ExpensesDetail: function () {
            var subform = $(".subform");
            $.validator.unobtrusive.parse(subform);
            if ($('.date-picker-expense').length) {
                var sDate = $("#hfMinDate").val();
                var eDate = $("#hfMaxDate").val();

                $.fn.datepicker.dates.tr = {
                    days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
                    daysShort: ["Pz", "Pzt", "Sal", "Çrş", "Prş", "Cu", "Cts"],
                    daysMin: ["Pz", "Pzt", "Sa", "Çr", "Pr", "Cu", "Ct"],
                    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
                    monthsShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
                    today: "Bugün",
                    clear: "Temizle",
                    weekStart: 1,
                    format: "dd.mm.yyyy"
                };
                $('.date-picker-expense').datepicker({
                    autoclose: true,
                    format: 'dd.mm.yyyy',
                    language: "tr",
                    startDate: sDate,
                    endDate: eDate
                });
            }
            $('.currency').change(function () {
                if ($('.currency').selectpicker('val') != "YTL") {
                    $(".feerate").val('00');
                    $("#FeeAmount").val("00");
                } else {
                    $("#FeeAmount").val("00");
                    $("#FeeRate").val('00');
                }
            });
            $("#FeeRate").change(function () {
                feeCalc();
            });
            $("#CodeB").change(function () {
              
                $("#PseudoCode").html("");
                var currentValue = $(this).val();
                var Ajax_Product = $.fn.ajaxprocess(Url_PseudoCode, { CodeB: currentValue });                

                $("#PseudoCode").html("");
                $.each(Ajax_Product, function (a, d) {
                    $("#PseudoCode").append("<option value='" + d.Value + "'>" + d.Text + "</option>");
                });

            });
            $("#Currency").change(function () {
                feeCalc();
            });
            $("#Amount").keyup(function () {
                feeCalc();
            });
            $("#btnNewDetail").click(function () {
                if (($(".expensesdetailid").val() == 0) && ($(".expensesdetaildesc").val() != "") || ($(".expensesvoucherno").val() != "")) {
                    alertify.confirm("Masrafı kaydetmediniz devam etmek istiyor musunuz?", function () {
                        $("#divExpensesDetail").find("#detail").html($.fn.ajaxprocess(Url_ExpensesDetail.replace("ExpensesIdVal", var_Id).replace("IdVal", "0")));
                    }, function () { });
                }
            });


            if ($('.bs-select').length) {
                $('.bs-select').selectpicker({
                    language: 'tr',
                    liveSearch: true
                });
            }
            function feeCalc() {
                $("#Amount").val($("#Amount").val().replace(".", ","));
                var var_amount = parseFloat($("#Amount").val().replace(",", "."));
                var var_feeSelected = $('#FeeRate option:selected').text();
                var var_feerate = 1;
                if (var_feeSelected != "KDV'siz" && var_feeSelected != "Seçiniz") {
                    var_feerate = ((parseFloat($('#FeeRate option:selected').text().replace("%", "").replace("KDV", "").replace(" ", "")) / 100) + 1)
                }
                if (var_feeSelected == "KDV'siz") {
                    $(".expensesvoucherno").val("-");
                }
                var var_feeamount = var_amount - (var_amount / var_feerate);
                $("#FeeAmount").val(var_feeamount.toFixed(2).replace(".", ","));
            }
        },
        ExpensesList: function () {
            var totalSum = $.fn.ajaxprocess(Url_ExpensesTotal.replace("ExpensesIdVal", var_Id));
            if (totalSum == null || totalSum == undefined) {
                totalSum = 0;
            }
            $(".expensesum").text(totalSum);
        },
        MessageNewUserAdd: function () {
            $.fn.select2.defaults.set("theme", "bootstrap");
            $.fn.modal.Constructor.prototype.enforceFocus = function () { };
            $(".newUserSelect").select2({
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
                            obj.text = obj.DisplayName + ' - ' + obj.JobTitle + ' - ' + obj.CompanyId;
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
            $("#btnNewUserAdd").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                var Ajax_ReturnData = $.fn.ajaxprocess(Url_GroupManagement, { Process: "UserAddConversation", Username: $(".newUserSelect").val(), ConversationId: var_ConversationId });
                if (Ajax_ReturnData.Status == false) {
                    alertify.alert(Ajax_ReturnData.Content);
                }
                if (Ajax_ReturnData.Status) {
                    var Ajax_UserInfo = $.fn.ajaxprocess(Url_UserInfo, { Username: $(".newUserSelect").val() });
                    var Html_AddedUser = '<a href="/Users/Detail/' + Ajax_UserInfo.EMailAddress + '"  data-user="' + Ajax_UserInfo.EMailAddress + '">' + Ajax_UserInfo.GivenName + '</a>';
                    $("#userShowList").append(Html_AddedUser);

                    Html_AddedUser = ' <li class="list-group-item"><span class="bold">' + Ajax_UserInfo.GivenName + '</span>';
                    Html_AddedUser += '<div style="float:right;">'
                        + '<button class="removeUser btn btn-xs red" data-user="' + Ajax_UserInfo.EMailAddress + '" data-id="' + var_ConversationId + '">Gruptan Çıkart</button>'
                        + '<button class="addManager btn btn-xs blue" data-user="' + Ajax_UserInfo.EMailAddress + '" data-id="' + var_ConversationId + '">Yönetici Yap</button></div>'
                        + '</div></li>';
                    $("#userManageList").append(Html_AddedUser);
                }
            });

            $("body").delegate(".removeUser", "click", function () {
                var item = $(this);
                var var_ConversationId = item.attr("data-id");
                alertify.confirm("Kullanıcıyı konuşmadan çıkartmak istediğinize emin misiniz?", function (result) {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_UserManagement, { Process: "UserRemoveConversation", ConversationId: var_ConversationId, Username: item.attr("data-user") });
                    if (Ajax_ReturnData.Status) {
                        item.parents(".list-group-item").remove();
                        $("#userShowList").find("a").each(function () {
                            if ($(this).attr("data-user") == item.attr("data-user")) {
                                $(this).remove();
                            }
                        });
                    } else {
                        alertify.alert(Ajax_ReturnData.Content);
                    }
                }, function () { });
            });

            $("body").delegate(".addManager", "click", function () {
                var item = $(this);
                var var_ConversationId = item.attr("data-id");
                alertify.confirm("Seçili kullanıcıyı bu konuşmada yönetici yapmak istediğinize emin misiniz?", function (result) {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_UserManagement, { Process: "AddManager", ConversationId: var_ConversationId, Username: item.attr("data-user") });
                    item.removeClass("addManager");
                    item.addClass("removeManager");
                    item.text("Yöneticiliği Al");
                    if (Ajax_ReturnData.Status == false) {
                        alertify.alert(Ajax_ReturnData.Content);
                    }
                }, function () { });
            });

            $("body").delegate(".removeManager", "click", function () {
                var item = $(this);
                var var_ConversationId = item.attr("data-id");
                alertify.confirm("Kullanıcının yöneticiliğini kaldırmak istediğinize emin misiniz?", function (result) {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_UserManagement, { Process: "RemoveManager", ConversationId: var_ConversationId, Username: item.attr("data-user") });
                    item.removeClass("removeManager");
                    item.addClass("addManager");
                    item.text("Yönetici Yap");
                    if (Ajax_ReturnData.Status == false) {
                        alertify.alert(Ajax_ReturnData.Content);
                    }
                }, function () { });
            });
        },
        MessageManagement: function () {
            $("#userManagement").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                var HtmlContent = $.fn.ajaxprocess(Url_NewUserPopup, { Id: var_ConversationId });
                var Dynamic = '<div id="userpopup" class="modal fade" tabindex="-1">' + HtmlContent + '</div>';
                $(Dynamic).modal();
            });

            $("#changeTitle").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                alertify.prompt("Yeni grup ismini yazınız", $("#conversationTitle").html(), function (evt, result) {
                    if (result != "") {
                        var Ajax_ReturnData = $.fn.ajaxprocess(Url_GroupChangeTitle, { ConversationId: var_ConversationId, Title: result });
                        if (Ajax_ReturnData.Status) {
                            $("#conversationTitle").html(result);
                        } else {
                            alertify.alert(Ajax_ReturnData.Content);
                        }
                    }
                }, function () { });
            });

            $("#leaveConversation").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                alertify.confirm("Konuşmadan ayrılmak istediğinize emin misiniz?", function () {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_LeaveConversation, { ConversationId: var_ConversationId });
                    if (Ajax_ReturnData.Status == true) {
                        window.location = Url_MessageIndex;
                    } else {
                        alertify.alert(Ajax_ReturnData.Content);
                    }
                }, function () { });
            });

            $("#removeConversation").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                alertify.confirm("Konuşmayı mesaj kutunuzdan silmek istediğinize emin misiniz?", function () {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_RemoveConversation, { ConversationId: var_ConversationId });
                    alertify.success(Ajax_ReturnData.Content);
                    if (Ajax_ReturnData.Status == true) {
                        window.location = Url_MessageIndex;
                    }
                }, function () { });
            });

            $("#conversationStatus").click(function () {
                var var_ConversationId = $(this).attr("data-id");
                var var_Status = $(this).attr("data-status");
                var var_Message = var_Status == "Online" ? "arşivlemek" : "tekrar aktif yapmak";
                var var_Process = var_Status == "Online" ? "ArchivedConversation" : "OnlineConversation";
                alertify.confirm("Konuşmayı " + var_Message + " emin misiniz?", function () {
                    var Ajax_ReturnData = $.fn.ajaxprocess(Url_UserManagement, { Process: var_Process, ConversationId: var_ConversationId, Username: "" });
                    alertify.success(Ajax_ReturnData.Content);
                    if (Ajax_ReturnData.Status == true) {
                        window.location = Url_MessageIndex;
                    }
                }, function () { });
            });
            $('[data-toggle="tooltip"]').tooltip();


            if ($(".messageList").length) {
                $(".messageList").slimScroll({
                    height: '500px',
                    start: 'bottom'
                });
            }
        },
        Message: function () {
            $(".messageTypeSelect").click(function () {
                var d = $(this).attr("data-type");
                var Url_AjaxMessageList = $.fn.ajaxprocess(Url_AjaxMessagePageList, { MessageType: d });
                $("#messageList").html(Url_AjaxMessageList);
                $("#btnConversationType").text($(this).text());
            });

            $(".messageTypeSelect.active").click();
        },
        MessageList: function () {
            $(".mt-comment").click(function () {
                var var_Id = $(this).attr("data-id");
                var Ajax_MessageDetail = $.fn.ajaxprocess(Url_MessageDetail, { Id: var_Id });
                $("#messageContentDetail").html(Ajax_MessageDetail);
                $(".mt-comment").removeClass("activeMessage");
                $(this).addClass("activeMessage");
                window.history.pushState("", "Mesaj Listesi", Url_MessageIndex + "?MessageId=" + var_Id);
                return false;
            });
            if (var_MessageId > 0) {
                $(".mt-comment[data-id='" + var_MessageId + "']").click();
            }
            $(".timeago").timeago();
        },
        Permission: function () {
            $(".report").click(function () {
                var var_DestinationElement = $("body").find($(this).find("a").attr("href"));
                var var_ReportModuls = $(this).find("a").data("report");
                var Ajax_ReportReturn = $.fn.ajaxprocess(Url_ReportUrl, { Report: var_ReportModuls });
                var_DestinationElement.html(Ajax_ReportReturn);
            });
            $("#form0").submit();
        },
        PermissionDetail: function () {
            var var_StartDate, var_EndDate;

            $.fn.datepicker.dates.tr = {
                days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
                daysShort: ["Pz", "Pzt", "Sal", "Çrş", "Prş", "Cu", "Cts"],
                daysMin: ["Pz", "Pzt", "Sa", "Çr", "Pr", "Cu", "Ct"],
                months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
                monthsShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
                today: "Bugün",
                clear: "Temizle",
                weekStart: 1,
                format: "dd.mm.yyyy"
            }
            $('#StartDate,#EndDate').datepicker({
                autoclose: true,
                format: 'dd.mm.yyyy',
                language: "tr"
            });
            $('#StartDate').datepicker().on("change", function (e) {
                var_StartDate = $("#StartDate").val();
                $('#EndDate').datepicker('setStartDate', var_StartDate);
            });
            /*
            $('#EndDate').datepicker().on("change", function (e) {
                var_EndDate = $("#EndDate").val();
                var var_TotalDays = $.fn.ajaxprocess(Url_DayCalculate, { StartDate: var_StartDate, EndDate:var_EndDate });
                $("#Days").val(var_TotalDays);
            });*/
        },
        PermissionPending: function () {
            $("body").delegate(".permissionState", "click", function () {
                var pendingCount = $("#tblApprovePermission tbody").find("tr").length;
                var trRow = $(this).parents("tr");
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-process");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = "";
                var var_Message = "İzni " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_StateChange = $.fn.ajaxprocess(Url_PermissionState, { Params: dboState });
                    if (Ajax_StateChange.Status) {
                        trRow.remove();
                        if (pendingCount == 1) {
                            $("#divPermissionApprove").addClass("hidden");
                        }
                    }
                    alertify.alert(Ajax_StateChange.Content);
                }, function () { });
            });
        },
        PurchaseDistributionPending: function () {
            $("body").delegate(".btnEditPurchaseDistribution", "click", function () {
                var thisElement = $(this);
                alertify.prompt({
                    title: "Yeni miktarı seçiniz",
                    inputType: 'select',
                    inputOptions: [
                        { text: '1', value: '1', },
                        { text: '2', value: '2', },
                        { text: '3', value: '3', },
                        { text: '4', value: '4', },
                        { text: '5', value: '5', },
                        { text: '6', value: '6', },
                        { text: '7', value: '7', },
                        { text: '8', value: '8', },
                        { text: '9', value: '9', },
                        { text: '10', value: '10' }
                    ],
                    callback: function (result) {
                        if ((result != null)) {
                            var var_RequisitionNo = 0;
                            var_RequisitionNo = thisElement.parents("tr").attr("data-id");
                            var PurchaseDistribution = new Object();
                            PurchaseDistribution["RequisitionNo"] = var_RequisitionNo;
                            PurchaseDistribution["Quantity"] = parseInt(result);
                            var Ajax_Update = $.fn.ajaxprocess(Url_Update, { RequisitionNo: PurchaseDistribution.RequisitionNo, Quantity: PurchaseDistribution.Quantity });
                            if (Ajax_Update.Status) {
                                thisElement.find(".val").text(result)
                            }
                            alertify.alert(Ajax_Update.responseText);
                        }
                    }
                });
            });
            var table = $('#tblPurchaseDistribution').dataTable({
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                }, "lengthMenu": [
                    [25, 50, 100, -1],
                    [25, 50, 100, "Tümü"]
                ],
                "pageLength": 25
            });
            table.find('.group-checkable').change(function () {
                var set = jQuery(this).attr("data-set");
                var checked = jQuery(this).is(":checked");
                jQuery(set).each(function () {
                    if (checked) {
                        $(this).prop("checked", true);
                        $(this).parents('tr').addClass("active");
                    } else {
                        $(this).prop("checked", false);
                        $(this).parents('tr').removeClass("active");
                    }
                });
            });
            table.on('change', 'tbody tr .checkboxes', function () {
                $(this).parents('tr').toggleClass("active");
            });
            $(".printTools").click(function () {
                var collection = new Array();
                var_PersonId = "";
                var var_PrintAccess = false;
                $('#tblPurchaseDistribution').find("tr.active").each(function () {
                    var var_dataId = $(this).attr("data-id");
                    if (var_PersonId == "" || var_PersonId == $(this).attr("data-userid")) {
                        var_PersonId = $(this).attr("data-userid");
                        collection.push(var_dataId);
                        var_PrintAccess = true;
                    } else {
                        var_PrintAccess = false;
                        alertify.alert("Talep formunu yazdırırken tek bir kullanıcının taleplerini seçmelisiniz");
                        return false;
                    }
                });
                if (var_PrintAccess) {
                    var var_RequestNoList = collection.join();
                    Url_ReportView = Url_ReportView.replace("var_IdList", var_RequestNoList).replace("var_PersonId", var_PersonId);
                    printPage(Url_ReportView)
                }
            });
            $("body").delegate(".purchaseDistributionState", "click", function () {
                var purchpendingCount = $("#tblPurchaseDistribution tbody").find("tr").length;
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-process");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = "";
                var collection = new Array();
                $('#tblPurchaseDistribution').find("tr.active").each(function () {
                    collection.push($(this).attr("data-id"));
                });
                if (collection.length == 0) {
                    alertify.alert("Onaylamak için kırtasiye kalemi seçmelisiniz");
                    return false;
                } else {
                    var var_Message = "Kırtasiye kalemlerini " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                    alertify.confirm(var_Message, function () {
                        dboState["IdList"] = collection;
                        var Ajax_StateChange = $.fn.ajaxprocess(Url_PurchaseDistributionState, { Params: dboState });
                        if (Ajax_StateChange.Status) {
                            $('#tblPurchaseDistribution').find("tr.active").each(function () {
                                $(this).remove();
                            });
                        }
                        alertify.alert(Ajax_StateChange.Content);
                    }, function () { });
                }
            });
        },
        PurchaseDistributionDetail: function () {
            $("#ProductType").change(function () {
                var Ajax_Product = $.fn.ajaxprocess(Url_ProductSelect, { ProductType: $("#ProductType").val() });
                $("#Product").html("");
                $.each(Ajax_Product, function (a, d) {
                    $("#Product").append("<option value='" + d.Value + "'>" + d.Text + "</option>");
                });
                $("#StockType").val("");
                $("#Product option:first").change();

                if ($("#ProductType").val() == "LİSTEDE OLMAYAN") {
                    $("#btnKaydet").addClass("hidden");
                    $("#btnYeniKirtasiye").removeClass("hidden");
                    $("#btnYeniKirtasiye").click(function () {
                        alertify.prompt('Listede  Olmayan Ürün', 'Listede olmayan talep etmek istediğiniz ürünü belirtiniz', ''
                            , function (evt, value) {
                                var Ajax_YeniKirtasiye = $.fn.ajaxprocess(Url_NotExistItem, { NewItem: value });
                                alertify.alert(Ajax_YeniKirtasiye.Content);
                                if (Ajax_YeniKirtasiye.Status) {
                                    $("#btnKaydet").removeClass("hidden");
                                    $("#btnYeniKirtasiye").addClass("hidden");
                                    $("#newPurchaseDistribution").click();
                                }
                            }
                            , function () { });
                    });
                } else {
                    $("#btnKaydet").removeClass("hidden");
                    $("#btnYeniKirtasiye").addClass("hidden");
                }
            });
            $("#Product").change(function () {
                var Ajax_Product = $.fn.ajaxprocess(Url_StockType, { Product: $("#Product").val() });
                if ($("#Product").val() == "KVK-MV ANTETLİ KAĞIT" || $("#Product").val() == "KVK ANTETLİ KAĞIT") {
                    $("#Quantity").empty();
                    for (var i = 1; i <= 500; i++) {
                        $("#Quantity").append("<option value='" + i + "'>" + i + "</option>");
                    }
                } else if (($("#Product").val() == "KALIN KLASÖR") || ($("#Product").val() == "İNCE KLASÖR")) {
                    $("#Quantity").empty();
                    for (var i = 1; i <= 100; i++) {
                        $("#Quantity").append("<option value='" + i + "'>" + i + "</option>");
                    }
                } else {
                    if ($("#Quantity").find("option").length > 10) {
                        $("#Quantity").empty();
                        for (var i = 1; i <= 10; i++) {
                            $("#Quantity").append("<option value='" + i + "'>" + i + "</option>");
                        }
                    }
                }
                if ($("#Product").val() == "MAVİ-TELLİ DOSYA" || $("#Product").val() == "DOSYA TUTACAĞI") {
                    $("#Quantity").empty();
                    for (var i = 1; i <= 100; i++) {
                        $("#Quantity").append("<option value='" + i + "'>" + i + "</option>");
                    }
                }
                if ($("#ProductType").val() == "ZARFLAR") {
                    $("#Quantity").empty();
                    for (var i = 1; i <= 300; i++) {
                        $("#Quantity").append("<option value='" + i + "'>" + i + "</option>");
                    }
                }

                $("#StockType").val(Ajax_Product);
            });

            $("body").delegate("#newPurchaseDistribution", "click", function () {
                $("#btnKaydet").removeClass("hidden");
                $("#btnYeniKirtasiye").addClass("hidden");
                $("#ProductType").val("");
                $("#Product").empty();
                $("#Quantity").val("");
                $("#StockType").val("");
            });
        },
        PurchaseDistribution: function () {
            $("body").delegate("#btnSendPurchaseApprove", "click", function () {
                var collection = new Array();
                $('#tblPurchaseList').find("tr.active").each(function () {
                    if ($(this).attr("data-state") == "Yeni") {
                        collection.push($(this).attr("data-id"));
                    }
                });
                if (collection.length == 0) {
                    alertify.alert("Onaya göndermek için kırtasiye kalemi seçmelisiniz.");
                    return false;
                } else {
                    var dboState = new Object();
                    dboState["Process"] = "Publish";
                    dboState["IdList"] = collection;
                    dboState["Notes"] = "";
                    var Ajax_SendApprove = $.fn.ajaxprocess(Url_SendApprove, { Params: dboState });
                    alertify.alert(Ajax_SendApprove.Content);
                    if (Ajax_SendApprove.Status) {
                        alertify.alert().setting({
                            'label': 'Tamam',
                            'message': Ajax_SendApprove.Content,
                            'onok': function () {
                                window.location.href = window.location.href;
                            }
                        }).show();
                    }
                }
            });
        },
        PurchaseDistributionList: function () {
            var listTable = $('#tblPurchaseList').dataTable({
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                }, "lengthMenu": [
                    [25, 50, 100, -1],
                    [25, 50, 100, "Tümü"] // change per page values here
                ]
            });


            listTable.find('.group-checkable').change(function () {
                var set = jQuery(this).attr("data-set");
                var checked = jQuery(this).is(":checked");
                jQuery(set).each(function () {
                    if (checked) {
                        $(this).prop("checked", true);
                        $(this).parents('tr').addClass("active");
                    } else {
                        $(this).prop("checked", false);
                        $(this).parents('tr').removeClass("active");
                    }
                });
            });

            listTable.on('change', 'tbody tr .checkboxes', function () {
                $(this).parents('tr').toggleClass("active");
            });
        },
        EmployeeRequisitionPending: function () {
            $(".requisitiondetail").click(function () {
                var var_RequistionId = $(this).attr("data-id");
                var Ajax_RequisitionDetail = $.fn.ajaxprocess(Url_RequisitionDetail, { RequistionId: var_RequistionId });
                if ($("#requisitiondetail").length) {
                    $("#requisitiondetail").remove();
                }
                var Dynamic = '<div id="requisitiondetail" class="modal requisitionmodal fade" role="dialog" aria-hidden="true">' + Ajax_RequisitionDetail + '</div>';
                $(Dynamic).modal();
            });
        },
        ApplicantPending: function () {
            $(".applicantDetail").click(function () {
                var var_ApplicantId = $(this).attr("data-id");
                var Ajax_ApplicantDetail = $.fn.ajaxprocess(Url_ApplicantDetail, { ApplicantId: var_ApplicantId });
                if ($("#applicantdetail").length) {
                    $("#applicantdetail").remove();
                }
                var Dynamic = '<div id="applicantdetail" class="modal applicantmodal fade" role="dialog" aria-hidden="true">' + Ajax_ApplicantDetail + '</div>';
                $(Dynamic).modal();
            });
        },
        SelectionPending: function () {
            $(".getSelectionDetail").click(function () {
                var var_SelectionId = $(this).attr("data-id");
                var Ajax_SelectionDetail = $.fn.ajaxprocess(Url_SelectionDetail, { SelectionId: var_SelectionId });
                if ($("#selectiondetail").length) {
                    $("#selectiondetail").remove();
                }
                var Dynamic = '<div id="selectiondetail" class="modal selectionmodal fade" role="dialog" aria-hidden="true">' + Ajax_SelectionDetail + '</div>';
                $(Dynamic).modal();
            });
        },
        ApplicantDetail: function () {
            $(".applicantState").click(function () {
                var RejectDesc = $("#ApplicantDesc").val();
                var ApplicantId = $(this).attr("data-id");
                var RequisitionId = $(this).attr("data-reqid");
                var State = $(this).attr("data-state");
                if ((State == "Reject") && (RejectDesc == "")) {
                    alertify.alert("Red sebebini yazmak zorundasınız");
                    return false;
                }
                var var_Message = "Adayı " + (State == "Reject" ? "Reddetmek" : "Onaylamak") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_PendingDetail = $.fn.ajaxprocess(Url_EmployeeRequisitionState, { ApplicantId: ApplicantId, RequisitionId: RequisitionId, Notes: RejectDesc, Process: State });
                    if (Ajax_PendingDetail.Status) {
                        $('#applicantdetail').modal('hide');
                        var pendingCount = $("#tblApplicant tbody").find("tr").length;
                        $("#tblApplicant tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == ApplicantId) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divApplicantApprove").addClass("hidden");
                                }
                            }
                        });
                    } else {
                        alertify.alert(Ajax_PendingDetail.Content);
                    }
                }, function () { });

            });
        },
        SelectionDetail: function () {
            $(".selectionState").click(function () {
                var var_SelectionForm = $("#divSelection").toObject();
                var var_SelectionHistorySeqNo = $("#divSelection").find("#SelectionHistorySeqNo").val();
                var Ajax_PendingDetail = $.fn.ajaxprocess(Url_SelectionStatusChange, { SelectionForm: var_SelectionForm });
                if (Ajax_PendingDetail.Status) {
                    $('#selectiondetail').modal('hide');
                    var pendingCount = $("#tblselection tbody").find("tr").length;
                    $("#tblselection tbody").find("tr").each(function () {
                        var eId = $(this).attr("data-id");
                        if (eId == var_SelectionHistorySeqNo) {
                            $(this).remove();
                            if (pendingCount == 1) {
                                $("#divSelectionApprove").addClass("hidden");
                            }
                        }
                    });
                    alertify.alert(Ajax_PendingDetail.Content);
                } else {
                    alertify.alert(Ajax_PendingDetail.Content);
                }

            });
        },
        EmployeeRequisitionPendingDetail: function () {
            $(".requisitionState").click(function () {
                var RejectDesc = $("#RejectDesc").val();
                var RequisitionId = $(this).attr("data-id");
                var State = $(this).attr("data-state");
                if ((State == "Reject") && (RejectDesc == "")) {
                    alertify.alert("Red sebebini seçmek zorundasınız");
                    return false;
                }
                var var_Message = "Personel talebini " + (State == "Reject" ? "Reddetmek" : "Onaylamak") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_PendingDetail = $.fn.ajaxprocess(Url_EmployeeRequisitionState, { RequistionId: RequisitionId, Notes: RejectDesc, Process: State });
                    if (Ajax_PendingDetail.Status) {
                        $('#requisitiondetail').modal('hide');
                        var pendingCount = $("#tblEmployeeRequisition tbody").find("tr").length;
                        $("#tblEmployeeRequisition tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == RequisitionId) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divEmployeeRequisition").addClass("hidden");
                                }
                            }
                        });
                    } else {
                        alertify.alert(Ajax_PendingDetail.Content);
                    }
                }, function () { });

            });
            if ($('.bs-select').length) {
                $('.bs-select').selectpicker({
                    language: 'tr',
                    liveSearch: false
                });
            }
        },
        RequestDetail: function () {
            $("#RequestType").change(function () {
                var currentItem = $(this).val();
                if (currentItem == "3") {
                    $(".faultArea").removeClass("hidden");
                    $(".subjectArea").html("<select class='form-control' name='Title' id='Title'></select>");
                } else {
                    $(".faultArea").addClass("hidden");
                    $(".subjectArea").html("<input type='text' class='form-control titleDropdown' name='Title' id='Title'/>");
                }
            });
            $("#Subject").change(function () {
                var currentValue = $(this).val();
                var Ajax_Product = $.fn.ajaxprocess(Url_RequestSubSubject, { mainSubject: currentValue });
                $("#Title").html("");
                $.each(Ajax_Product, function (a, d) {
                    $("#Title").append("<option value='" + d.Value + "'>" + d.Text + "</option>");
                });
            });
            $("body").delegate(".titleDropdown", "change", function () {
                if ($(".titleDropdown").val() === "Listede Olmayan") {
                    alertify.prompt('Listede  Olmayan Konu',
                        'Listede olmayan konuyu belirtiniz',
                        '',
                        function (evt, value) {
                            $(".titleDropdown").append("<option value='" + value+"'>" + value + "</option>");
                            $(".titleDropdown").val(value);
                        },
                        function() {});
                };
            });
        },
        PurchaseRequisition: function () {
            $('#PurchaseRequisitionList').dataTable({
                responsive: true,
                autoWidth: false,
                order: [[1, 'desc']],
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                },
                lengthMenu: [
                    [10, 25, 50, -1],
                    [10, 25, 50, "Tümü"] // change per page values here
                ]
            });
        },
        PurchaseRequisitionApprove: function () {
            $('#PurchaseRequisitionApprove').dataTable({
                responsive: true,
                autoWidth: false,
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                },
                lengthMenu: [
                    [10, 25, 50, -1],
                    [10, 25, 50, "Tümü"] // change per page values here
                ]
            });
        },

        redirectIndex: function () {
            window.location = '/Profile/PurchaseRequisition/Index';
        },

        redirectApprove: function () {
            window.location = '/Profile/PurchaseRequisition/Approve';
        },
        PurchaseRequisitionMasterDetail: function () {
            $('#tblPurchaseRequisitionDetail').dataTable({
                responsive: true,
                scrollY: "480px",
                autoWidth: false,
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                },
                lengthMenu: [
                    [25, 50, 100, -1],
                    [25, 50, 100, "Tümü"] // change per page values here
                ]
            });
            function loadPurchaseRequisitionDetail(RequisitionNo) {
                $("#divPurchaseRequisitionDetail").removeClass("hidden");
                $("#divPurchaseRequisitionDetail").find("#detail").html($.fn.ajaxprocess(Url_PurchaseRequisitionDetail.replace("RequisitionNoVal", RequisitionNo).replace("IdVal", "0")));
            }

            function loadPurchaseRequisitionApprove(RequisitionNo) {
                $("#divPurchaseRequisitionApprove").removeClass("hidden");
                $("#divPurchaseRequisitionApprove").find("#list").html($.fn.ajaxprocess(Url_PurchaseRequisitionApproveStep.replace("RequisitionNoVal", RequisitionNo)));
            }

            function loadPurchaseRequisitionList(RequisitionNo) {
                $("#divPurchaseRequisitionDetail").removeClass("hidden");
                $("#divPurchaseRequisitionDetail").find("#list").html($.fn.ajaxprocess(Url_PurchaseRequisitionList.replace("RequisitionNoVal", RequisitionNo)));
            }

            function sendPurchaseRequisitionApprove(RequisitionNo) {
                var dboState = new Object();
                dboState["Process"] = "SendApprove";
                dboState["Id"] = RequisitionNo;
                dboState["Notes"] = "";
                console.dir(Url_PurchaseRequisitionState);
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnSendApprove").remove();
                    setTimeout(function () {
                        window.location.href = Url_PurchaseRequisitionList;
                    }, 2000);
                }
            }

            function returnPurchaseRequisitionNew(RequisitionNo) {
                var dboState = new Object();
                dboState["Process"] = "New";
                dboState["Id"] = RequisitionNo;
                dboState["Notes"] = "";
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnReturnNew").remove();
                    setTimeout(function () {
                        window.location.href = window.location.href;
                    }, 2000);
                }
            }

            $("#btnSendApprove").click(function () {
                $("#btnSendApprove").addClass('disabled');
                sendPurchaseRequisitionApprove(var_Id);
                $("#btnSendApprove").removeClass('disabled');
            });

            $("#btnReturnNew").click(function () {
                $("#btnReturnNew").addClass('disabled');
                returnPurchaseRequisitionNew(var_Id);
                $("#btnReturnNew").removeClass('disabled');
            });

            if (var_Id > 0) {
                loadPurchaseRequisitionList(var_Id);
                if (var_PurchaseRequisitionState != "Yeni") {
                    loadPurchaseRequisitionApprove(var_Id);
                }
            }

            if (var_PurchaseRequisitionState == "Yeni" || var_PurchaseRequisitionState == null) {
                loadPurchaseRequisitionDetail(var_Id);
            }


            $(".purchaseRequisitionDetail").click(function () {
                var varRequisitionNo = $(this).attr("data-id");
                var varPurchaseRequisitionApproveId = $(this).attr("data-approveid");
                var Ajax_PurchaseRequisitionList = $.fn.ajaxprocess(Url_PurchaseRequisitionList, { RequisitionNo: varRequisitionNo, PurchaseRequisitionApproveId: varPurchaseRequisitionApproveId });
                if ($("#purchaseRequisitionPending").length) {
                    $("#purchaseRequisitionPending").remove();
                }
                var Dynamic = '<div id="purchaseRequisitionPending" class="modal purchaserequisitionmodal fade" role="dialog" aria-hidden="true">' + Ajax_PurchaseRequisitionList + '</div>';
                $(Dynamic).modal();
            });

            $("body").delegate(".purchaseRequisitionState", "click", function () {
                var btnClick = $(this);
                var pendingCount = $("#tblApprovePurchaseRequisition tbody").find("tr").length;
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-state");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = $("#Notes").val();
                var var_Message = "Satın almanın tümünü " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_PurchaseRequisitionStateChange = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                    if (Ajax_PurchaseRequisitionStateChange.Status) {
                        $('#purchaseRequisitionPending').modal('hide');
                        $("#tblApprovePurchaseRequisition tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == var_RequisitionNo) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divPurchaseRequisitionApprove").addClass("hidden");
                                }
                            }
                        });
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    } else {
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    }
                }, function () { });
            });
        },
        PurchaseRequisitionPending: function () {
            $(".purchaseRequisitionDetail").click(function () {
                var varRequisitionNo = $(this).attr("data-id");
                var varPurchaseRequisitionApproveId = $(this).attr("data-approveid");
                var Ajax_PurchaseRequisitionList = $.fn.ajaxprocess(Url_PurchaseRequisitionList, { RequisitionNo: varRequisitionNo, PurchaseRequisitionApproveId: varPurchaseRequisitionApproveId });
                if ($("#purchaseRequisitionPending").length) {
                    $("#purchaseRequisitionPending").remove();
                }
                var Dynamic = '<div id="purchaseRequisitionPending" class="modal purchaserequisitionmodal fade" role="dialog" aria-hidden="true">' + Ajax_PurchaseRequisitionList + '</div>';
                $(Dynamic).modal();
            });
        },
        PurchaseRequisitionPendingList: function () {
            $('#tblPurchaseRequisitionDetail').dataTable({
                responsive: true,
                scrollY: "480px",
                autoWidth: false,
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                },
                lengthMenu: [
                    [25, 50, 100, -1],
                    [25, 50, 100, "Tümü"] // change per page values here
                ]
            });
            $("body").delegate(".purchaseRequisitionState", "click", function () {
                var btnClick = $(this);
                var pendingCount = $("#tblApprovePurchaseRequisition tbody").find("tr").length;
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-state");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = $("#Notes").val();
                var var_Message = "Satın almanın tümünü " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_PurchaseRequisitionStateChange = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                    if (Ajax_PurchaseRequisitionStateChange.Status) {
                        $('#purchaseRequisitionPending').modal('hide');
                        $("#tblApprovePurchaseRequisition tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == var_RequisitionNo) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divPurchaseRequisitionApprove").addClass("hidden");
                                }
                            }
                        });
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    } else {
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    }
                }, function () { });
            });
        },
        PurchaseRequisitionList: function () {
            $('#tblApprovePurchaseRequisitionLists').dataTable({
                responsive: true,
                scrollY: "480px",
                autoWidth: false,
                "language": {
                    "emptyTable": "Gösterilecek veri yok",
                    "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                    "infoEmpty": "Gösterilecek veri yok",
                    "infoFiltered": "(filtered1 from _MAX_ total records)",
                    "lengthMenu": "Kayıt Sayısı _MENU_",
                    "search": "Ara:",
                    "zeroRecords": "Eşleşen kayıt bulunamadı",
                    "paginate": {
                        "previous": "Önceki",
                        "next": "Sonraki",
                        "last": "Son",
                        "first": "İlk"
                    }
                },
                lengthMenu: [
                    [25, 50, 100, -1],
                    [25, 50, 100, "Tümü"] // change per page values here
                ]
            });
            var totalSum = $.fn.ajaxprocess(Url_PurchaseRequisitionTotal.replace("RequisitionNoVal", var_Id));
            $(".purchaserequisitionsum").text(totalSum);

            function loadPurchaseRequisitionDetail(RequisitionNo) {
                $("#divPurchaseRequisitionDetail").removeClass("hidden");
                $("#divPurchaseRequisitionDetail").find("#detail").html($.fn.ajaxprocess(Url_PurchaseRequisitionDetail.replace("RequisitionNoVal", RequisitionNo).replace("IdVal", "0")));
            }

            function loadPurchaseRequisitionApprove(RequisitionNo) {
                $("#divPurchaseRequisitionApprove").removeClass("hidden");
                $("#divPurchaseRequisitionApprove").find("#list").html($.fn.ajaxprocess(Url_PurchaseRequisitionApproveStep.replace("RequisitionNoVal", RequisitionNo)));
            }

            function loadPurchaseRequisitionList(RequisitionNo) {
                $("#divPurchaseRequisitionDetail").removeClass("hidden");
                $("#divPurchaseRequisitionDetail").find("#list").html($.fn.ajaxprocess(Url_PurchaseRequisitionList.replace("RequisitionNoVal", RequisitionNo)));
            }

            function sendPurchaseRequisitionApprove(RequisitionNo) {
                var dboState = new Object();
                dboState["Process"] = "SendApprove";
                dboState["Id"] = RequisitionNo;
                dboState["Notes"] = "";
                console.dir(Url_PurchaseRequisitionState);
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnSendApprove").remove();
                    setTimeout(function () {
                        window.location.href = Url_PurchaseRequisitionList;
                    }, 2000);
                }
            }

            function returnPurchaseRequisitionNew(RequisitionNo) {
                var dboState = new Object();
                dboState["Process"] = "New";
                dboState["Id"] = RequisitionNo;
                dboState["Notes"] = "";
                var Ajax_SendApprove = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                alertify.alert(Ajax_SendApprove.Content);
                if (Ajax_SendApprove.Status) {
                    $("#btnReturnNew").remove();
                    setTimeout(function () {
                        window.location.href = window.location.href;
                    }, 2000);
                }
            }

            $("#btnSendApprove").click(function () {
                $("#btnSendApprove").addClass('disabled');
                sendPurchaseRequisitionApprove(var_Id);
                $("#btnSendApprove").removeClass('disabled');
            });

            $("#btnReturnNew").click(function () {
                $("#btnReturnNew").addClass('disabled');
                returnPurchaseRequisitionNew(var_Id);
                $("#btnReturnNew").removeClass('disabled');
            });

            if (var_Id > 0) {
                loadPurchaseRequisitionList(var_Id);
                if (var_PurchaseRequisitionState != "Yeni") {
                    loadPurchaseRequisitionApprove(var_Id);
                }
            }

            if (var_PurchaseRequisitionState == "Yeni" || var_PurchaseRequisitionState == null) {
                loadPurchaseRequisitionDetail(var_Id);
            }


            $(".purchaseRequisitionDetail").click(function () {
                var varRequisitionNo = $(this).attr("data-id");
                var varPurchaseRequisitionApproveId = $(this).attr("data-approveid");
                var Ajax_PurchaseRequisitionList = $.fn.ajaxprocess(Url_PurchaseRequisitionList, { RequisitionNo: varRequisitionNo, PurchaseRequisitionApproveId: varPurchaseRequisitionApproveId });
                if ($("#purchaseRequisitionPending").length) {
                    $("#purchaseRequisitionPending").remove();
                }
                var Dynamic = '<div id="purchaseRequisitionPending" class="modal purchaserequisitionmodal fade" role="dialog" aria-hidden="true">' + Ajax_PurchaseRequisitionList + '</div>';
                $(Dynamic).modal();
            });

            $("body").delegate(".purchaseRequisitionState", "click", function () {
                var btnClick = $(this);
                var pendingCount = $("#tblApprovePurchaseRequisition tbody").find("tr").length;
                var dboState = new Object();
                dboState["Process"] = $(this).attr("data-state");
                dboState["Id"] = $(this).attr("data-id");
                dboState["Notes"] = $("#Notes").val();
                var var_Message = "Satın almanın tümünü " + (dboState.Process == "Approve" ? "Onaylamak" : "Reddetmek") + " istediğinize emin misiniz?";
                alertify.confirm(var_Message, function () {
                    var Ajax_PurchaseRequisitionStateChange = $.fn.ajaxprocess(Url_PurchaseRequisitionState, { Params: dboState });
                    if (Ajax_PurchaseRequisitionStateChange.Status) {
                        $('#purchaseRequisitionPending').modal('hide');
                        $("#tblApprovePurchaseRequisition tbody").find("tr").each(function () {
                            var eId = $(this).attr("data-id");
                            if (eId == var_RequisitionNo) {
                                $(this).remove();
                                if (pendingCount == 1) {
                                    $("#divPurchaseRequisitionApprove").addClass("hidden");
                                }
                            }
                        });
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    } else {
                        alertify.alert(Ajax_PurchaseRequisitionStateChange.Content);
                    }
                }, function () { });
            });

        },
        PurchaseRequisitionDetail: function () {
            var subform = $(".subform");
            $.validator.unobtrusive.parse(subform);
            if ($('.date-picker-purchaserequisition').length) {
                var sDate = $("#hfMinDate").val();
                var eDate = $("#hfMaxDate").val();

                $.fn.datepicker.dates.tr = {
                    days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
                    daysShort: ["Pz", "Pzt", "Sal", "Çrş", "Prş", "Cu", "Cts"],
                    daysMin: ["Pz", "Pzt", "Sa", "Çr", "Pr", "Cu", "Ct"],
                    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
                    monthsShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
                    today: "Bugün",
                    clear: "Temizle",
                    weekStart: 1,
                    format: "dd.mm.yyyy"
                };
                $('.date-picker-purchaserequisition').datepicker({
                    autoclose: true,
                    format: 'dd.mm.yyyy',
                    language: "tr",
                    startDate: sDate,
                    endDate: eDate
                });
            }
            $('.currency').change(function () {
                if ($('.currency').selectpicker('val') != "YTL") {
                    $(".feerate").val('00');
                    $("#BuyUnitPrice").val("00");
                } else {
                    $("#BuyUnitPrice").val("00");
                    $("#CurrencyRate").val('00');
                }
            });
            $("#CurrencyRate").change(function () {
                feeCalc();
            });
            $("#CurrencyCode").change(function () {
                feeCalc();
            });
            $("#BuyUnitPrice").keyup(function () {
                feeCalc();
            });

            if ($('.bs-select').length) {
                $('.bs-select').selectpicker({
                    language: 'tr',
                    liveSearch: true
                });
            }
            function feeCalc() {
                $("#BuyUnitPrice").val($("#BuyUnitPrice").val().replace(".", ","));
                var var_amount = parseFloat($("#BuyUnitPrice").val().replace(",", "."));
                var var_feeSelected = $('#CurrencyRate option:selected').text();
                var var_feerate = 1;
                if (var_feeSelected != "KDV'siz" && var_feeSelected != "Seçiniz") {
                    var_feerate = ((parseFloat($('#CurrencyRate option:selected').text().replace("%", "").replace("KDV", "").replace(" ", "")) / 100) + 1)
                }
                if (var_feeSelected == "KDV'siz") {
                    $(".purchaserequisitionvoucherno").val("-");
                }
                var var_feeamount = var_amount - (var_amount / var_feerate);
                $("#BuyUnitPrice").val(var_feeamount.toFixed(2).replace(".", ","));
            }
        }
    }
}();