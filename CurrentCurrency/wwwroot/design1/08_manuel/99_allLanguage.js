(function ($) {

    $.timeago.settings.strings = {
        suffixAgo: 'önce',
        suffixFromNow: null,
        seconds: '1 dk',
        minute: '1 dk',
        minutes: '%d dk',
        hour: '1 saat',
        hours: '%d saat',
        day: '1 gün',
        days: '%d gün',
        month: '1 ay',
        months: '%d ay',
        year: '1 yıl',
        years: '%d yıl'
    };
    
        $.extend($.validator.messages, {
            required: "Bu alanın doldurulması zorunludur.",
            remote: "Lütfen bu alanı düzeltin.",
            email: "Lütfen geçerli bir e-posta adresi giriniz.",
            url: "Lütfen geçerli bir web adresi (URL) giriniz.",
            date: "Lütfen geçerli bir tarih giriniz.",
            dateISO: "Lütfen geçerli bir tarih giriniz(ISO formatında)",
            number: "Lütfen geçerli bir sayı giriniz.",
            digits: "Lütfen sadece sayısal karakterler giriniz.",
            creditcard: "Lütfen geçerli bir kredi kartı giriniz.",
            equalTo: "Lütfen aynı değeri tekrar giriniz.",
            extension: "Lütfen geçerli uzantıya sahip bir değer giriniz.",
            maxlength: $.validator.format("Lütfen en fazla {0} karakter uzunluğunda bir değer giriniz."),
            minlength: $.validator.format("Lütfen en az {0} karakter uzunluğunda bir değer giriniz."),
            rangelength: $.validator.format("Lütfen en az {0} ve en fazla {1} uzunluğunda bir değer giriniz."),
            range: $.validator.format("Lütfen {0} ile {1} arasında bir değer giriniz."),
            max: $.validator.format("Lütfen {0} değerine eşit ya da daha küçük bir değer giriniz."),
            min: $.validator.format("Lütfen {0} değerine eşit ya da daha büyük bir değer giriniz."),
            require_from_group: "Lütfen bu alanların en az {0} tanesini doldurunuz."
        });
    

    window.locale = {
        "fileupload": {
            "errors": {
                "maxFileSize": "Dosya çok büyük",
                "minFileSize": "Dosya çok küçük",
                "acceptFileTypes": "Bu dosya türüne izin verilmiyor",
                "maxNumberOfFiles": "İzin verilen yükleme sayısından fazla",
                "uploadedBytes": "Yüklenilen boyut çok fazla",
                "emptyResult": "Boş dosya yükleme dönüşü"
            },
            "error": "Hata",
            "start": "Başlat",
            "cancel": "İptal",
            "destroy": "Sil"
        }
    };
    if ($().fullCalendar) {
        $.fullCalendar.datepickerLocale("tr", "tr", {
            closeText: "kapat",
            prevText: "&#x3C;geri",
            nextText: "ileri&#x3e",
            currentText: "bugün",
            monthNames: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
            monthNamesShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
            dayNames: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
            dayNamesShort: ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"],
            dayNamesMin: ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"],
            weekHeader: "Hf",
            dateFormat: "DD.MM.YYYY",
            timeZone: "Europe/Istanbul",
            firstDay: 1,
            isRTL: !1,
            showMonthAfterYear: !1,
            yearSuffix: ""
        });
        $.fullCalendar.locale("tr", {
            buttonText: {
                next: "ileri",
                month: "Ay",
                week: "Hafta",
                day: "Gün",
                list: "Liste"
            },
            allDayText: "Tüm gün",
            eventLimitText: "daha fazla",
            noEventsMessage: "Herhangi bir etkinlik bulunamadı"
        });
    }
}(jQuery));

! function (a) {
    "function" === typeof define && define.amd ? define(["jquery", "moment"], a) : "object" === typeof exports ? module.exports = a(require("jquery"), require("moment")) : a(jQuery, moment)
}(function (a, e) {
    ! function () {
        var a = {
            1: "'inci",
            5: "'inci",
            8: "'inci",
            70: "'inci",
            80: "'inci",
            2: "'nci",
            7: "'nci",
            20: "'nci",
            50: "'nci",
            3: "'üncü",
            4: "'üncü",
            100: "'üncü",
            6: "'ncı",
            9: "'uncu",
            10: "'uncu",
            30: "'uncu",
            60: "'ıncı",
            90: "'ıncı"
        },
            t = e.defineLocale("tr", {
                weekdays: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
                weekdaysMin: ["Pz", "Pzt", "Sal", "Çrş", "Prş", "Cu", "Cts"],
                weekdaysShort: ["Paz", "Pzt", "Sal", "Çar", "PEr", "Cum", "CtS"],
                months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
                monthsShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
                longDateFormat: {
                    LT: "HH:mm",
                    LTS: "HH:mm:ss",
                    L: "DD.MM.YYYY",
                    LL: "D MMMM YYYY",
                    LLL: "D MMMM YYYY HH:mm",
                    LLLL: "DDDD, D MMMM YYYY HH:mm"
                },
                calendar: {
                    sameDay: "[bugün saat] LT",
                    nextDay: "[yarın saat] LT",
                    nextWeek: "[haftaya] dddd [saat] LT",
                    lastDay: "[dün] LT",
                    lastWeek: "[geçen hafta] dddd [saat] LT",
                    sameElse: "L"
                },
                relativeTime: {
                    future: "%s sonra",
                    past: "%s önce",
                    s: "birkaç saniye",
                    m: "bir dakika",
                    mm: "%d dakika",
                    h: "bir saat",
                    hh: "%d saat",
                    d: "bir gün",
                    dd: "%d gün",
                    M: "bir ay",
                    MM: "%d ay",
                    y: "bir yıl",
                    yy: "%d yıl"
                },
                ordinalParse: /\d{1,2}'(inci|nci|üncü|ncı|uncu|ıncı)/,
                ordinal: function (e) {
                    if (0 === e) return e + "'ıncı";
                    var t = e % 10,
                        n = e % 100 - t,
                        i = e >= 100 ? 100 : null;
                    return e + (a[t] || a[n] || a[i])
                },
                week: {
                    dow: 1,
                    doy: 7
                }
            });
        return t
    }();
});