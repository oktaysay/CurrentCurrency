dropdown = function () {
    return {
        Url: {
            PaymentType: "",
            WarehousePart: "",
            BundleProduct: "",
            DynamicBaseUrl:""
        },
        init: function (element) {
            element.find('*[data-load-type="ajax"]').each(function () {
                var loadElement = $(this);
                var loadTypeMethod = loadElement.attr("data-load-type-method");
                var defaultValue = loadElement.attr("data-default-value");
                var releatedElement = loadElement.attr("data-releated-element");
                var loadUrl = dropdown.Url.DynamicBaseUrl.replace("GetLoading", "Get" + loadTypeMethod);
                if (releatedElement === "" || releatedElement === undefined || releatedElement === null) {
                    var returnData = $.fn.postAjaxProcess(loadUrl);
                    loadElement.empty();
                    $.each(returnData,
                        function (data, item) {
                            loadElement.append("<option value='" + item.Value + "'>" + item.Text + "</option>");
                        });
                    if (defaultValue !== "" && defaultValue !== undefined && defaultValue !== null) {
                        loadElement.val(defaultValue);
                    }
                    loadElement.trigger("change");
                }
            });
        },
        dynamicLoad: function () {
            dropdown.init($("body"));
        },
        countryLoad: function (selectedCity, countyElement) {
            var countryData = $.fn.postAjaxProcess(dropdown.Url.DynamicBaseUrl.replace("GetLoading", "GetCounty"), { city: selectedCity });
            var defaultValue = $(countyElement).attr("data-default-value");
            $(countyElement).empty();
            $.each(countryData,
                function (data, item) {
                    $(countyElement).append("<option value='" + item.Value + "'>" + item.Text + "</option>");
                });
            $(countyElement).val(defaultValue);
        },
        bundleProductLoad: function(bundleElement,customerNo,partNo) {
            var returnData = $.fn.postAjaxProcess(dropdown.Url.BundleProduct,
                {
                    customerNo: customerNo,
                    partNo
                });

            $(bundleElement).empty();
            $.each(returnData,
                function (i, item) {
                    $("#BundlePartNo").append("<option value=" +
                        item["BundlePartNo"] +
                        ">" +
                        item["BundlePartDescription"] +
                        "</option>");
                });

            if (returnData.length === 0) {
                $(bundleElement).attr("disabled", "disabled");
            } else {
                $(bundleElement).removeAttr("disabled", "disabled");
            }
        },
        paymentTypeSelect: function (valueElement) {
            var targetElement = $($(valueElement).data("target"));
            var paymentValue = $(valueElement).val();
            if (paymentValue === "IADE") {
                $("#ReturnOrderNo").removeAttr("disabled");
                $("#DocumentCode").removeAttr("disabled");
                $("#DetailCode").val("");
                $(targetElement).empty();
            } else {
                $("#ReturnOrderNo").attr("disabled", "disabled");
                $("#DocumentCode").attr("disabled", "disabled");
                setTimeout(function () {
                    var returnData = $.fn.postAjaxProcess(dropdown.Url.PaymentType,
                        {
                            paymentType: paymentValue
                        });
                    $(targetElement).empty();
                    $.each(returnData, function (i, item) {
                        $(targetElement).append("<option value='" + item["Value"] + "'>" + item["Text"] + "</option>");
                    });

                    targetElement.val($(targetElement).find("option:first").val());
                    targetElement.trigger('change');
                    tools.unBlockPage();
                },
                    RetailMain.settings.AjaxWaitTime);
            }
        }
    };
}();
