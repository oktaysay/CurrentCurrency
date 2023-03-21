"use strict";


var loading = $('#cover').hide();
//var divArray = [
//    '<div class="sk-chase sk-center"><div class="sk-chase-dot"></div> <div class="sk-chase-dot"></div> <div class="sk-chase-dot"></div> <div class="sk-chase-dot"></div> <div class="sk-chase-dot"></div> <div class="sk-chase-dot"></div></div>',
//    '<div class="sk-bounce sk-center"><div class="sk-bounce-dot"></div> <div class="sk-bounce-dot"></div></div>',
//    '<div class="sk-wave sk-center"><div class="sk-wave-rect"></div> <div class="sk-wave-rect"></div> <div class="sk-wave-rect"></div> <div class="sk-wave-rect"></div> <div class="sk-wave-rect"></div></div>',
//    '<div class="sk-pulse sk-center"></div>',
//    '<div class="sk-swing sk-center"> <div class="sk-swing-dot"></div> <div class="sk-swing-dot"></div> </div>',
//    '<div class="sk-circle sk-center"> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> <div class="sk-circle-dot"></div> </div>',
//    '<div class="sk-circle-fade sk-center"> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> <div class="sk-circle-fade-dot"></div> </div>',
//    '<div class="sk-grid sk-center"><div class= "sk-grid-cube" ></div ><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div><div class="sk-grid-cube"></div></div >',
//    '<div class="sk-fold sk-center"> <div class="sk-fold-cube"></div> <div class="sk-fold-cube"></div> <div class="sk-fold-cube"></div> <div class="sk-fold-cube"></div> </div>',
//    '<div class="sk-wander sk-center"> <div class="sk-wander-cube"></div> <div class="sk-wander-cube"></div> <div class="sk-wander-cube"></div> </div>'
//];
$(document).ajaxSend(function (event, jqxhr, settings) {
    if (settings.url.toLowerCase().indexOf('filter') >= 0 || settings.url.toLowerCase().indexOf('search') >= 0 || settings.url.toLowerCase().indexOf('save') >= 0 || settings.url.toLowerCase().indexOf('insert') >= 0
        || settings.url.toLowerCase().indexOf('modify') >= 0 || settings.url.toLowerCase().indexOf('update') >= 0 || settings.url.toLowerCase().indexOf('remove') >= 0 || settings.url.toLowerCase().indexOf('delete') >= 0
        || settings.url.toLowerCase().indexOf('upload') >= 0 || settings.url.toLowerCase().indexOf('create') >= 0) {
        //var randomNumber = Math.floor(Math.random() * divArray.length);
        //$("#spin").html(divArray[randomNumber]);
        loading.show();
    }
}).ajaxComplete(function () {
    setTimeout(function () {
        loading.hide();
    }, 100);
});

var divHtmls = [];

function ClearModal(ModalId) {
    var myModal = document.getElementById(ModalId);
    $(myModal).on('hidden.bs.modal', function (e) {
        //$(this)
        //    .find("input,textarea,select")
        //    .val('')
        //    .end()
        //    .find("input[type=checkbox], input[type=radio]")
        //    .prop("checked", "")
        //    .end();
        $(this).find('form').trigger('reset');
        $('#' + ModalId + ' .single-select').val('').trigger('change');
    });
    $(myModal).modal('toggle');
};

function ScreenMessage(type, title, message) {
    var scDelay = 4000;
    if (type == 'error') scDelay = 10000;
    var notify = Lobibox.notify(type, {
        title: title,
        pauseDelayOnHover: true,
        continueDelayOnInactiveTab: false,
        position: 'right bottom',
        showClass: 'rollIn',
        hideClass: 'rollOut',
        delay: scDelay,
        //icon: 'far fa-check-circle icon-lg white-text',
        //width: 600,
        msg: message
    });
};

var isLoad = false;

