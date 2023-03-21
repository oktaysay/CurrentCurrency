tools = function () {
    return {
        blockPage: function (message) {
            $.blockUI({ message: message });
        },
        unBlockPage: function () {
            $.unblockUI();
        },
        blockElement: function (element, message) {
            $(element).blockUI({ message: message });
        },
        unblockElement: function (element) {
            $(element).unblockUI();
        },
        modalLoad: function (element) {
            var loadUrl = $(element).attr("data-url");
            var loadTitle = $(element).attr("data-title");
            var loadedHtml = $.fn.getAjaxProcess(loadUrl);
            $("#global-modal").find(".modal-title").html(loadTitle);
            $("#global-modal").find(".modal-body").html(loadedHtml);
            $("#global-modal").modal("show");
        }
    };
}();

$.fn.toObject = function () {
    var b = new Object;
    var c = $(this).find(":input:not(.disarida)").get();
    $.each(c,
        function () {
            var fieldName = this.name.indexOf(".") > 0 ? this.name.split(".")[1] : this.name;
            b[encodeURIComponent(fieldName)] = $(this).val().trim();
        });
    return b;
};

function executeFunctionByName(functionName) {
    var currentWindow = window;
    var args = [].slice.call(arguments).splice(2);
    var namespaces = functionName.split(".");
    var func = namespaces.pop();
    for (var i = 0; i < namespaces.length; i++) {
        currentWindow = currentWindow[namespaces[i]];
    }
    return currentWindow[func]();
}

