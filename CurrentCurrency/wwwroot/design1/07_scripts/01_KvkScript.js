(function ($) {
    $.fn.getModulName = function () {
        var url = window.location.href.toString();
        var parts = url.replace(/^https?:\/\//, '').split('/');
        parts.shift();
        var path = parts.join('/').split("/");
        var sendIndex = -1;
        for (var i = 0; i < path.length; i++) {
            if (path[i]==="Detail") {
                sendIndex = i - 1;
            }
        }
        if (sendIndex === -1) {
            if (path.length > 1) {
                sendIndex = 1;
            } else {
                sendIndex = 0;
            }
        }
        return path[sendIndex];
    }

    function isNumeric(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
    }
    $.fn.getActionName = function () {
        var url = window.location.href.toString();
        var controller =$.fn.getModulName();
        var parts = url.replace(/^https?:\/\//, '').split('/');
        parts.shift();
        var path = parts.join('/').split("/");
        var startController = parts.indexOf(controller);
        if (path.length - 1 > startController) {
            if (isNumeric(path[path.length - 1])) {
                return path[path.length - 2];
            } else {
                return path[path.length - 1];
            }
        } else {
            return "Index";
        }
    }
    $.fn.convertTo24Hours = function (time) {
        var hours = parseInt(time.substr(0, 2));
        if (time.indexOf('am') !== -1 && hours === 12) {
            time = time.replace('12', '0');
        }
        if (time.indexOf('pm') !== -1 && hours < 12) {
            time = time.replace(hours, (hours + 12));
        }
        return time.replace(/(am|pm)/, '');
    }
    $.fn.getParameterByName = function(name) {
        var url = window.location.href;
        name = name.replace(/[\[\]]/g, "\\$&");
        var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
            results = regex.exec(url);
        if (!results) return null;
        if (!results[2]) return '';
        return decodeURIComponent(results[2].replace(/\+/g, " "));
    }
    $.fn.ajaxprocess = function (Url, Data) {
        var AjaxDonus = null;
        $.ajax({
            type: 'POST',
            url: Url,
            data: Data,
            cache: false,
            async: false,
            global: false,
            success: function (data, textStatus, jqXHR) {
                AjaxDonus = data;
            }
        });
        return AjaxDonus;
    }
    $.fn.ajaxgetprocess = function (Url, Data) {
        var AjaxDonus = null;
        $.ajax({
            type: 'GET',
            url: Url,
            data: Data,
            cache: false,
            async: false,
            global: false,
            success: function (data, textStatus, jqXHR) {
                AjaxDonus = data;
            }
        });
        return AjaxDonus;
    }
    $.fn.ajaxfileprocess = function (Url, Data) {
        var AjaxDonus = null;
        $.ajax({
            type: 'POST',
            enctype: 'multipart/form-data',
            url: Url,
            data: Data,      
            processData: false,
            contentType: false,
            success: function (data, textStatus, jqXHR) {
                AjaxDonus = data;
            }
        });
        return AjaxDonus;
    }
    $.fn.isFormOk = function () {
        var var_IslemYapilabilir = true;
        var c = $(this).find(":input:not(.disarida)").get();
        $.each(c, function () {
            if (this.name !== "" && var_IslemYapilabilir === true) {
                if ($(this).val() !== "") {
                    var_IslemYapilabilir = true;
                } else {
                    var_IslemYapilabilir = false;
                }
            }
        });
        return var_IslemYapilabilir;
    }
    $.fn.toObject = function (d) {
        var b = new Object;
        var c = $(this).find(":input:not(.disarida)").get();
        $.each(c, function () {
            var dizi = this.name.replace('.', ',').split(",");
            var dt;
            var da;
            if (this.name !== "") {
                if ($(this).hasClass("convertDateTime")) {
                    da = $(this).val().split(' ')[0].toString().split('.');
                    var tm = $(this).val().split(' ')[1].toString().split(':');
                    dt = new Date(da[2], parseInt(da[1]) - 1, da[0], tm[0], tm[1]);
                    b[encodeURIComponent(this.name)] = dt.toUTCString()
                } else if ($(this).hasClass("convertDate")) {
                    da = $(this).val().split(' ')[0].toString().split('.');
                    dt = new Date(da[2], parseInt(da[1])-1, da[0]);
                    b[encodeURIComponent(this.name)] = dt.toUTCString()
                } else {
                    b[encodeURIComponent(this.name)] = $(this).val();
                }
            }
        });
        return b;
    }
    $.fn.toValue = function (b) {
        var c = $(this).find(":input:not(.dokunma)").get();
        var d = b;
        $.each(c, function () {
            if (d[this.name] !== null) {
                if (this.name !== "") {
                    if ($(this).is("select")) {
                        var b = "#" + $(this).attr("id");
                        $(b + " option:selected").removeAttr("selected");
                        $(b + " option[value='" + d[this.name] + "']").attr("selected", "selected")
                    } else if (this.type === "radio") {
                        if ($(this).val() === d[this.name].toString()) {
                            $(this).attr("checked", true)
                        }
                    }
                    else {
                        $(this).val(d[this.name])
                    }
                }
            }
        });
    }
    $.fn.toClear = function () {
        var c = $(this).find("input:not(.notclear),textarea,select").get();
        $.each(c, function () {
            if ((this.type !== "button")) {
                if (this.type === "radio") {
                    $(this).attr("checked", false)
                }
                else if (!$(this).is('select')) {
                    $(this).val('')
                } else {
                    $(this).find('option').each(function () {
                        $(this).attr("selected", false);
                    });
                }
            }
        });
        $("#" + $(this).attr("id") + " .IdAnaKayit").val("0");
        $("#" + $(this).attr("id") + " .Id").val("0");
        $("#" + $(this).attr("id") + " .Sil").hide();
        $("#" + $(this).attr("id") + " .Kaydet").attr("data-islem", "Ekle");
        $(this).find(".valid").removeClass("valid");
    }
    $.fn.pager = function (pagePerList) {
        $.fn.changePage = function () {
            var pageId = parseInt($(this).attr("data-page"));
            $(".page-active").removeClass("page-active"); // aktif sayfa işaret kaldır
            $(".previouspage").addClass("hidden"); // önceki sayfayı gizle
            $(".nextpage").addClass("hidden"); // sonraki sayfayı gizle
            $(this).parents("li").addClass("page-active"); // Aktif sayfa işaretle

            $(".nextpage a").attr("data-page", pageId + 1); // sonraki sayfa için arttır
            $(".previouspage a").attr("data-page", pageId - 1); // önceki sayfa için azalt
            if (itemCount) {
                if (pageId > 0) {
                    $(".previouspage").removeClass("hidden");
                }

                if (pageId + 1 < totalPageCount && totalPageCount > 1) {
                    $(".nextpage").removeClass("hidden");
                }
            }
            var startItem = (pageId * pagePerList) + 1;
            var endItem = (startItem + pagePerList < itemCount ? startItem + pagePerList : itemCount) - 1;
            itemContainer.find("li").addClass("hidden");
            itemContainer.find("li").each(function () {
                var curItemId = parseInt($(this).attr("data-item"));
                if (curItemId >= parseInt(startItem) && curItemId < parseInt(endItem)) {
                    $(this).removeClass("hidden");
                }
            });
        }
        if (itemCount > pagePerList) {

            var itemContainer = $(this).find("ul:first");
            var itemCount = itemContainer.find("li").length;
            var totalPageCount = Math.ceil(itemCount / pagePerList);
            var i = 1;
            itemContainer.find("li").each(function () {
                $(this).attr("data-item", i);
                i = i + 1;
            });

            var pagerContent = '<li class="pageclick hidden previouspage"><a href="#" data-page="-1"> Önceki Sayfa </a></li>';
            for (i = 0; i < totalPageCount ; i++) {
                pagerContent += '<li class="pageclick"><a href="#"  data-page="' + i + '"> ' + parseInt(i + 1) + ' </a></li>';
            }
            pagerContent += '<li class="pageclick nextpage"><a href="#" data-page="+1"> Sonraki Sayfa </a></li>';
            $(this).find(".pagination").html(pagerContent);
            $(this).find(".pagination").find(".pageclick:not(.hidden):first").addClass("page-active");

            $("body .pageclick a").click(function () {
                $(this).changePage();
            });
            $("body .pageclick:not(.hidden) a:first").changePage();
            if (totalPageCount === 1) {
                $(".search-pagination").addClass("hidden");
            }
        }
    }
    function parseJsonDate(jsonDateString) {
        return new Date(parseInt(jsonDateString.replace('/Date(', '')));
    }
    
}(jQuery));