function ShowPopup(divId) {
    //$('.popover').popover('dispose');
    var myDocument = document.getElementById(divId);
    var inputs = myDocument.querySelectorAll('input, textarea');
    for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].type != 'radio' && inputs[i].type != 'checkbox' && inputs[i].type != 'hidden' && inputs[i].type != 'submit') {
            if (inputs[i].value.trim() != "") {
                inputs[i].setAttribute("data-toggle", "popover");
                inputs[i].setAttribute("data-content", inputs[i].value);
            }
        }
    }
    //if (isLoad) {
    //    for (var i = 0; i < inputs.length; i += 1) {
    //        if (inputs[i].type != "radio") {
    //            inputs[i].removeAttribute("data-content");
    //            inputs[i].removeAttribute("data-original-title");
    //            if (inputs[i].value.trim() != "") {
    //                if (!inputs[i].hasAttribute("data-toogle")) {
    //                    inputs[i].setAttribute("data-toggle", "popover");
    //                }
    //                inputs[i].setAttribute("data-content", inputs[i].value);
    //            }
    //        }            
    //    };
    //}
    //else {
    //    for (var i = 0; i < inputs.length; i += 1) {
    //        if (inputs[i].type != "radio") {
    //            if (inputs[i].value.trim() != "") {
    //                //inputs[i].setAttribute("data-container", "body");
    //                inputs[i].setAttribute("data-toggle", "popover");
    //                //inputs[i].setAttribute("data-placement", "top");
    //                //inputs[i].setAttribute("data-trigger", "hover");
    //                inputs[i].setAttribute("data-content", inputs[i].value);
    //            }
    //        }            
    //    };
    //    isLoad = true;
    //}
    $('[data-toggle="popover"]').popover({ container: 'body', trigger: "hover", placement: "top" });
};


//(function ($, window) {
//    $.fn.contextMenu = function (settings) {
//        return this.each(function () {
//            $(this).on("contextmenu", function (e) {
//                if (e.ctrlKey) return;
//                var $menu = $(settings.menuSelector)
//                    .data("invokedOn", $(e.target))
//                    .show()
//                    .css({
//                        position: "fixed",
//                        left: getMenuPosition(e.clientX, 'width', 'scrollLeft'),
//                        top: getMenuPosition(e.clientY, 'height', 'scrollTop')
//                    })
//                    .off('click')
//                    .on('click', 'a', function (e) {
//                        $menu.hide();
//                        var $invokedOn = $menu.data("invokedOn");
//                        var $selectedMenu = $(e.target);
//                        settings.menuSelected.call(this, $invokedOn, $selectedMenu);
//                    });
//                return false;
//            });
//            $('body').click(function () {
//                $(settings.menuSelector).hide();
//            });
//        });
//        function getMenuPosition(mouse, direction, scrollDir) {
//            var win = $(window)[direction](),
//                scroll = $(window)[scrollDir](),
//                menu = $(settings.menuSelector)[direction](),
//                position = mouse + scroll;
//            if (mouse + menu > win && menu < mouse)
//                position -= menu;
//            return position;
//        }
//    };
//})(jQuery, window);

//Form verilerini json objesine çevirir
$.fn.serializeObject = function () {
    var o = {};
    var a = this.find(':input').not('.notPackage').serializeArray();

    $.each(a, function () {
        if (o[this.name]) {
            //if (!o[this.name].push) {
            //    o[this.name] = [o[this.name]];
            //}

            if (!o.hasOwnProperty(this.name)) {
                o[this.name].push(this.value.trim() || '');
            }
        } else {
            o[this.name] = this.value.trim() || '';
        }
    });

    return o;
};

function LoadSelect(array, selectId, defaultValue) {
    var mySelect = document.getElementById(selectId);
    $(mySelect).select2();
    $(mySelect).empty();
    if (defaultValue != null || defaultValue != '') {
        $(mySelect).append($('<option/>', {
            value: "",
            text: defaultValue
        }));
    }

    $.each(array, function (index, item) {
        $(mySelect).append($('<option/>', {
            value: item.Value,
            text: item.Text
        }));
    });

    //let items = []
    //for (var i = 0; i < array.length; i++) {
    //    items.push({ id: array[i]["Value"], text: array[i]["Text"] })
    //}
    //pageSize = 50
    //jQuery.fn.select2.amd.require(["select2/data/array", "select2/utils"],
    //    function (ArrayData, Utils) {
    //        function CustomData($element, options) {
    //            CustomData.__super__.constructor.call(this, $element, options);
    //        }
    //        Utils.Extend(CustomData, ArrayData);
    //        CustomData.prototype.query = function (params, callback) {
    //            var results = [];
    //            if (params.term && params.term !== '') {
    //                results = _.filter(items, function (e) {
    //                    return e.text.toUpperCase().indexOf(params.term.toUpperCase()) >= 0;
    //                });
    //            } else {
    //                results = items;
    //            }
    //            if (!("page" in params)) {
    //                params.page = 1;
    //            }
    //            var data = {};
    //            data.results = results.slice((params.page - 1) * pageSize, params.page * pageSize);
    //            data.pagination = {};
    //            data.pagination.more = params.page * pageSize < results.length;
    //            callback(data);
    //        };
    //        $(document).ready(function () {
    //            $(mySelect).select2({
    //                ajax: {},
    //                dataAdapter: CustomData,
    //                language: 'tr',
    //                tags: true,
    //                cache:true
    //            });
    //        });
    //    });
};

