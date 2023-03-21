KvkGrid = function() {
    return {
        init: function () {
            $.extend($.fn.bootstrapTable.defaults,
                {
                    classes: "table",
                    totalField: "Count",
                    dataField: "Data",
                    method: "POST",
                    locale: "tr-TR",
                    cache: false,
                    pageSize: 20,
                    searchTimeOut: 1500,
                    sortOrder: "desc",
                    pageList: [20,50, 100,250, "All"],
                    exportDataType: "all",
                    cookie: true,
                    cookiesEnabled: [
                        "bs.table.columns"
                    ],
                    queryParams: function(params) {
                        var filterParameter = [];
                        var filterIsInput;
                        if (params.filter !== undefined) {
                            var b = JSON.parse(params.filter);
                            for (var key in b) {
                                if (b.hasOwnProperty(key)) {
                                    if (b[key] !== "") {
                                        filterIsInput = $(".bootstrap-table-filter-control-" + key).is("input");
                                        filterParameter.push({
                                            'PropertyName': key,
                                            'Value': b[key].trim(),
                                            'FilterOperator': filterIsInput === false ? "EqualTo" : "Contains"
                                        });
                                    }
                                }
                            }
                        }
                        if (params.search !== undefined) {
                            var a = params.search.split(";");
                            for (var i = 0; i < a.length; i++) {
                                var fieldDesc = a[i].split(",");
                                if (fieldDesc.length === 2) {
                                    filterIsInput = $(".bootstrap-table-filter-control-" + fieldDesc[0]).is("input");
                                    filterParameter.push({
                                        'PropertyName': fieldDesc[0],
                                        'Value': fieldDesc[1].trim(),
                                        'FilterOperator': filterIsInput === false ? "EqualTo" : "Contains"
                                    });
                                }
                            }
                        }
                        return {
                            Limit: params.limit,
                            OffSet: params.offset,
                            Order: params.order,
                            Filters: filterParameter,
                            Sort: params.sort === null ? "1" : params.sort
                        };
                    },
                    sortable: true,
                    onLoadError: function(status, res) {
                        $(".table").unblock();
                        errorParse(status, res);
                    }
                });

            $.fn.dateFormatter = function(value) {
                var convertedDate = moment(value);
                if (moment(convertedDate).year() > 1) {
                    if (convertedDate.format("HH") > 0) {
                        return convertedDate.format("DD.MM.YYYY HH:mm");
                    } else {
                        return convertedDate.format("DD.MM.YYYY");
                    }
                } else {
                    return convertedDate.format("DD.MM.YYYY");
                }
            };
            $.fn.moneyFormatter = function(value) {
                return $.fn.formatMoney(value);
            };

            $.fn.percentFormatter = function(value) {
                return "%" + value;
            };

            $.fn.moneyBasicFormatter = function(value) {
                return $.fn.formatNumber(value, 0, 2);
            };

            $.fn.allActionFormatter = function() {
                return "<button class=\"btn btn-xs btn-primary detail\" type=\"button\"><i class=\"fa fa-edit\"></i></button>" +
                    "<button class=\"btn btn-xs red remove\" type=\"button\"><i class=\"fa fa-minus\"></i></button>";
            };
            $.fn.disableCheckboxFormatter = function(value, row, index) {
                return {
                    disabled: true
                };
            };

            $.fn.partNoAndDescription = function (value, row, index) {
                return row["PartNo"] + " - " + row["PartDescription"];
            };

            $.fn.detailActionFormatter = function() {
                return "<button class=\"btn btn-xs btn-primary detail\" type=\"button\"><i class=\"fa fa-edit\"></i></button>";
            };

            $.fn.removeActionFormatter = function() {
                return "<button class=\"btn btn-xs red remove\" type=\"button\"><i class=\"fa fa-minus\"></i></button>";
            };

            $.fn.imageFormatter = function(value) {
                return "<a data-img='" + value + "' class='imgShow'>Görsel</>";
            };

            $.fn.isActiveFormatter = function(value) {
                return value === 1 ? "Aktif" : "Pasif";
            };
            $.fn.actionEvents = {
                'click .detail': function() {
                    var parentTable = $(this).parents("table");
                    var detailMethod = parentTable.data("detail-method");
                    var tableId = parentTable.attr("id");
                    var uniqueid = $(this).parents("tr").data("uniqueid");
                    var detailUrl = $(this).parents("table").data("detail-url")
                        .replace("contentId", $(this).parents("tr").data("uniqueid"));
                    if (detailMethod === "redirect") {
                        window.location = detailUrl;
                    } else if (detailMethod === "modal") {
                        $.fn.modalOpen(detailUrl, "Detaylar");
                    } else if (detailMethod === "contentDiv") {
                        var subModalName = tableId.replace("tbl", "");
                        var loadMethod =
                            (RetailMain.settings.ActiveController.charAt(0).toLowerCase() +
                                    RetailMain.settings.ActiveController.substr(1)) +
                                "." +
                                (subModalName.charAt(0).toLowerCase() + subModalName.substr(1)) +
                                "Load";
                        executeFunction(loadMethod, uniqueid);
                    } else if (detailMethod === "outputDiv") {
                        $("#output").load(detailUrl);
                    }
                },
                'click .remove': function(event, value, row) {
                    var parentTable = $(this).parents("table");
                    var removeUrl = parentTable.data("remove-url");
                    var uniqueId = $(this).parents("tr").data("uniqueid");
                    if (uniqueId === undefined) {
                        var virtualUniqueKey = parentTable.data("virtual-key");
                        parentTable.bootstrapTable("refresh");
                    } else {
                        alertify.confirm("Seçili kaydı silmek istediğinizden emin misiniz?",
                            function() {
                                var removeReturn = $.fn.postAjaxProcess(removeUrl, { id: uniqueId });
                                if (removeReturn.Success) {
                                    parentTable.bootstrapTable("refresh");
                                    alertify.notify(removeReturn.Message,"success");
                                } else {
                                    alertify.notify(removeReturn.Message, "error");
                                }
                            },
                            function() {});

                    }
                }
            };
        }
    }
}();