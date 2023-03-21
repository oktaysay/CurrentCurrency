Customer = function () {
    return {
        orderInfo: function () {
            return {
                Url: {
                    Search: ""
                },
                select: function (searchText) {
                    var searchTerm = $($(element).attr("data-search-element")).val().trim();
                    if (searchTerm === "" || searchTerm === undefined) {
                        alertify.alert("Arama yapabilmek için bir parametre yazın");
                        return false;
                    }

                    var resultSearch = $.fn.postAjaxProcess(Customer.orderInfo.Url.Search, { searchTerm: searchTerm });
                    if (resultSearch.length === 1) {
                        var currenCustomer = resultSearch[0];
                        $("#frmCustomer").find("#CustomerPhone").text(currenCustomer["CustomerPhone"]);
                        $("#frmCustomer").find("#CustomerName").text(currenCustomer["CustomerName"]);
                        $("#frmCustomer").find("#TaxOffice").text(currenCustomer["TaxOffice"]);
                        $("#frmCustomer").find("#IdentityNumber").text(currenCustomer["PartNo"]);
                        $("#frmCustomer").find("#CustomerEmail").text(currenCustomer["CustomerEmail"]);
                        $("#frmCustomer").find("#CustomerAddress1").text(currenCustomer["CustomerAddress1"]);
                        $("#frmCustomer").find("#CustomerAddress2").text(currenCustomer["CustomerAddress2"]);
                        $("#frmCustomer").find("#CustomerCounty").text(currenCustomer["CustomerCounty"]);
                        $("#frmCustomer").find("#CustomerCity").text(currenCustomer["CustomerCity"]);
                    }
                },
                typeHeadInit: function () {
                    $.typeahead({
                        debug: false,
                        input: "#CustomerPhone",
                        compression: true,
                        minLength: 2,
                        maxItem: 10,
                        order: "asc",
                        hint: true,
                        searchOnFocus: false,
                        dynamic: true,
                        delay: 500,
                        emptyTemplate: 'Kayıt bulunamadı"{{query}}"',
                        template: '<div class="customer-card">' +
                                    '<div class="card-row"><span class="column">Telefon</span><span class="value">{{CustomerPhone}}</span></div>' +
                                    '<div class="card-row"><span class="column">Müşteri</span><span class="value">{{CustomerName}}</span></div>' +
                                    '<div class="card-row"><span class="column">Vergi Dai. - No</span><span class="value">{{TaxOffice}} - {{IdentityNumber}}</span></div>' +
                                    '<div class="card-row"><span class="column">E-Posta</span><span class="value">{{CustomerEmail}}</span></div>' +
                                    '<div class="card-row"><span class="column">Adres</span><span class="value">{{CustomerAddress1}} {{CustomerAddress2}}</span></div>' +
                                    '<div class="card-row"><span class="column">İlçe-İl</span><span class="value">{{CustomerCounty}} - {{CustomerCity}}</span></div>' +
                                  '</div>',
                        display: ['string', 'CustomerPhone'],
                        source: {
                            ajax: {
                                type: "POST",
                                url: Customer.orderInfo.Url.Search,
                                data: {
                                    searchParam: '{{query}}'
                                }
                            }
                        },
                        callback: {
                            onClickBefore: function (node, a, item, event) {
                                var currenCustomer = item;
                                $("#CustomerPhone").val(currenCustomer["CustomerPhone"]);
                                $("#CustomerName").val(currenCustomer["CustomerName"]);
                                $("#TaxOffice").val(currenCustomer["TaxOffice"]);
                                $("#IdentityNumber").val(currenCustomer["IdentityNumber"]);
                                $("#CustomerEmail").val(currenCustomer["CustomerEmail"]);
                                $("#CustomerAddress1").val(currenCustomer["CustomerAddress1"]);
                                $("#CustomerAddress2").val(currenCustomer["CustomerAddress2"]);
                                $("#CustomerCity").val(currenCustomer["CustomerCity"]).trigger("change");
                                $("#CustomerCounty").val(currenCustomer["CustomerCounty"]);
                            }
                        }
                    });
                },
                clear: function (element) {
                    $($(element).attr("data-search-element")).val("");
                    $("#emptyResult").addClass("hidden");
                    $("#searchResult").addClass("hidden");
                    $("#tblSearchResult").bootstrapTable("destroy");
                },
                init: function () {
                    $("#search-term").keydown(function (e) {
                        if (e.key === "Tab" || e.key === "Enter") {
                            var value = $(this).val().trim();

                            if (value === "") {
                                return;
                            }
                            modal.productSearch.partInfo($("#search-button"));
                            e.preventDefault();
                            return;
                        }
                    });
                }
            };
        }()
    };
}();