function ClearAll(divId) {
    var myDocument = document.getElementById(divId);
    var inputs = myDocument.querySelectorAll('input, textarea');
    for (var i = 0; i < inputs.length; i += 1) {
        inputs[i].value = "";
        if (inputs[i].id != "") {
            var inputId = "#" + inputs[i].id;
            inputs[i].removeAttribute("data-content");
            inputs[i].removeAttribute("data-original-title");
            inputs[i].removeAttribute("data-toggle");
            inputs[i].removeAttribute("title");
            $('#' + inputs[i].id).popover('dispose');
        }
    };
    var checkboxs = myDocument.querySelectorAll('input[type=checkbox]');
    for (var i = 0; i < checkboxs.length; i += 1) {
        checkboxs[i].checked = false;
    };
    var dataTables = myDocument.querySelectorAll('table');
    for (var i = 0; i < dataTables.length; i += 1) {
        if (dataTables[i].id != 'tblSurveyDetail') {
            var table = $('#' + dataTables[i].id).DataTable();
            table.clear().draw();
            table.destroy();
        }
    }
};

function LoadBiggestSelect(url, selectId, minLength, defaultValue, commodityCode = '', contract = '') {
    var mySelect = document.getElementById(selectId);
    $(mySelect).empty();
    if (defaultValue != null || defaultValue != '') {
        $(mySelect).append($('<option/>', {
            value: "",
            text: defaultValue
        }));
    }
    $(mySelect).select2({
        language: 'tr',
        allowClear: true,
        placeholder: defaultValue,
        ajax: {
            url: url,
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    queryString: params.term,
                    commodityCode: commodityCode,
                    contract: contract
                };
            },
            processResults: function (data, search) {
                return {
                    results: $.map(data, function (item) {
                        return {
                            id: item.Value,
                            text: item.Value,
                            desc: item.Text
                        }
                    })
                };
            },
            cache: true
        },
        templateResult: function (item) {
            if (item.loading) return item.text;
            return item.id + ' - ' + item.desc;
        },
        templateSelection: function (data, container) {
            $(data.element).attr('data-desc', data.desc);
            return data.text;
        },
        escapeMarkup: function (markup) { return markup; },
        minimumInputLength: minLength
    });
};

