$(function () {
    $(document).ready(function () {
        $(document).ajaxStart(function () {
            App.blockUI({
                boxed: true
            });
        });
        $(document).ajaxStop(function () {
            App.unblockUI();
        });


       /* $('body').click(function (e) {
            if (!$(e.target).closest('.popup').length) {
                $(".modal").modal("hide");
            }
        });*/
        function startTime() {
            var today = new Date();
            var h = today.getHours();
            var m = today.getMinutes();
            var s = today.getSeconds();
            m = checkTime(m);
            s = checkTime(s);
            $(".timeval").html(h + ":" + m + ":" + s);
            var t = setTimeout(startTime, 500);
        }
        function checkTime(i) {
            if (i < 10) { i = "0" + i };  // add zero in front of numbers < 10
            return i;
        }

        startTime();
        $("body").delegate(".newmessagesend", "click", function () {
            var ReceiveUser = $(this).attr("data-user");
            var MessageTitle = $(this).attr("data-messagetitle");
            var HtmlContent = $.fn.ajaxprocess(Url_MessagePopup, { Username: ReceiveUser, Title: MessageTitle });
            var Dynamic = '<div id="messagepopup" class="modal fade" tabindex="-1">' + HtmlContent + '</div>';
            $(Dynamic).modal();
        });

        if ($(".managelist").length) {
            if ($(".managelist").find("tbody").find("tr").length === 0) {
                var colNums = $(".managelist").find("thead").find("tr").find("th").length;
                $(".managelist").find("tbody").append("<tr><td colspan=" + colNums + " class='text-center'>Listelenecek bir kayıt bulunamadı</td></tr>");
            }
        }

        if ($('.select2').length) {
            $('.select2').select2({
                placeholder: "Bir şey seçin",
                allowClear: true
            });
        }

        if ($('.timepicker-24').length) {
            $('.timepicker-24').timepicker({
                autoclose: true,
                minuteStep: 5,
                showSeconds: false,
                showMeridian: false,
                showInputs:false
            });
        }

        if ($('.editors').length) {
            $.extend($.summernote.lang, {
                'tr-TR': {
                    font: {
                        bold: 'Kalın',
                        italic: 'İtalik',
                        underline: 'Altı çizili',
                        clear: 'Temizle',
                        height: 'Satır yüksekliği',
                        name: 'Yazı Tipi',
                        strikethrough: 'Üstü çizili',
                        subscript: 'Alt Simge',
                        superscript: 'Üst Simge',
                        size: 'Yazı tipi boyutu'
                    },
                    image: {
                        image: 'Resim',
                        insert: 'Resim ekle',
                        resizeFull: 'Orjinal boyut',
                        resizeHalf: '1/2 boyut',
                        resizeQuarter: '1/4 boyut',
                        floatLeft: 'Sola hizala',
                        floatRight: 'Sağa hizala',
                        floatNone: 'Hizalamayı kaldır',
                        shapeRounded: 'Şekil: Yuvarlatılmış Köşe',
                        shapeCircle: 'Şekil: Daire',
                        shapeThumbnail: 'Şekil: K.Resim',
                        shapeNone: 'Şekil: Yok',
                        dragImageHere: 'Buraya sürükleyin',
                        selectFromFiles: 'Dosya seçin',
                        url: 'Resim bağlantısı',
                        remove: 'Resimi Kaldır'
                    },
                    video: {
                        video: 'Video',
                        videoLink: 'Video bağlantısı',
                        insert: 'Video ekle',
                        url: 'Video bağlantısı?',
                        providers: '(YouTube, Vimeo, Vine, Instagram, DailyMotion veya Youku)'
                    },
                    link: {
                        link: 'Bağlantı',
                        insert: 'Bağlantı ekle',
                        unlink: 'Bağlantıyı kaldır',
                        edit: 'Bağlantıyı düzenle',
                        textToDisplay: 'Görüntülemek için',
                        url: 'Bağlantı adresi?',
                        openInNewWindow: 'Yeni pencerede aç'
                    },
                    table: {
                        table: 'Tablo'
                    },
                    hr: {
                        insert: 'Yatay çizgi ekle'
                    },
                    style: {
                        style: 'Biçim',
                        normal: 'Normal',
                        blockquote: 'Alıntı',
                        pre: 'Önbiçimli',
                        h1: 'Başlık 1',
                        h2: 'Başlık 2',
                        h3: 'Başlık 3',
                        h4: 'Başlık 4',
                        h5: 'Başlık 5',
                        h6: 'Başlık 6'
                    },
                    lists: {
                        unordered: 'Madde işaretli liste',
                        ordered: 'Numaralı liste'
                    },
                    options: {
                        help: 'Yardım',
                        fullscreen: 'Tam ekran',
                        codeview: 'HTML Kodu'
                    },
                    paragraph: {
                        paragraph: 'Paragraf',
                        outdent: 'Girintiyi artır',
                        indent: 'Girintiyi azalt',
                        left: 'Sola hizala',
                        center: 'Ortaya hizala',
                        right: 'Sağa hizala',
                        justify: 'Yasla'
                    },
                    color: {
                        recent: 'Son renk',
                        more: 'Daha fazla renk',
                        background: 'Arka plan rengi',
                        foreground: 'Yazı rengi',
                        transparent: 'Seffaflık',
                        setTransparent: 'Şeffaflığı ayarla',
                        reset: 'Sıfırla',
                        resetToDefault: 'Varsayılanlara sıfırla'
                    },
                    shortcut: {
                        shortcuts: 'Kısayollar',
                        close: 'Kapat',
                        textFormatting: 'Yazı biçimlendirme',
                        action: 'Eylem',
                        paragraphFormatting: 'Paragraf biçimlendirme',
                        documentStyle: 'Biçim'
                    },
                    history: {
                        undo: 'Geri al',
                        redo: 'Yeniden yap'
                    }

                }
            });
            $('.editors').summernote({
                height: 200,
                lang: 'tr-TR',
                toolbar: [['style', ['bold', 'italic', 'underline', 'clear']],
                            ['fontsize', ['fontsize']],
                            ['para', ['ul', 'ol', 'paragraph']],
                            ['link', ['linkDialogShow', 'unlink']],
                            ['misc', ['codeview']]
                ]
            });
        }

        if ($('.maxlength').length) {
            $('.maxlength').maxlength({
                alwaysShow: true,
                warningClass: "label label-success",
                limitReachedClass: "label label-danger",
                separator: ' - ',
                preText: 'yazdığınız ',
                postText: ' karakter var',
                validate: true
            });
        }

        if ($('.date-picker').length) {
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
            $('.date-picker').datepicker({
                autoclose: true,
                format: 'dd.mm.yyyy',
                language: "tr"
            });
        }

        if ($('#defaultrange').length) {
            $('#defaultrange').daterangepicker({
                language: 'tr',
                format: 'dd.mm.yyyy',
                separator: ' - ',
                startDate: moment(),
                endDate: moment().subtract(29, 'days'),
                minDate: moment().subtract(36,'month'),
                maxDate: moment().add(1, 'years'),
            },
            function (start, end) {
                $('#defaultrange #txtRange').val(start.format('DD.MM.YYYY') + ' - ' + end.format('DD.MM.YYYY'));
                $('#defaultrange #txtStartDate').val(start.format('DD.MM.YYYY'));
                $('#defaultrange #txtEndDate').val(end.format('DD.MM.YYYY'));
            });
        }

        if ($('.bs-select').length) {
            $.fn.selectpicker.defaults = {
                noneSelectedText: 'Hiçbiri seçilmedi',
                noneResultsText: 'Hiçbir sonuç bulunamadı {0}',
                countSelectedText: function (numSelected, numTotal) {
                    return (numSelected === 1) ? "{0} öğe seçildi" : "{0} öğe seçildi";
                },
                maxOptionsText: function (numAll, numGroup) {
                    return [
                        (numAll === 1) ? 'Limit aşıldı (maksimum {n} sayıda öğe )' : 'Limit aşıldı (maksimum {n} sayıda öğe)',
                        (numGroup === 1) ? 'Grup limiti aşıldı (maksimum {n} sayıda öğe)' : 'Grup limiti aşıldı (maksimum {n} sayıda öğe)'
                    ];
                },
                selectAllText: 'Tümünü Seç',
                deselectAllText: 'Seçiniz',
                multipleSeparator: ', '
            };
            $('.bs-select').selectpicker({
                language: 'tr',
                liveSearch: true,
                iconBase: 'fa',
                tickIcon: 'fa-check',
            });
        }

        if ($('.popup-photo').length) {
            $('.popup-photo').magnificPopup({
                delegate: 'a',
                type: 'image',
                tLoading: 'Görsel yükleniyor #%curr%...',
                mainClass: 'mfp-img-mobile',
                gallery: {
                    enabled: true,
                    navigateByImgClick: true,
                    preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
                },
                image: {
                    tError: '<a href="%url%">Görsel #%curr%</a> yüklenemedi.'
                }
            });
        }

        if ($('.popup-video').length) {
            $('.popup-video').magnificPopup({
                disableOn: 700,
                type: 'iframe',
                mainClass: 'mfp-fade',
                removalDelay: 160,
                preloader: false,
                fixedContentPos: false
            });
        }

        if ($(".timeago").length) {
            $(".timeago").timeago();
        }
        

        if ($(".search-container").length){
            $(".search-container").pager(50);
        }

        if ($("#weatherContainer").length) {
            $.getJSON("https://api.openweathermap.org/data/2.5/forecast/daily?q=%C4%B0stanbul,tr&mode=json&appid=a6369e2958be5c833b2a8b4de35498b5&lang=tr&units=metric&cnt=6", function (WeatherReturn) {
                var WeatherList = [];
                $.each(WeatherReturn.list, function (i, d) {
                    var Weather = new Object();
                    Weather["date"] = moment(new Date(moment.unix(d.dt)));
                    Weather["temp"] = Math.round(d.temp.day);
                    Weather["MainGroup"] = d.weather[0].main;
                    Weather["Maindescription"] = d.weather[0].description;
                    Weather["Icon"] = "/design/img/openwatermap/" + d.weather[0].icon + ".png";
                    WeatherList.push(Weather);
                });
                $.each(WeatherList, function (i, da) {
                    $("#weatherContainer").append("<div class='col-md-2 col-sm-2 col-xs-2 col-lg-2' style='padding:0px;'>"
                                                    + "<img src='" + da.Icon + "' class='center-block text-center' />"
                                                    + "<span class='title'>" + da.date.format("D MMMM dddd") + "</br>" + da.temp + " °C </br>" + da.Maindescription + "</span>"
                                                  + "</div>");
                });
            });
        }
    });
});