$.fn.formatMoney = function (number) {
    return number.toLocaleString("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 });
};
$.fn.formatNumber = function (number) {
    return number.toLocaleString("tr-TR", { minimumFractionDigits: 2 });
};
$.fn.postAjaxProcess = function (sendUrl, sendData) {
    var element = this[0] === window ? $("body") : $(this);
    return element.ajaxProcess(sendUrl, sendData, "POST", false, false, null);
};
order = function () {
    return {
        Url: {
            Report: "",
            ReportDetail:"",
            Main: "",
            Control: "",
            Cancel: "",
            Release: "",
            PaymentList: "",
            LineList: "",
            Summary: "",
            Country: "",
            ProductPart: "",
            PaymentTypeDetail: "",
            ShipmentDetail: "",
            ShipmentComplete: "",
            ShipmentClear: "",
            SendInvoiceRetry:"",
            CancelReservation: "",
            ConnectDelnoteToInvoice: "",
            IsEInvoiceCustomer: "",
            DiscountDetail: "",
            DiscountList: ""
        },
        create: function() {
            return {
                Settings: {
                    OrderNo: "",
                    ActiveTab: "",
                    ValidateForm: false,
                    ButtonLoadText: "",
                    CurrentState:""
                },
                initWizard: function() {
                    var btnRelease = $("<button></button>").html("<i class=\"fa fa-check\" style=\"margin-right:5px;\"></i>Siparişi tamamla")
                        .addClass("btn blue btn-release")
                        .on("click",
                            function() {
                                if (!$(this).hasClass("disabled")) {
                                    order.create.setRelease(this);
                                }
                            });
                    var btnCancel = $("<button></button>").html("<i class=\"fa fa-close\" style=\"margin-right:5px;\"></i>Vazgeç/İptal Et")
                        .addClass("btn red btn-cancel")
                        .on("click",
                            function() {
                                if (!$(this).hasClass("disabled")) {
                                    order.create.setCancel(this);
                                }
                            });
                    var btnDiscount = $("<button></button>").html("<i class=\"fa fa-gift\" style=\"margin-right:5px;\"></i>İndirim Ekle")
                        .addClass("btn green btn-discount")
                        .on("click",
                            function () {
                                if (!$(this).hasClass("disabled")) {
                                    order.create.initDiscount(this);
                                }
                            });
                    $("#customerOrderWizard").smartWizard({
                        keyNavigation: false,
                        transitionEffect: "fade",
                        showStepURLhash: true,
                        useURLhash: true,
                        theme: "arrows",
                        toolbarSettings: {
                            toolbarPosition: "bottom",
                            toolbarExtraButtons: [btnRelease, btnCancel, btnDiscount]
                        },
                        lang: {
                            next: "Sonraki adıma geç",
                            previous: "Önceki adım"
                        }
                    });

                    $("#customerOrderWizard").on("leaveStep",
                        function(e, anchorObject, stepNumber, stepDirection) {
                            if (stepDirection === "forward") {
                                var saveButton = $("#" + order.create.Settings.ActiveTab).find(".save-form");
                                var formElement = $(saveButton).attr("data-form");
                                var triggerCall = $(saveButton).attr("data-trigger");
                                var continueStep = order.create.stepChangeControl(stepNumber);
                                if (continueStep) {
                                    if (triggerCall !== null && triggerCall !== undefined) {
                                        var returnData = executeFunctionByName(triggerCall);
                                        return returnData;
                                    } else {
                                        return true;
                                    }
                                } else {
                                    return false;
                                }
                            }
                            return true;
                        });
                    $("#customerOrderWizard").on("showStep",
                        function(e, anchorObject, stepNumber, stepDirection, stepPosition) {
                            order.create.setTabSettings(stepNumber);
                        });
                    $(".sw-btn-prev").addClass("epos").html("<i class=\"fa fa-angle-left\"></i> Önceki adım");
                    $(".sw-btn-next").addClass("epos").html("Sonraki adım <i class=\"fa fa-angle-right\"></i>");
                },
                setTabSettings: function (stepNumber) {
                    switch (stepNumber) {
                    case 0:
                        order.create.initCustomer();
                        break;
                    case
                        1:
                        order.create.initLine();
                        break;
                    case
                        2:
                        order.create.initPayment();
                        break;
                    case
                        3:
                        order.create.initSummary();
                        break;
                    }
                },
                invoiceType: function (assocationNo) {
                    var invoiceType = $.fn.postAjaxProcess(order.Url.IsEInvoiceCustomer, { assocationNo: assocationNo });
                    $("#invoiceType").removeClass("red");
                    $("#invoiceType").removeClass("blue");
                    if (invoiceType.Success) {
                        $("#invoiceType").text(invoiceType.Message);
                        $("#invoiceType").addClass("red");
                    } else {
                        $("#invoiceType").text(invoiceType.Message);
                        $("#invoiceType").addClass("blue");
                    }
                },
                initDiscount: function () {
                    if (order.create.Settings.OrderNo !== "") {
                        order.Url.DiscountList = order.Url.DiscountList.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.DiscountDetail = order.Url.DiscountDetail.replace("varOrderNo", order.create.Settings.OrderNo);
                        $('#divDiscount').modal("show");
                        $('#divDiscount').on('shown.bs.modal', function () {
                            var outputDetail = $.fn.postAjaxProcess(order.Url.DiscountDetail, { orderNo: order.create.Settings.OrderNo });
                            $("#divDiscount").find(".modal-dialog").html(outputDetail);
                            $("#tblDiscount").attr("data-url", order.Url.DiscountList);
                            $("#tblDiscount").bootstrapTable();
                            dropdown.init($('#divDiscount'));
                            PluginSettings.moneySpinSettings();


                            $("#tblDiscount").on("refresh.bs.table",
                                function (data) {
                                    $("#tblLines").bootstrapTable("refresh");
                                    order.create.calcSummary();
                                });
                            $('#divDiscount').on('hidden.bs.modal', function () {
                                $("#divDiscount").find(".modal-dialog").empty();
                            });
                            $("#btnDiscountClose").click(function () {
                                $("#divDiscount").modal("hide");
                            });
                        });
                    }
                },
                initLine: function() {
                    order.create.Settings = {
                        ActiveTab: "Line",
                        ButtonLoadText: "Satır ekleniyor",
                        ValidateForm: false
                    };
                    $(".btn-release").addClass("hidden disabled");
                    $(".btn-discount").addClass("hidden disabled");
                    $("#tblLines").bootstrapTable("refresh");
                },
                initPayment: function () {
                    order.create.Settings = {
                        ActiveTab: "Payment",
                        ButtonLoadText: "Ödeme ekleniyor",
                        ValidateForm: false
                    };
                    $(".btn-release").addClass("hidden disabled");
                    $(".btn-discount").removeClass("hidden disabled");

                    $("#tblPayments").bootstrapTable("refresh");
                },
                initCustomer: function() {
                    order.create.Settings = {
                        ActiveTab: "Customer",
                        ButtonLoadText: "Müşteri bilgileri kaydediliyor",
                        ValidateForm: true
                    };
                    $(".btn-discount").addClass("hidden disabled");
                    $(".btn-release").addClass("hidden disabled");
                    order.create.invoiceType($("#IdentityNumber").val().trim());
                },
                initSummary: function() {
                    order.create.Settings = {
                        activeTab: "Summary",
                        ButtonLoadText: "Sipariş tamamlanıyor",
                        ValidateForm: false
                    };
                    $(".btn-release").removeClass("hidden disabled");
                    $(".btn-cancel").removeClass("hidden disabled");
                    $(".btn-discount").addClass("hidden disabled");
                    if (order.create.Settings.OrderNo !== "") {
                        $("#tblSummaryLines").attr("data-url", order.Url.LineList);
                        $("#tblSummaryLines").bootstrapTable("refreshOptions", { url: order.Url.LineList });
                        $("#tblSummaryLines").bootstrapTable("refresh");
                        $("#tblSummaryLines").bootstrapTable();
                        $("#tblSummaryPayments").attr("data-url", order.Url.PaymentList);
                        $("#tblSummaryPayments").bootstrapTable("refreshOptions", { url: order.Url.PaymentList });
                        $("#tblSummaryPayments").bootstrapTable("refresh");
                        $("#tblSummaryPayments").bootstrapTable();
                    }
                },
                loadOrder: function () {
                    if (order.create.Settings.OrderNo !== "") {
                        order.Url.PaymentList = order.Url.PaymentList.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.LineList = order.Url.LineList.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.Summary = order.Url.Summary.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.ShipmentDetail = order.Url.ShipmentDetail.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.DiscountDetail = order.Url.DiscountDetail.replace("varOrderNo", order.create.Settings.OrderNo);
                        order.Url.DiscountList = order.Url.DiscountList.replace("varOrderNo", order.create.Settings.OrderNo);
                        $(".caption").text(order.create.Settings.OrderNo + " - Sipariş detayları");
                        $(".orderNo").val(order.create.Settings.OrderNo);
                        $(".btn-cancel").attr("data-orderno", order.create.Settings.OrderNo);
                        $(".btn-release").attr("data-orderno", order.create.Settings.OrderNo);
                        $("#summaryLink").attr("data-content-url", order.Url.Summary);
                        var lineListUrl = order.Url.LineList.replace("varOrderNo", order.create.Settings.OrderNo);
                        $("#tblLines").attr("data-url", lineListUrl);
                        $("#tblLines").bootstrapTable("refreshOptions", { url: lineListUrl });
                        $("#tblLines").bootstrapTable("refresh");

                        $("#tblPayments").attr("data-url", order.Url.PaymentList);
                        $("#tblPayments").bootstrapTable("refreshOptions", { url: order.Url.PaymentList });
                        $("#tblPayments").bootstrapTable("refresh");

                        $("#summaryLink").attr("data-content-url", order.Url.Summary);
                    }
                },
                calcSummary: function() {
                    var lineList = $("#tblLines").bootstrapTable("getData");
                    var paymentList = $("#tblPayments").bootstrapTable("getData");
                    var netAmount = 0.0;
                    var vatAmount = 0.0;
                    var grossAmount = 0.0;
                    var paymentAmount = 0.0;
                    var paymentRemainingAmount = 0.0;
                    $.each(lineList,
                        function(i, item) {
                            netAmount = netAmount + item["NetAmount"];
                            grossAmount = grossAmount + item["GrossAmount"];
                            vatAmount = grossAmount - netAmount;
                        });
                    $.each(paymentList,
                        function (i, item) {
                            paymentAmount = paymentAmount + item["Amount"];
                        });
                    paymentRemainingAmount = grossAmount - paymentAmount;
                    $("#netAmount").html($.fn.formatMoney(netAmount));
                    $("#vatAmount").html($.fn.formatMoney(vatAmount));
                    $("#paymentRemainingAmount").html("Kalan : " + $.fn.formatMoney(paymentRemainingAmount));
                    $("#paymentRemainingAmount").attr("data-amount", $.fn.formatNumber(paymentRemainingAmount));
                    $("#grossAmount").html($.fn.formatMoney(grossAmount));
                },
                sendInvoiceRetry: function (element) {
                    var orderNo = $(element).data("orderno");
                    alertify.confirm("Faturayı tekrar GİB'e göndermek istediğinizden emin misiniz?",
                        function () {
                            $(element).attr("disabled", "disabled");
                            tools.blockPage("Siparişiniz kasaya iletiliyor");
                            if (orderNo === "" || orderNo === undefined) {
                                tools.unBlockPage();
                                alertify.alert(
                                    "GİB'e Gönderilecek sipariş bulunamadı. Lütfen kontrol ederek tekrar deneyiniz.");
                            } else {
                                var returnData = $.fn.postAjaxProcess(order.Url.SendInvoiceRetry,
                                    { orderNo: orderNo });
                                tools.unBlockPage();
                                if (returnData.Success) {
                                    setTimeout(function () {
                                            window.refresh();
                                        },
                                        RetailMain.settings.BeforeRedirectTime);
                                } else {
                                    alertify.alert(returnData.Message);
                                }
                                tools.unBlockPage();
                            }
                        });
                },
                setRelease: function (element) {
                    var orderNo = $(element).data("orderno");
                    alertify.confirm("İşlem yapmakta olduğunuz siparişi tamamlamak istediğinize emin misiniz?",
                        function() {
                            tools.blockPage("Siparişiniz tamamlanıyor");
                            if (orderNo === "" || orderNo === undefined) {
                                tools.unBlockPage();
                                alertify.alert(
                                    "Tamamlanacak sipariş bulunamadı. Lütfen kontrol ederek tekrar deneyiniz.");
                            } else {
                                var returnData = $.fn.postAjaxProcess(order.Url.Release,
                                    { orderNo: orderNo });
                                if (returnData.Success) {
                                    alertify.notify(returnData.Message, "success");
                                    setTimeout(function() {
                                            window.location = order.Url.ShipmentDetail;
                                        },
                                        RetailMain.settings.BeforeRedirectTime);
                                } else {
                                    tools.unBlockPage();
                                    alertify.alert(returnData.Message);
                                }
                            }
                        });
                },
                setCancel: function (element) {
                    var orderNo = $(element).data("orderno");
                    alertify.confirm("İşlem yapmakta olduğunuz siparişi iptal edilecek emin misiniz?",
                        function() {
                            tools.blockPage("Sipariş iptal ediliyor");
                            if (orderNo === "" || orderNo === undefined) {
                                alertify.notify("Sipariş iptal edildi", "success");
                                window.location = order.Url.Report;
                                tools.unBlockPage();
                            } else {
                                var returnData = $.fn.postAjaxProcess(order.Url.Cancel,
                                    { orderNo: orderNo });
                                if (returnData.Success) {
                                    alertify.notify(returnData.Message, "success");
                                    setTimeout(function () {
                                            window.location = order.Url.Report;
                                        },
                                        RetailMain.settings.BeforeRedirectTime);
                                } else {
                                    alertify.alert(returnData.Message);
                                }
                                tools.unBlockPage();
                            }
                        });
                },
                addCustomer: function() {
                    var isValid = $("#frmCustomer").valid();
                    if (!isValid) {
                        return false;
                    }
                    tools.blockPage("Sipariş oluşturuluyor");
                    var returnedType = true;
                    var objCustomer = $("#frmCustomer").toObject();
                    var addUrl = $("#frmCustomer").attr("action");
                    var returnAdd = $.fn.postAjaxProcess(addUrl, objCustomer);
                    tools.unBlockPage();
                    if (returnAdd.Success) {
                        order.create.Settings.OrderNo = returnAdd.ReturnId;
                        order.create.loadOrder();
                    } else {
                        alertify.alert(returnAdd.Message);
                    }
                    returnedType = returnAdd.Success;
                    tools.unBlockPage();
                    order.create.loadOrder();
                    return returnedType;
                },
                addPayment: function () {
                    var isValid = $("#frmPayment").valid();
                    if (isValid) {
                        $("#Amount").val($("#Amount").val().trim().replace(".", ""));
                        var lineObject = $("#frmPayment").toObject();
                        var addUrl = $("#frmPayment").attr("action");
                        lineObject.Amount = lineObject.Amount.replace(".", "");
                        console.log(lineObject.Amount);
                        var returnAdd = $.fn.postAjaxProcess(addUrl, { model: lineObject });
                        if (returnAdd.Success) {
                            $("#tblPayments").bootstrapTable("refresh");
                            order.create.calcSummary();
                        } else {
                            alertify.alert(returnAdd.Message);
                        }
                        return returnAdd.Success;
                    }
                    return false;
                },
                addDiscount: function () {
                    var isValid = $("#frmDiscount").valid();
                    if (isValid) {
                        var lineObject = $("#frmDiscount").toObject();
                        var addUrl = $("#frmDiscount").attr("action");
                        var returnAdd = $.fn.postAjaxProcess(addUrl, { model: lineObject });
                        if (returnAdd.Success) {
                            $("#tblDiscount").bootstrapTable("refresh");
                            $("#tblLines").bootstrapTable("refresh");
                            order.create.calcSummary();
                        } else {
                            alertify.alert(returnAdd.Message);
                        }
                        return returnAdd.Success;
                    }
                    return false;
                },
                addLine: function(element) {
                    var lineObject = $("#frmLine").toObject();
                    var addUrl = $("#frmLine").attr("action");
                    if (lineObject.PartNo === "") {
                        alertify.alert("Ürün seçmelisiniz");
                    } else if (lineObject.Quantity <= 0) {
                        alertify.alert("Ürün adedi belirtmelisiniz");
                    } else {
                        var returnAdd = $.fn.postAjaxProcess(addUrl, { model: lineObject });
                        if (returnAdd.Success) {
                            $("#frmLine").find("#Quantity").val("1");
                            $("#tblLines").bootstrapTable("refresh");
                            order.create.calcSummary();
                            $("#frmLine").find("#UnitPrice").val("0");
                            $("#frmLine").find("#FirstPrice").val("");
                        } else {
                            $(element).button('reset');
                            alertify.alert(returnAdd.Message);
                        }
                    }
                },
                editPrice: function () {
                    if ($("#UnitPrice").hasClass("disabled")) {
                        $("#UnitPrice").removeClass("disabled");
                        $("#UnitPrice").removeAttr("readonly");
                        $("#ManualPrice").val("true");
                    } else {
                        $("#ManualPrice").val("false");
                        $("#UnitPrice").addClass("disabled");
                        $("#UnitPrice").val($("#FirstPrice").val().trim());
                        $("#UnitPrice").attr("readonly","readonly");
                    }
                },
                addPaymentRemainingAmount: function (element) {
                    var remainingAmount = $(element).attr("data-amount").replace(".", "");
                    $("#Amount").val(remainingAmount);
                },
                paymentTypeDetailSelect: function (element) {
                    var paymentValue = $("#ShortName :selected").text();
                    $("#DetailCode").val(paymentValue);
                },
                partSelect: function (element) {
                    var selectType = $(element).attr("data-select-type");
                    if (selectType === "PartNo") {
                        $("#Ean").val("");
                        $("#PartDescription").val("");
                        $("#NetAmount").val("");
                        $("#VatAmount").val("");
                        $("#GrossAmount").val("");
                        $("#UnitPrice").val("");
                        $("#Quantity").val("");
                        $("#ManualPrice").val("false");
                    }

                    var searchObject =
                    {
                        partNo: $("#PartNo").val().trim(),
                        serialNo: $("#SerialNo").val().trim(),
                        eanNo: $("#Ean").val().trim()
                    };
                    if (searchObject.partNo !== "" || searchObject.eanNo !== "" || searchObject.serialNo !== "") {
                        tools.blockPage("Ürün bilgileri kontrol ediliyor");
                        setTimeout(function () {
                            var returnData = $.fn.postAjaxProcess(order.Url.ProductPart,
                                {
                                    PartNo: $("#PartNo").val().trim()
                                });
                            if (returnData["PartNo"] !== null) {
                                $("#lineError").addClass("hidden");
                                $("#PartNo").val(returnData["PartNo"]);
                                $("#selectedEan").text("Barkod : " + returnData["EanNo"]);
                                $("#Ean").val(returnData["EanNo"]);
                                $("#PartDescription").val(returnData["Description"]);
                                $("#UnitPrice").val(returnData["SalesPrice"]);
                                $("#FirstPrice").val(returnData["SalesPrice"]);
                                $("#ManualPrice").val("false");
                                $("#Quantity").val("1");
                                dropdown.bundleProductLoad($("#BundlePartNo"),
                                    $("#StoreId").val().trim(),
                                    $("#PartNo").val().trim());
                            } else {
                                $("#lineError").removeClass("hidden");
                                $("#lineError").find("span").html("Ürün bulunamadı");
                                $("#divOrderLine").toClear();
                            }
                            tools.unBlockPage();
                        },
                            RetailMain.settings.AjaxWaitTime);
                    }
                },
                stepChangeControl: function (stepNumber) {
                    var controlType = "Order";
                    switch (stepNumber) {
                    case 0:
                        controlType = "Order";
                        break;
                    case 1:
                        controlType = "Line";

                        break;
                    case 2:
                        controlType = "Payment";
                        break;
                    }
                    var controlReturn = $.fn.postAjaxProcess(order.Url.Control,
                        { orderNo: $(".orderNo").val().trim(), controlType: controlType });
                    if (controlReturn.Success) {
                        return true;
                    } else {
                        alertify.alert(controlReturn.Message);
                        return false;
                    }
                },
                init: function () {
                    tools.blockPage("Sipariş yükleniyor");
                    $("#tblLines").on("load-success.bs.table",
                        function (data) {
                            order.create.calcSummary();
                        });
                    $("#tblLines").on("post-body.bs.table",
                        function (data) {
                            order.create.calcSummary();
                        });
                    $("#tblPayments").on("load-success.bs.table",
                        function (data) {
                            order.create.calcSummary();
                        });
                    $("#tblPayments").on("post-body.bs.table",
                        function (data) {
                            order.create.calcSummary();
                        });
                    $.fn.partDescriptionFormatter = function (value) {
                        return value.replace("HUAWEI ", "");
                    };

                    order.create.initWizard();
                    order.create.loadOrder();
                    order.create.setTabSettings(0);

                    $("#IdentityNumber").change(function () {
                        order.create.invoiceType($(this).val().trim());
                    });


                    tools.unBlockPage();
                }
            };
        }(),
        shipment: function() {
            return {
                Settings: {
                        No: "",
                    ActiveTab: "",
                    ValidateForm: false,
                    ButtonLoadText: ""
                },
                changeShipmentLineStyle: function (eanCode,partNo,quantity) {
                    var currentLine = $("#tblShipmentPart").find("tbody").find("*[data-line-ean='" + eanCode + "']");
                    if (eanCode === "" && partNo!=="") {
                        currentLine = $("#tblShipmentPart").find("tbody").find("*[data-part-no='" + partNo + "']");
                    }
                    var wantedQuantity = parseInt(currentLine.find(".wantedQuantity").text());
                    var currentLineNo = parseInt(currentLine.attr("data-line-no"));
                    var isLastRow = currentLine.attr("data-last-row");
                    var addedQuantity = quantity;
                    if (addedQuantity === wantedQuantity) {
                        currentLine.find(".addSerial").attr("disabled", "disabled");
                        currentLine.find(".SerialNo").attr("disabled", "disabled");
                        currentLine.find(".Quantity").attr("disabled", "disabled");
                        currentLine.addClass("success");
                        if (isLastRow === "False") {
                            var nextRow = $("#tblShipmentPart").find("tbody").find("*[data-line-no='" + parseInt(currentLineNo + 1) + "']");
                            nextRow.find(".SerialNo").val("");
                            nextRow.find(".SerialNo").focus();
                            nextRow.find(".SerialNo").select();
                        }
                    } else if (addedQuantity !== 0) {
                        currentLine.find(".addSerial").removeAttr("disabled");
                        currentLine.find(".SerialNo").removeAttr("disabled");
                        currentLine.find(".Quantity").removeAttr("disabled");
                        currentLine.addClass("warning");
                    } else {
                        currentLine.find(".addSerial").removeAttr("disabled");
                        currentLine.find(".SerialNo").removeAttr("disabled");
                        currentLine.find(".Quantity").removeAttr("disabled");
                        currentLine.removeClass("success");
                        currentLine.removeClass("warning");
                    }
                    currentLine.find(".addedQuantity").text(addedQuantity);
                },
                refreshShipmentPartTable: function () {
                    var allSeries = $("#tblSeriesReservation").bootstrapTable("getData");
                    var nonSeries = $("#tblNonSeriesReservation").bootstrapTable("getData");

                    var totalQuantity = 0;
                    $("#tblShipmentPart").find("tbody tr").each(function () {
                        var linePartNo = $(this).attr("data-part-no");
                        var quantity = $(this).find(".wantedQuantity").val().trim();
                        var partQuantity = 0;
                        var isChanged = false;
                        $.each(allSeries, function (i, item) {
                            if (item["PartNo"] === linePartNo) {
                                isChanged = true;
                                partQuantity = partQuantity + item["QtyReserved"];
                                order.shipment.changeShipmentLineStyle("", item["PartNo"], partQuantity);
                            }
                        });
                        if (isChanged) {
                            $.each(nonSeries, function (i, item) {
                                if (item["PartNo"] === linePartNo) {
                                    partQuantity = totalQuantity + item["Qty"];
                                    order.shipment.changeShipmentLineStyle("", item["PartNo"], partQuantity);
                                }
                            });
                        }
                        if (isChanged === false) {
                            order.shipment.changeShipmentLineStyle("", linePartNo, quantity * -1);
                            partQuantity = partQuantity - quantity;
                        }
                        totalQuantity = totalQuantity + partQuantity;
                    });
                    $(".totalAddedQuantity").text(totalQuantity);
                },
                addSerialNumber: function (element) {
                    tools.blockPage("Ürün kontrol ediliyor. Lütfen bekleyin.");
                    if ($("#shipmentError").hasClass("hidden") === false) {
                        $("#shipmentError").addClass("hidden");
                    }

                    var eanCode = $(element).attr("data-ean");
                    var currentLine = $("#tblShipmentPart").find("tbody").find("*[data-line-ean='" + eanCode + "']");
                    var addUrl = $("#frmReservation").attr("action");
                    var serialNo = currentLine.find(".SerialNo").val().trim();
                    var quantity = parseInt(currentLine.find(".Quantity").val().trim());
                    var shipmentReturn = $.fn.postAjaxProcess(addUrl,
                        { serial: serialNo, ean: eanCode, orderNo: order.shipment.Settings.OrderNo, quantity: quantity });
                    if (!shipmentReturn.Success) {
                        $("#shipmentError").removeClass("hidden");
                        $("#shipmentError").find("span").text(shipmentReturn.Message);
                    } else {
                        currentLine.find(".SerialNo").val("");
                        currentLine.find(".SerialNo").focus();
                        currentLine.find(".SerialNo").select();
                        $("#tblSeriesReservation").bootstrapTable("refresh");
                        if (RetailMain.role.IsTdm===true) {
                            $("#tblNonSeriesReservation").bootstrapTable("refresh");
                        }
                    }
                    tools.unBlockPage();
                },
                complete: function () {
                    alertify.confirm("İşlem yapmakta olduğunuz siparişi faturalandırmak istediğinizden emin misiniz?",
                        function () {
                            tools.blockPage("Sipariş faturası oluşturluyor. Lütfen bekleyin.");
                            var completeReturn = $.fn.postAjaxProcess(order.Url.ShipmentComplete,
                                { orderNo: order.shipment.Settings.OrderNo });

                            if (!completeReturn.Success) {
                                alertify.alert(completeReturn.Message);
                            } else {
                                alertify.alert(completeReturn.Message);
                                setTimeout(function () {
                                    window.location = order.Url.ReportDetail.replace("varOrderno", order.shipment.Settings.OrderNo);
                                }, RetailMain.settings.BeforeRedirectTime);
                            }
                            tools.unBlockPage();
                        });
                },
                clear: function () {
                    alertify.confirm("İşlem yapmakta olduğunuz siparişin tüm rezervelerini kaldırmak istediğinizden emin misiniz?",
                        function () {
                            tools.blockPage("Rezerveler kaldırılıyor. Lütfen bekleyin.");
                            var completeReturn = $.fn.postAjaxProcess(order.Url.ShipmentClear,
                                { orderNo: order.shipment.Settings.OrderNo });

                            if (!completeReturn.Success) {
                                $("#tblSeriesReservation").bootstrapTable("refresh");
                                if (RetailMain.role.IsTdm === true) {
                                    $("#tblNonSeriesReservation").bootstrapTable("refresh");
                                }
                                alertify.alert(completeReturn.Message);
                            } else {
                                alertify.alert(completeReturn.Message);
                            }
                            tools.unBlockPage();
                        });
                },
                init: function () {
                    //PluginSettings.numberSpinSettings();
                    //PluginSettings.select2Settings();

                    //$('#PartSelect').on('select2:select', function (e) {
                    //    var data = e.params.data.id;
                    //    $.each(dataList, function (i, item) {
                    //        if (item["PartNo"] === data) {
                    //            $("#ean").val(item["Ean"]);
                    //            $("#quantity").val("1");
                    //        }
                    //    });
                    //});
                    //$('#PartSelect').select2().select2('val', $('#PartSelect option:eq(0)').val().trim());
                    //$('#PartSelect').trigger('change');


                    $("#tblSeriesReservation").on("load-success.bs.table",
                        function (data) {
                            order.shipment.refreshShipmentPartTable();
                        });
                    $("#tblNonSeriesReservation").on("load-success.bs.table",
                        function (data) {
                            order.shipment.refreshShipmentPartTable();
                        });

                    $("#tblSeriesReservation").on("refresh.bs.table",
                        function (data) {
                            order.shipment.refreshShipmentPartTable();
                        });
                    $("#tblNonSeriesReservation").on("refresh.bs.table",
                        function (data) {
                            order.shipment.refreshShipmentPartTable();
                        });
                    $(".SerialNo").keydown(function (e) {
                        if (e.key === "Tab" || e.key === "Enter") {
                            var value = $(this).val().trim();

                            if (value === "") {
                                return;
                            }
                            var parentRow = $(this).parents("tr").find(".addSerial");
                            order.shipment.addSerialNumber(parentRow);
                            e.preventDefault();
                            return;
                        }
                    });
                }
            };
        }(),
        report: function () {
            return {
                discountReport: function () {
                    return {
                        calcTotalAmount: function () {
                            var data = $("#tblDiscountReport").bootstrapTable("getData");
                            var totalAmount = 0.0;
                            var discountAmount = 0.0;
                            $.each(data,
                                function (i, item) {
                                    totalAmount = totalAmount + item["BaseTotal"];
                                    discountAmount = discountAmount + item["Amount"];
                                });
                            $("#total_amount").text($.fn.formatMoney(totalAmount));
                            $("#discount_amount").text($.fn.formatMoney(discountAmount));
                        },
                        clearTotalAmount: function () {
                            $("#total_amount").text("-");
                            $("#discount_amount").text("-");
                        },
                        init: function () {
                            $("#tblDiscountReport").on("load-success.bs.table",
                                function (data) {
                                    order.report.discountReport.calcTotalAmount();
                                });
                            $("#tblDiscountReport").on("search.bs.table",
                                function (data) {
                                    order.report.discountReport.clearTotalAmount();
                                });
                        }
                    };
                }(),
                payment: function () {
                    return {
                        calcTotalAmount: function () {
                            var data = $("#tblOrderPaymentReport").bootstrapTable("getData");
                            var totalAmount = 0.0;
                            $.each(data,
                                function (i, item) {
                                    totalAmount = totalAmount + item["PaymentAmount"];
                                });
                            $("#total_amount").text($.fn.formatMoney(totalAmount));
                        },
                        clearTotalAmount: function () {
                            $("#total_amount").text("-");
                        },
                        init: function () {
                            $("#tblOrderPaymentReport").on("load-success.bs.table",
                                function (data) {
                                    order.report.payment.calcTotalAmount();
                                });
                            $("#tblOrderPaymentReport").on("search.bs.table",
                                function (data) {
                                    order.report.payment.clearTotalAmount();
                                });
                        }
                    };
                }(),
                part: function () {
                    return {
                        calcTotalAmount: function () {
                            var data = $("#tblOrderPartReport").bootstrapTable("getData");
                            var totalAmount = 0.0;
                            var totalQuantity = 0.0;
                            $.each(data,
                                function (i, item) {
                                    totalAmount = totalAmount + item["GrossAmount"];
                                    totalQuantity = totalQuantity + item["Quantity"];
                                });
                            $("#total_amount").text($.fn.formatMoney(totalAmount));
                            $("#total_quantity").text(totalQuantity);
                        },
                        clearTotalAmount: function () {
                            $("#total_amount").text("-");
                            $("#total_quantity").text("-");
                        },
                        init: function () {
                            $("#tblOrderPartReport").on("load-success.bs.table",
                                function (data) {
                                    order.report.part.calcTotalAmount();
                                });
                            $("#tblOrderPartReport").on("search.bs.table",
                                function (data) {
                                    order.report.part.clearTotalAmount();
                                });
                        }
                    };
                }()
            };
        }()
    };
}();