function LoadUrlSelect(url, selectId, defaultValue) {
    var mySelect = document.getElementById(selectId);
    $(mySelect).empty();
    $(mySelect).append($('<option/>', {
        value: "",
        text: defaultValue
    }));
    let items = []
    $.ajax({
        url: url,
        type: "POST",
        success: function (result) {
            for (var i = 0; i < result.length; i++) {
                items.push({ id: result[i]["Value"], text: result[i]["Value"], desc: result[i]["Text"] })
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
    pageSize = 50
    jQuery.fn.select2.amd.require(["select2/data/array", "select2/utils"],
        function (ArrayData, Utils) {
            function CustomData($element, options) {
                CustomData.__super__.constructor.call(this, $element, options);
            }
            Utils.Extend(CustomData, ArrayData);
            CustomData.prototype.query = function (params, callback) {
                var results = [];
                if (params.term && params.term !== '') {
                    results = _.filter(items, function (e) {
                        return e.text.toUpperCase().indexOf(params.term.toUpperCase()) >= 0;
                    });
                } else {
                    results = items;
                }
                if (!("page" in params)) {
                    params.page = 1;
                }
                var data = {};
                data.results = results.slice((params.page - 1) * pageSize, params.page * pageSize);
                data.pagination = {};
                data.pagination.more = params.page * pageSize < results.length;
                callback(data);
            };
            $(document).ready(function () {
                $(mySelect).select2({
                    language: 'tr',
                    tags: true,
                    dataAdapter: CustomData,
                    templateResult: function (item) {
                        if (item.loading) return item.text;
                        return item.id + ' - ' + item.desc;
                    },
                    templateSelection: function (data, container) {
                        $(data.element).attr('data-desc', data.desc);
                        return data.text;
                    },
                    cache: true,
                    escapeMarkup: function (markup) { return markup; }
                })
            });
        });
};

function LoadUrlSelectAndOpen(url, selectId, defaultValue) {
    var mySelect = document.getElementById(selectId);
    $(mySelect).empty();
    $(mySelect).append($('<option/>', {
        value: "",
        text: defaultValue
    }));
    $(mySelect).select2({
        language: 'tr',
        placeholder: defaultValue,
        ajax: {
            url: url,
            processResults: function (data, search) {
                return {
                    results: $.map(data, function (item) {
                        return {
                            id: item.Value,
                            text: item.Value,
                            desc: item.Text
                        }
                    })
                };
            },
            cache: true
        },
        templateResult: function (item) {
            if (item.loading) return item.text;
            return item.id + ' - ' + item.desc;
        },
        templateSelection: function (data, container) {
            $(data.element).attr('data-desc', data.desc);
            return data.text;
        },
        escapeMarkup: function (markup) { return markup; },
        minimumResultsForSearch: -1
    });
    $(mySelect).select2("open");
};

function DoubleClickDiv(divId, filter, CallFunction, divRoot, data) {
    var myDiv = document.getElementById(divId);
    var clicked = false;
    myDiv.ondblclick = function (event) {
        if (!clicked) {
            if (filter != "" && filter != null) {
                if (event.target.nodeName == "DIV") {
                    //var partialHtml = LoadPartial(divId, divRoot, data);
                    //if (partialHtml) {
                    //    myDiv.innerHTML = partialHtml;
                    //}
                    myDiv.innerHTML = "Yükleniyor...";
                    eval(CallFunction(divId, filter, divRoot));
                    clicked = true;
                };
            };
        };
    }
};

function LoadPartial(divId, PartialView) {
    $.ajax({
        url: '/General/ReturnPartialView',
        method: "post",
        data: {
            'partialView': PartialView,
        },
        success: function (result) {
            $("#" + divId).html("");
            $("#" + divId).append(result);
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function MakeDateTimePicker(inputId, value) {
    $(document).ready(function () {
        $('#' + inputId).datetimepicker({
            locale: 'tr',
        });
        if (value) {
            $('#' + inputId).val(value);
        }
    });
}

function MakeDateRangePicker(inputId) {
    $('#' + inputId).daterangepicker({
        locale: {
            format: 'DD.MM.YYYY',
            applyLabel: 'Uygula',
            cancelLabel: 'İptal',
            daysOfWeek: ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'],
            monthNames: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
        }
    }, function (start, end, label) {
        $('#' + inputId + ' .form-control').val(start.format('DD.MM.YYYY') + ' - ' + end.format('DD.MM.YYYY'))
    });
}

function MakeSelect2(inputId) {
    $('#' + inputId).select2();
}

function MakeDatePicker(inputId, value) {
    $(document).ready(function () {
        $('#' + inputId).datetimepicker({
            format: 'DD.MM.YYYY',
            locale: 'tr'
        });
        if (value != null) {
            $('#' + inputId).val(value);
        }
    });
}

function SearchItem() {
    var id = $('#headerSearch').val();
    $.ajax({
        url: "/CihazBilgileri/GetDetail",
        method: "POST",
        data: {
            'id': id
        },
        success: function (Data) {
            if (Data.Succes) {
                window.location = "/CihazSorgulama/Detay2";
                $("#HSearchModal").html("");
                $("#HSearchModal").append(result);
                $("#HSearchModal").modal("show");
            }
            else
            {
                ScreenMessage("error", "İşlem Başarısız", Data.Data);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Data);
        }
    });
};