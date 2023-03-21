"use strict";

var dtAkillimGuvendeBacklog;
function LoadAkillimGuvendeBacklog(filter) {
    dtAkillimGuvendeBacklog = $('#dtAkillimGuvendeBacklog').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetAkillimGuvendeBacklog",
            data: filter
        },
        columns: [
            { data: 'Site' },
            { data: 'KayitSitesi' },
            { data: 'Gonderilen' },
            { data: 'FormNo' },
            { data: 'CihazKodu' },
            { data: 'SeriNo' },
            { data: 'CihazTanimi' },
            { data: 'ImeiNo' },
            { data: 'Kackezfoatildi' },
            { data: 'BayiKodu' },
            { data: 'UreticiKodu' },
            { data: 'GonderenSirketFormTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Tat' },
            { data: 'WipUpdate' },
            { data: 'FormTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Garanti' },
            { data: 'DepartmanKodu' },
            { data: 'DepartmanStatusu' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeknisyenKodu' },
            { data: 'CafeId' },
            { data: 'Grms' },
            { data: 'ModelKodu' },
            { data: 'Hizmet10Gun' },
            { data: 'HasarNo' },
            { data: 'Kurumsalid' },
            { data: 'Eurocrossno' },
            { data: 'Hasararamatarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Ectodemetarihi' },
            { data: 'ifsectodemenindustugutarih' },
            { data: 'Sigortaonaygelditarihi' },
            { data: 'Ectfiyatonaytarihi' },
            { data: 'Musarandicevapalinamadi' },
            { data: 'Musteridendonusbekleniyor' },
            { data: 'Fiyatonayaatildigitarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Cardifmuafiyet' },
            { data: 'Agfaturatutar' },
            { data: 'FormUcreti' },
            { data: 'CustomerNo' },
            { data: 'Altbayikodu' },
            { data: 'Altbayiunvan' },
            { data: 'Ozelnotlar' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtAkillimGuvendeBacklog.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtAkillimGuvendeBacklog.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtAkillimGuvendeBacklog.button(2).trigger();
    });
};

var dtKvkSatisKontrol;
function LoadKvkSatisKontrol(filter) {
    dtKvkSatisKontrol = $('#dtKvkSatisKontrol').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetKvkSatisKontrol",
            data: filter
        },
        columns: [
            { data: 'MlzNo' },
            { data: 'MlzTanim' },
            { data: 'SeriNo' },
            { data: 'Islem' },
            { data: 'IslemTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'GarantiBitisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Satinalma' },
            { data: 'FatTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtKvkSatisKontrol.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtKvkSatisKontrol.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtKvkSatisKontrol.button(2).trigger();
    });
};

var dtTurkcellAktivasyonRaporu;
function LoadTurkcellAktivasyonRaporu(filter) {
    dtTurkcellAktivasyonRaporu = $('#dtTurkcellAktivasyonRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetTurkcellAktivasyonRaporu",
            data: filter
        },
        columns: [
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoGelisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoTeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Unvan' },
            { data: 'MusteriAdi' },
            { data: 'Bolge' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'Modelaile' },
            { data: 'FormStatusu' },
            { data: 'DepartmanStatusu' },
            { data: 'BekleyenParcalar' },
            { data: 'BekleyenParcaKod' },
            { data: 'DegisenParcalar' },
            { data: 'Yapilanislem' },
            { data: 'Ucret' },
            { data: 'Sikayetler' },
            { data: 'OnarimSuresiServis' },
            { data: 'GarantiDahili' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KaydiAlan' },
            { data: 'TeknisyenKodu' },
            { data: 'Geridonussayisi' },
            { data: 'Gelissayisi' },
            { data: 'StokKodu' },
            { data: 'UrunTanimi' },
            { data: 'YuksekDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YuksekGonderimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'SwapImei' },
            { data: 'OnarimSuresi' },
            { data: 'UlasimKanali' },
            { data: 'MasterAkisNo' },
            { data: 'MusteriSegmenti' },
            { data: 'UcretOnayAciklama' },
            { data: 'Kargo' },
            { data: 'BayiPortal' },
            { data: 'TimPortal' },
            { data: 'SonKullanici' },
            { data: 'Gsayisi' },
            { data: 'OnarimtamamlanmasuresiMusteri' },
            { data: 'OnarimtamamlanmasuresiServis' },
            { data: 'BekleyenlerMusteri' },
            { data: 'BekleyenlerServis' },
            { data: 'MusteriSebepliBekleme' },
            { data: 'TeslimatAciklama' },
            { data: 'StoktaOlmayanParcalar' },
            { data: 'FaturaBrutTutar' },
            { data: 'NetIndirimTutari' },
            { data: 'FaturaNo' },
            { data: 'OdemeTuru' },
            { data: 'YuksekSeviye' },
            { data: 'Reduntant' },
            { data: 'ReduntantCount' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'GeldigiGelecegiSite' },
            { data: 'OtomobilAkisId' },
            { data: 'Years' },
            { data: 'OzelMusteri' },
            { data: 'ActKanal' },
            { data: 'ActFormNo' },
            { data: 'BayiTimMi' },

        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtTurkcellAktivasyonRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtTurkcellAktivasyonRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtTurkcellAktivasyonRaporu.button(2).trigger();
    });
};

var dtLenovoParcaRaporu;
function LoadLenovoParcaRaporu(filter) {
    dtLenovoParcaRaporu = $('#dtLenovoParcaRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetLenovoParcaRaporu",
            data: filter
        },
        columns: [
            { data: 'Orderdate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Serviceno' },
            { data: 'Sonumber' },
            { data: 'Partposition' },
            { data: 'Partnumber' },
            { data: 'Partdescription' },
            { data: 'Grup' },
            { data: 'Stok' },
            { data: 'Iwcid' },
            { data: 'Availablestock' },
            { data: 'Hitmiss' },
            { data: 'Bookeddate' },
            { data: 'Firm' },
            { data: 'Siparisler' },
            { data: 'Siparisadet' },
            { data: 'Ilksiparistarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtLenovoParcaRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtLenovoParcaRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtLenovoParcaRaporu.button(2).trigger();
    });
};

var dtWipRapor;
function LoadWipRapor(filter) {
    dtWipRapor = $('#dtWipRapor').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetWipRapor",
            data: filter
        },
        columns: [
            { data: 'Model' },
            { data: 'OrderNumber' },
            { data: 'Tat' },
            { data: 'WipUpdate' },
            { data: 'Warranty' },
            { data: 'ImeiIn' },
            { data: 'SerialNo' },
            { data: 'GoodsReceiveDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'LastStateDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'WarrantyDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'PlantName' },
            { data: 'LocalState' },
            { data: 'State' },
            { data: 'CommodityCode' },
            { data: 'TeknisyenKodu' },
            { data: 'NoStockParts' },
            { data: 'NoStockPartsDescription' },
            { data: 'RetailerEndUser' },
            { data: 'OzelAktarmaMi' },
            { data: 'EndUser' },
            { data: 'ContactPhone' },
            { data: 'CephizirFormno' },
            { data: 'Hizmet10Gun' },
            { data: 'Ureticiid' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtWipRapor.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtWipRapor.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtWipRapor.button(2).trigger();
    });
};

var dtHizliSatisFiyatiSorgulama;
function LoadHizliSatisFiyatiSorgulama(filter) {
    dtHizliSatisFiyatiSorgulama = $('#dtHizliSatisFiyatiSorgulama').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetHizliSatisFiyatiSorgulama",
            data: filter
        },
        columns: [
            { data: 'ParcaKodu' },
            { data: 'ParcaTanimi' },
            { data: 'Marka' },
            { data: 'Modelkodu' },
            { data: 'Model2' },
            { data: 'VergiOrani' },
            { data: 'FiyatListesi' },
            { data: 'DovizKodu' },
            { data: 'MbDovizSatisKuru' },
            { data: 'NetDovizFiyati' },
            { data: 'BrutDovizFiyati' },
            { data: 'NetYtlFiyati' },
            { data: 'BrutYtlFiyati' },
            { data: 'KullMik111' },
            { data: 'KullMik114' },
            { data: 'KullMik128' },
            { data: 'KullMik118' },
            { data: 'KullMik119' },
            { data: 'KullMik120' },
            { data: 'KullMik123' },
            { data: 'KullMik131' },
            { data: 'KullMik152' },
            { data: 'KullMik161' },
            { data: 'KullMik171' },
            { data: 'KullMik181' },
            { data: 'KullMik129' },
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtHizliSatisFiyatiSorgulama.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtHizliSatisFiyatiSorgulama.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtHizliSatisFiyatiSorgulama.button(2).trigger();
    });
};

var dtFixPackSatisRaporu;
function LoadFixPackSatisRaporu(filter) {
    dtFixPackSatisRaporu = $('#dtFixPackSatisRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetFixPackSatisRaporu",
            data: filter
        },
        columns: [
            { data: 'Paket' },
            { data: 'Bolge' },
            { data: 'Siparisno' },
            { data: 'Kullanici' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'CustomerName' },
            { data: 'Refno' },
            { data: 'Statu' },
            { data: 'Faturatotal' },
            { data: 'Paketfiyati' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFixPackSatisRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFixPackSatisRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFixPackSatisRaporu.button(2).trigger();
    });
};

var dtYeniBtPerformansRaporu;
function LoadYeniBtPerformansRaporu(filter) {
    dtYeniBtPerformansRaporu = $('#dtYeniBtPerformansRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetYeniBtPerformansRaporu",
            data: filter
        },
        columns: [
            { data: 'FormNo' },
            { data: 'CustomerNo' },
            { data: 'Bayiunvan' },
            { data: 'Altbayiunvan' },
            { data: 'Il' },
            { data: 'Ilce' },
            { data: 'Marka' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtYeniBtPerformansRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtYeniBtPerformansRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtYeniBtPerformansRaporu.button(2).trigger();
    });
};

var dtZincirMagazalarRaporu;
function LoadZincirMagazalarRaporu(filter) {
    dtZincirMagazalarRaporu = $('#dtZincirMagazalarRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalarRaporu",
            data: filter
        },
        columns: [
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Tat' },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoGelisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoTeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Unvan' },
            { data: 'MusteriAdi' },
            { data: 'Bolge' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'FormStatusu' },
            { data: 'DepartmanStatusu' },
            { data: 'City' },
            { data: 'County' },
            { data: 'BekleyenParcalar' },
            { data: 'BekleyenParcaKod' },
            { data: 'DegisenParcalar' },
            { data: 'Yapilanislem' },
            { data: 'Ucret' },
            { data: 'Sikayetler' },
            { data: 'OnarimSuresiServis' },
            { data: 'GarantiDahili' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KaydiAlan' },
            { data: 'TeknisyenKodu' },
            { data: 'Geridonussayisi' },
            { data: 'Gelissayisi' },
            { data: 'StokKodu' },
            { data: 'UrunTanimi' },
            { data: 'YuksekDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YuksekGonderimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'SwapImei' },
            { data: 'OnarimSuresi' },
            { data: 'UlasimKanali' },
            { data: 'MasterAkisNo' },
            { data: 'MusteriSegmenti' },
            { data: 'UcretOnayAciklama' },
            { data: 'Kargo' },
            { data: 'BayiPortal' },
            { data: 'TimPortal' },
            { data: 'SonKullanici' },
            { data: 'Gsayisi' },
            { data: 'OnarimtamamlanmasuresiMusteri' },
            { data: 'OnarimtamamlanmasuresiServis' },
            { data: 'BekleyenlerMusteri' },
            { data: 'BekleyenlerServis' },
            { data: 'MusteriSebepliBekleme' },
            { data: 'TeslimatAciklama' },
            { data: 'StoktaOlmayanParcalar' },
            { data: 'FaturaBrutTutar' },
            { data: 'NetIndirimTutari' },
            { data: 'FaturaNo' },
            { data: 'OdemeTuru' },
            { data: 'YuksekSeviye' },
            { data: 'KayitSitesi' },
            { data: 'Reduntant' },
            { data: 'ReduntantCount' },
            { data: 'BayiKodu' },
            { data: 'SubeKodu' },
            { data: 'BayiAdres' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'HakedisTamirKodu' },
            { data: 'OnarimtamamlanmasuresiServis2' },
            { data: 'MusteriSebepliBekleme2' },
            { data: 'KurumsalId' },
            { data: 'Email' },
            { data: 'Fiyatonayatilmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Fiyatonayalmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Altbayikodu' },
            { data: 'DepartmanKodu' },
            { data: 'IscilikUcreti' },
            { data: 'ParcaTutar' },
            { data: 'GittigiGidecegiSite' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu.button(2).trigger();
    });
};

var dtZincirMagazalarRaporu2;
function LoadZincirMagazalarRaporu2(filter) {
    dtZincirMagazalarRaporu2 = $('#dtZincirMagazalarRaporu2').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalarRaporu2",
            data: filter
        },
        columns: [
            { data: 'KayitSitesi' },
            { data: 'Gecensure' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'BayiAdres' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Unvan' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu2.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu2.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporu2.button(2).trigger();
    });
};

var dtZincirMagazalarRaporuBacklog;
function LoadZincirMagazalarRaporuBacklog(filter) {
    dtZincirMagazalarRaporuBacklog = $('#dtZincirMagazalarRaporuBacklog').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalarRaporuBacklog",
            data: filter
        },
        columns: [
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Tat' },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoGelisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoTeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Unvan' },
            { data: 'MusteriAdi' },
            { data: 'Bolge' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'FormStatusu' },
            { data: 'DepartmanStatusu' },
            { data: 'City' },
            { data: 'County' },
            { data: 'BekleyenParcalar' },
            { data: 'BekleyenParcaKod' },
            { data: 'DegisenParcalar' },
            { data: 'Yapilanislem' },
            { data: 'Ucret' },
            { data: 'Sikayetler' },
            { data: 'OnarimSuresiServis' },
            { data: 'GarantiDahili' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KaydiAlan' },
            { data: 'TeknisyenKodu' },
            { data: 'Geridonussayisi' },
            { data: 'Gelissayisi' },
            { data: 'StokKodu' },
            { data: 'UrunTanimi' },
            { data: 'YuksekDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YuksekGonderimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'SwapImei' },
            { data: 'OnarimSuresi' },
            { data: 'UlasimKanali' },
            { data: 'MasterAkisNo' },
            { data: 'MusteriSegmenti' },
            { data: 'UcretOnayAciklama' },
            { data: 'Kargo' },
            { data: 'BayiPortal' },
            { data: 'TimPortal' },
            { data: 'SonKullanici' },
            { data: 'Gsayisi' },
            { data: 'OnarimtamamlanmasuresiMusteri' },
            { data: 'OnarimtamamlanmasuresiServis' },
            { data: 'BekleyenlerMusteri' },
            { data: 'BekleyenlerServis' },
            { data: 'MusteriSebepliBekleme' },
            { data: 'TeslimatAciklama' },
            { data: 'StoktaOlmayanParcalar' },
            { data: 'FaturaBrutTutar' },
            { data: 'NetIndirimTutari' },
            { data: 'FaturaNo' },
            { data: 'OdemeTuru' },
            { data: 'YuksekSeviye' },
            { data: 'KayitSitesi' },
            { data: 'Reduntant' },
            { data: 'ReduntantCount' },
            { data: 'BayiKodu' },
            { data: 'SubeKodu' },
            { data: 'BayiAdres' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'HakedisTamirKodu' },
            { data: 'OnarimtamamlanmasuresiServis2' },
            { data: 'MusteriSebepliBekleme2' },
            { data: 'KurumsalId' },
            { data: 'Email' },
            { data: 'Fiyatonayatilmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Fiyatonayalmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Altbayikodu' },
            { data: 'DepartmanKodu' },
            { data: 'IscilikUcreti' },
            { data: 'ParcaTutar' },
            { data: 'GittigiGidecegiSite' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuBacklog.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuBacklog.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuBacklog.button(2).trigger();
    });
};

var dtZincirMagazalarRaporuAdet;
function LoadZincirMagazalarRaporuAdet(filter) {
    dtZincirMagazalarRaporuAdet = $('#dtZincirMagazalarRaporuAdet').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalarRaporuAdet",
            data: filter
        },
        columns: [
            { data: 'Adet' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAdet.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAdet.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAdet.button(2).trigger();
    });
};

var dtZincirMagazalarRaporuAltBayi;
function LoadZincirMagazalarRaporuAltBayi(filter) {
    dtZincirMagazalarRaporuAltBayi = $('#dtZincirMagazalarRaporuAltBayi').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalarRaporuAltBayi",
            data: filter
        },
        columns: [
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Tat' },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoGelisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KargoTeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Unvan' },
            { data: 'MusteriAdi' },
            { data: 'Bolge' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'FormStatusu' },
            { data: 'DepartmanStatusu' },
            { data: 'City' },
            { data: 'County' },
            { data: 'BekleyenParcalar' },
            { data: 'BekleyenParcaKod' },
            { data: 'DegisenParcalar' },
            { data: 'Yapilanislem' },
            { data: 'Ucret' },
            { data: 'Sikayetler' },
            { data: 'OnarimSuresiServis' },
            { data: 'GarantiDahili' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KaydiAlan' },
            { data: 'TeknisyenKodu' },
            { data: 'Geridonussayisi' },
            { data: 'Gelissayisi' },
            { data: 'StokKodu' },
            { data: 'UrunTanimi' },
            { data: 'YuksekDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YuksekGonderimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'SwapImei' },
            { data: 'OnarimSuresi' },
            { data: 'UlasimKanali' },
            { data: 'MasterAkisNo' },
            { data: 'MusteriSegmenti' },
            { data: 'UcretOnayAciklama' },
            { data: 'Kargo' },
            { data: 'BayiPortal' },
            { data: 'TimPortal' },
            { data: 'SonKullanici' },
            { data: 'Gsayisi' },
            { data: 'OnarimtamamlanmasuresiMusteri' },
            { data: 'OnarimtamamlanmasuresiServis' },
            { data: 'BekleyenlerMusteri' },
            { data: 'BekleyenlerServis' },
            { data: 'MusteriSebepliBekleme' },
            { data: 'TeslimatAciklama' },
            { data: 'StoktaOlmayanParcalar' },
            { data: 'FaturaBrutTutar' },
            { data: 'NetIndirimTutari' },
            { data: 'FaturaNo' },
            { data: 'OdemeTuru' },
            { data: 'YuksekSeviye' },
            { data: 'KayitSitesi' },
            { data: 'Reduntant' },
            { data: 'ReduntantCount' },
            { data: 'BayiKodu' },
            { data: 'SubeKodu' },
            { data: 'BayiAdres' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'HakedisTamirKodu' },
            { data: 'OnarimtamamlanmasuresiServis2' },
            { data: 'MusteriSebepliBekleme2' },
            { data: 'KurumsalId' },
            { data: 'Email' },
            { data: 'Fiyatonayatilmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Fiyatonayalmatarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Altbayikodu' },
            { data: 'IscilikUcreti' },
            { data: 'ParcaTutar' },
            { data: 'GittigiGidecegiSite' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAltBayi.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAltBayi.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalarRaporuAltBayi.button(2).trigger();
    });
};

var dtZincirMagazalariAylikRaporu;
function LoadZincirMagazalariAylikRaporu(filter) {
    dtZincirMagazalariAylikRaporu = $('#dtZincirMagazalariAylikRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalariAylikRaporu",
            data: filter
        },
        columns: [
            { data: 'GarantiDahili' },
            { data: 'Marka' },
            { data: 'ZincirSwapImei' },
            { data: 'ImeiNo' },
            { data: 'KayitSitesi' },
            { data: 'Unvan' },
            { data: 'Beklemesuresi' },
            { data: 'Teslimsuresi' },
            { data: 'Adet' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'DepartmanStatusu' },
            { data: 'FormStatusu' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Ucret' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariAylikRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariAylikRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariAylikRaporu.button(2).trigger();
    });
};

var dtZincirMagazalariMsRaporu;
function LoadZincirMagazalariMsRaporu(filter) {
    dtZincirMagazalariMsRaporu = $('#dtZincirMagazalariMsRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetZincirMagazalariMsRaporu",
            data: filter
        },
        columns: [
            { data: 'KayitSitesi' },
            { data: 'Gecensure' },
            { data: 'OnarimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'BayiAdres' },
            { data: 'BayiAdresadet' },
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Unvan' },
            { data: 'DepartmanStatusu' },
            { data: 'FormStatusu' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariMsRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariMsRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtZincirMagazalariMsRaporu.button(2).trigger();
    });
};

var dtBekleyenFormlarRaporu;
function LoadBekleyenFormlarRaporu(filter) {
    dtBekleyenFormlarRaporu = $('#dtBekleyenFormlarRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetBekleyenFormlarRaporu",
            data: filter
        },
        columns: [
            { data: 'Site' },
            { data: 'KayitSitesi' },
            { data: 'Yil' },
            { data: 'FormNo' },
            { data: 'TamirKodu' },
            { data: 'TamirAciklamasi' },
            { data: 'BayiKodu' },
            { data: 'BayiUnvani' },
            { data: 'UreticiKodu' },
            { data: 'UreticiAdi' },
            { data: 'ModelKodu' },
            { data: 'ModelTanimi' },
            { data: 'CihazKodu' },
            { data: 'SeriNo' },
            { data: 'CihazTanimi' },
            { data: 'ImeiNo' },
            { data: 'GonderenSirketFormTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'IscilikUcretikdvdahil' },
            { data: 'ParcaTutarkdvdahil' },
            { data: 'Fiyatonayaciklama' },
            { data: 'FormTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Garanti' },
            { data: 'SikayetKodlari' },
            { data: 'ArizaKodlari' },
            { data: 'SikayetTanimlari' },
            { data: 'Gelissayisi' },
            { data: 'Geridonussayisi' },
            { data: 'BayiAdi' },
            { data: 'SonKullanici' },
            { data: 'DepartmanKodu' },
            { data: 'DepartmanStatusu' },
            { data: 'KaydiAlan' },
            { data: 'KaydiAlaninAdi' },
            { data: 'TeknisyenKodu' },
            { data: 'TeknisyenAdi' },
            { data: 'YuksekSeviyeteslimalan' },
            { data: 'YuksekSeviyegonderen' },
            { data: 'BolgeTeknisyeni' },
            { data: 'Parcalar' },
            { data: 'EksikParcaTanimi' },
            { data: 'WarrantyType' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeslimatbekliyorTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'StoktaOlmayanParcalar' },
            { data: 'StoktaOlmayanParcaTanimi' },
            { data: 'EmanetImeiNo' },
            { data: 'LhubSwapImei' },
            { data: 'Degisimbekliyortarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'OnarildiDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'BayiPortal' },
            { data: 'TimPortal' },
            { data: 'PortalSonKullanici' },
            { data: 'YsGonderimkarariverilditarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YsGonderilditarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YsTeslimAlmaTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'ZincirMagza' },
            { data: 'OnarimtamamlanmasuresiServis' },
            { data: 'BekleyenlerServis' },
            { data: 'MusteriSebepliBekleme' },
            { data: 'IletisimTelefonu' },
            { data: 'Telefon1' },
            { data: 'Telefon2' },
            { data: 'Kargo' },
            { data: 'LhubStatu' },
            { data: 'FormunGitSite' },
            { data: 'Vid' },
            { data: 'BayiTelefonu' },
            { data: 'CafeId' },
            { data: 'Rma' },
            { data: 'BelgeTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'OzelMusteri' },
            { data: 'ActKanal' },
            { data: 'Hizmet10Gun' },
            { data: 'BayiKayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Cephizirno' },
            { data: 'GelenKutuNo' },
            { data: 'GidenKutuNo' },
            { data: 'Ld' },
            { data: 'Wrt' },
            { data: 'Wpt' },
            { data: 'Grms' },
            { data: 'Altbayikodu' },
            { data: 'Altbayiunvan' },
            { data: 'HasarNo' },
            { data: 'Kurumsalid' },
            { data: 'Agfaturatutar' },
            { data: 'Eurocrossno' },
            { data: 'Ifsectodemenindustugutarih' },
            { data: 'Hesap' },
            { data: 'Segmentt' },
            { data: 'Baskasirket' },
            { data: 'Baskasirketgonderildi' },
            { data: 'Baskasirketteslimalma' },
            { data: 'Faturabeklemetarihi' },
            { data: 'Parcabekliyor' },
            { data: 'Swapbekliyor' },
            { data: 'Anakartbekliyor' },
            { data: 'Swapimei' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'ParcaGelisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'FormUcreti' },
            { data: 'Tedarikci' },
            { data: 'IscilikUcreti' },
            { data: 'ParcaTutar' },
            { data: 'ParcaListeFiyati' },
            { data: 'ArizaKodlari' },
            { data: 'ArizaTanimi' },
            { data: 'RimKodlari' },
            { data: 'OzelAktarmaMi' },
            { data: 'Globalshortage' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarRaporu.button(2).trigger();
    });
};

var dtFixPackPoliceKayitlari;
function LoadFixPackPoliceKayitlari(filter) {
    dtFixPackPoliceKayitlari = $('#dtFixPackPoliceKayitlari').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetFixPackPoliceKayitlari",
            data: filter
        },
        columns: [
            { data: 'FormNo' },
            { data: 'Years' },
            { data: 'FirstName' },
            { data: 'LastName' },
            { data: 'Phone' },
            { data: 'Email' },
            { data: 'StoreCode' },
            { data: 'PersonCode' },
            { data: 'ProviderTransId' },
            { data: 'Fiyat' },
            { data: 'PaketAdi' },
            { data: 'InvoiceDate' },
            { data: 'OrderDate' },
            { data: 'DeviceserialNumber' },
            { data: 'BrandName' },
            { data: 'ProductName' },
            { data: 'Sehir' },
            { data: 'Ilce' },
            { data: 'PaketFiyati' },
            { data: 'Sonuc' },
            { data: 'SozlesmeLink' },
            { data: 'Param1' },
            { data: 'Param2' },
            { data: 'Param3' },
            { data: 'Param4', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFixPackPoliceKayitlari.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFixPackPoliceKayitlari.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFixPackPoliceKayitlari.button(2).trigger();
    });
};

var dtKargoTutanak;
function LoadKargoTutanak(filter) {
    dtKargoTutanak = $('#dtKargoTutanak').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetKargoTutanak",
            data: filter
        },
        columns: [
            { data: 'Sira' },
            { data: 'Ifsirsaliyeno' },
            { data: 'Formno' },
            { data: 'Kargofirma' },
            { data: 'Unvan' },
            { data: 'Il' },
            { data: 'Parcaadedi' },
            { data: 'Entegrasyondurum' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtKargoTutanak.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtKargoTutanak.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtKargoTutanak.button(2).trigger();
    });
};

var dtKvkPlazaGarantiKontrol;
function LoadKvkPlazaGarantiKontrol(filter) {
    dtKvkPlazaGarantiKontrol = $('#dtKvkPlazaGarantiKontrol').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetKvkPlazaGarantiKontrol",
            data: filter
        },
        columns: [
            { data: 'Kvkici' },
            { data: 'SerialNo' },
            { data: 'GarantiBitisTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtKvkPlazaGarantiKontrol.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtKvkPlazaGarantiKontrol.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtKvkPlazaGarantiKontrol.button(2).trigger();
    });
};

var dtSwapRaporu;
function LoadSwapRaporu(filter) {
    dtSwapRaporu = $('#dtSwapRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetSwapRaporu",
            data: filter
        },
        columns: [
            { data: 'ImeiNo' },
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Bolge' },
            { data: 'OldImeiNo' },
            { data: 'TeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSwapRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSwapRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtSwapRaporu.button(2).trigger();
    });
};

var dtParcaBazliWipRapor;
function LoadParcaBazliWipRapor(filter) {
    dtParcaBazliWipRapor = $('#dtParcaBazliWipRapor').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetParcaBazliWipRapor",
            data: filter
        },
        columns: [
            { data: 'Model' },
            { data: 'OrderNumber' },
            { data: 'Tat' },
            { data: 'Formstokkod' },
            { data: 'Marka' },
            { data: 'CafeId' },
            { data: 'SerialNo' },
            { data: 'WipUpdate' },
            { data: 'Warranty' },
            { data: 'ImeiIn' },
            { data: 'GoodsReceiveDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'LastStateDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'WarrantyDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'PlantName' },
            { data: 'State' },
            { data: 'Parcakategori' },
            { data: 'TeknisyenKodu' },
            { data: 'Parcastatu' },
            { data: 'Partnumber' },
            { data: 'Modeltanim' },
            { data: 'Partsdescription' },
            { data: 'Bolgestok' },
            { data: 'Parcataleptarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Stok' },
            { data: 'Alternatifstok' },
            { data: 'Waitingpnqty' },
            { data: 'Trackingnumber' },
            { data: 'Pgitime' },
            { data: 'Sonstatu' },
            { data: 'Expcleardate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Action' },
            { data: 'EndUser' },
            { data: 'Periyod' },
            { data: 'PriceListNo' },
            { data: 'Id' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtParcaBazliWipRapor.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtParcaBazliWipRapor.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtParcaBazliWipRapor.button(2).trigger();
    });
};

var dtBayiAdetleri;
function LoadBayiAdetleri(filter) {
    dtBayiAdetleri = $('#dtBayiAdetleri').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetBayiAdetleri",
            data: filter
        },
        columns: [
            { data: 'SahaTemsilcisi' },
            { data: 'AdiSoyadi' },
            { data: 'BayiKodu' },
            { data: 'BayiAdi' },
            { data: 'Il' },
            { data: 'Ilce' },
            { data: 'BayiAdresi' },
            { data: 'AddressId' },
            { data: 'Marka' },
            { data: 'KayitSitesi' },
            { data: 'Gd' },
            { data: 'Adet' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtBayiAdetleri.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtBayiAdetleri.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtBayiAdetleri.button(2).trigger();
    });
};

var dtBekleyenFormlarHizliRapor;
function LoadBekleyenFormlarHizliRapor(filter) {
    dtBekleyenFormlarHizliRapor = $('#dtBekleyenFormlarHizliRapor').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetBekleyenFormlarHizliRapor",
            data: filter
        },
        columns: [
            { data: 'Site' },
            { data: 'KayitSitesi' },
            { data: 'Yil' },
            { data: 'FormNo' },
            { data: 'BayiKodu' },
            { data: 'BayiUnvani' },
            { data: 'UreticiKodu' },
            { data: 'Marka' },
            { data: 'ModelKodu' },
            { data: 'ModelTanimi' },
            { data: 'CihazKodu' },
            { data: 'SeriNo' },
            { data: 'CihazTanimi' },
            { data: 'ImeiNo' },
            { data: 'Kayittarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'YsformTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Garanti' },
            { data: 'SikayetKodlari' },
            { data: 'Gelissayisi' },
            { data: 'Geridonussayisi' },
            { data: 'BayiAdi' },
            { data: 'GlobalId' },
            { data: 'SonKullanici' },
            { data: 'DepartmanKodu' },
            { data: 'DepartmanStatusu' },
            { data: 'SonStatuTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Tat' },
            { data: 'HuaweSure' },
            { data: 'KaydiAlan' },
            { data: 'KaydiAlaninAdi' },
            { data: 'TeknisyenKodu' },
            { data: 'TeknisyenAdi' },
            { data: 'WarrantyType' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'LhubSwapImei' },
            { data: 'OnarildiDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'ZincirMagza' },
            { data: 'IletisimTelefonu' },
            { data: 'Telefon1' },
            { data: 'Telefon2' },
            { data: 'Email' },
            { data: 'Kargo' },
            { data: 'LhubStatu' },
            { data: 'FormunGitSite' },
            { data: 'Vid' },
            { data: 'BayiTelefonu' },
            { data: 'CafeId' },
            { data: 'BelgeTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'OzelMusteri' },
            { data: 'ActKanal' },
            { data: 'Hizmet10Gun' },
            { data: 'BayiKayitTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'GelenKutuNo' },
            { data: 'GidenKutuNo' },
            { data: 'Ld' },
            { data: 'Wrt' },
            { data: 'Wpt' },
            { data: 'Grms' },
            { data: 'Altbayikodu' },
            { data: 'Altbayiunvan' },
            { data: 'HasarNo' },
            { data: 'Otuzgeridonus' },
            { data: 'Applehesap' },
            { data: 'NoStockParts' },
            { data: 'NoStockPartsDescription' },
            { data: 'Baskasirket' },
            { data: 'Baskasirketgonderildi' },
            { data: 'Baskasirketteslimalma' },
            { data: 'Gddenghyegecmismi' },
            { data: 'Ozelnot' },
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarHizliRapor.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarHizliRapor.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtBekleyenFormlarHizliRapor.button(2).trigger();
    });
};

var dtCokluOdemeRaporu;
function LoadCokluOdemeRaporu(filter) {
    dtCokluOdemeRaporu = $('#dtCokluOdemeRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetCokluOdemeRaporu",
            data: filter
        },
        columns: [
            { data: 'PaymentNo' },
            { data: 'VoucherType' },
            { data: 'PaymentDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'CreditAmount' },
            { data: 'UserGroup' },
            { data: 'NoteText' },
            { data: 'Identity' },
            { data: 'Tanim' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtCokluOdemeRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtCokluOdemeRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtCokluOdemeRaporu.button(2).trigger();
    });
};

var dtFixPackFiyatOgren;
function LoadFixPackFiyatOgren(filter) {
    dtFixPackFiyatOgren = $('#dtFixPackFiyatOgren').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetFixPackFiyatOgren",
            data: filter
        },
        columns: [
            { data: 'FormNo' },
            { data: 'Paket1' },
            { data: 'Paket1tutar' },
            { data: 'Paket2' },
            { data: 'Paket2tutar' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtFixPackFiyatOgren.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtFixPackFiyatOgren.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtFixPackFiyatOgren.button(2).trigger();
    });
};

var dtHizmetVerilenMarkaModeller;
function LoadHizmetVerilenMarkaModeller() {
    dtHizmetVerilenMarkaModeller = $('#dtHizmetVerilenMarkaModeller').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetHizmetVerilenMarkaModeller"
        },
        columns: [
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Marka' },
            { data: 'Urun' },
            { data: 'Model' },
            { data: 'Ifs' },
            { data: 'GarantiKontrol' },
            { data: 'GarantiDurumu' },
            { data: 'YsBolge' },
            { data: 'HizmetVeren' },
            { data: 'SonGuncelleyen' },
            { data: 'SonGuncellemeDate' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtHizmetVerilenMarkaModeller.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtHizmetVerilenMarkaModeller.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtHizmetVerilenMarkaModeller.button(2).trigger();
    });
};

var dtAltBayiBilgileriRaporu;
function LoadAltBayiBilgileriRaporu(filter) {
    dtAltBayiBilgileriRaporu = $('#dtAltBayiBilgileriRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetAltBayiBilgileriRaporu",
            data: filter
        },
        columns: [
            { data: 'SahaTemsilcisi' },
            { data: 'AdiSoyadi' },
            { data: 'BayiKodu' },
            { data: 'BayiAdi' },
            { data: 'Il' },
            { data: 'Ilce' },
            { data: 'BayiAdresi' },
            { data: 'AddressId' },
            { data: 'Marka' },
            { data: 'KayitSitesi' },
            { data: 'Gd' },
            { data: 'Adet' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtAltBayiBilgileriRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtAltBayiBilgileriRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtAltBayiBilgileriRaporu.button(2).trigger();
    });
};

var dtSahaTemsilcisiParcaSatisRaporu;
function LoadSahaTemsilcisiParcaSatisRaporu(filter) {
    dtSahaTemsilcisiParcaSatisRaporu = $('#dtSahaTemsilcisiParcaSatisRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetSahaTemsilcisiParcaSatisRaporu",
            data: filter
        },
        columns: [
            { data: 'OrderNo' },
            { data: 'SahaTemsilcisi' },
            { data: 'Site' },
            { data: 'Sahatemsilcikodu' },
            { data: 'CustomerNo' },
            { data: 'Unvan' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'PartNo' },
            { data: 'Aciklama' },
            { data: 'Adet' },
            { data: 'Fiyatlistesi' },
            { data: 'Satisfiyat' },
            { data: 'Maliyetkdvdahil' },
            { data: 'Toplam' },
            { data: 'Kar' },
            { data: 'WantedDeliveryDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'State' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtSahaTemsilcisiParcaSatisRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtSahaTemsilcisiParcaSatisRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtSahaTemsilcisiParcaSatisRaporu.button(2).trigger();
    });
};

var dtTeknisyenPerformansRaporu;
function LoadTeknisyenPerformansRaporu(filter) {
    dtTeknisyenPerformansRaporu = $('#dtTeknisyenPerformansRaporu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print'
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/GetTeknisyenPerformansRaporu",
            data: filter
        },
        columns: [
            { data: 'TeknisyenKodu' },
            { data: 'AdiSoyadi' },
            { data: 'Onarim' },
            { data: 'ParcaBekleyen' },
            { data: 'Degisim' },
            { data: 'FiyatOnay' },
            { data: 'MusteriKaynakliBekleyen' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtTeknisyenPerformansRaporu.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtTeknisyenPerformansRaporu.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtTeknisyenPerformansRaporu.button(2).trigger();
    });
};

var dtDashboardReport;
function LoadDashboardReport(reportName, dateRange, filter) {
    $('#dtDashboardReport').dataTable().fnDestroy();
    dtDashboardReport = $('#dtDashboardReport').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        buttons: [
            {
                extend: 'excelHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            },
            {
                extend: 'pdfHtml5',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            },
            {
                extend: 'print',
                exportOptions: {
                    format: {
                        body: function (data, row, column, node) {
                            if (typeof data !== 'undefined') {
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.', '').replace(',', '.');
                                    }
                                    else {
                                        data = data;
                                    }
                                }
                            }
                            return data;
                        }
                    }
                }
            }
        ],
        ajax: {
            type: "POST",
            url: "/QuickReport/LoadDashboardReport",
            data: { 'reportName': reportName, 'DateRange': dateRange, 'filter': filter }
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Contract' },
            { data: 'ToContract' },
            { data: 'FirstContract' },
            { data: 'OnarildiDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'LocalState' },
            { data: 'DepartmanKodu' },
            { data: 'CafeId' },
            { data: 'ImeiNo' },
            { data: 'SerialNo' },
            { data: 'CommodityCode' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'StateDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'WarrantyType' },
            { data: 'TeknisyenKodu' },
            { data: 'TeslimatAciklama' },
            { data: 'CustomerNo' },
            { data: 'HasarNo' },
            { data: 'CustomerName' },
            { data: 'CustomerDated', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'UrunModel' },
            { data: 'PartNo' },
            { data: 'PartCatalogDescription' },
            { data: 'KayitYapan' },
            { data: 'ZincirSwapImei' },
            { data: 'PrevContract', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Cnsn', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'DepartmanKodu' },
            {
                data: 'Geridonussayisi', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data > 0) {
                            return '<span class="label label-lg label-light-warning label-inline">' + data + '</span>';
                        }
                    }
                    return data;
                }
            },
            { data: 'GelisSayisi' },
            { data: 'KaydiAlan' },
            { data: 'LabaAktaran' },
            { data: 'QualityController' },
            { data: 'TeslimEden' },
            { data: 'Gd', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'LabGirisDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'LabCikisDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'KkGirisDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'TeslimDate', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'PrevContract2' },
            { data: 'Kargo2', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TurkcellFormNo' },
            { data: 'EndUser' },
            { data: 'EndUserAddr1' },
            { data: 'EndUserAddr2' },
            { data: 'EndUserCity' },
            { data: 'EndUserCounty' },
            { data: 'EndUserPhone' },
            { data: 'TeslimatTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'State' },
            { data: 'BF' },
            { data: 'Btar', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'GRef' },
            { data: 'FaturaNo' },
            { data: 'BelgeTipi' },
            { data: 'ContactPhone' },
            { data: 'BbGarantiBitisTarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'OzelNot' },
            { data: 'Tim', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'FBrutTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'FNetTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'FKdvTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'Addr1' },
            { data: 'Addr2' },
            { data: 'City' },
            { data: 'County' },
            { data: 'Phone' },
            { data: 'ZincirSwapImei' },
            { data: 'YSTeslimAlmaTarihi', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'MasterAkisNo' },
            { data: 'KullaniciKodu' },
            { data: 'Sikayet' },
            { data: 'ServisKabulNo' },
            { data: 'KaporaTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'EmanetImei2' },
            { data: 'FormUcreti', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'Reduntant' },
            { data: 'Redundant' },
            { data: 'FaturaOlusTarih', render: function (data) { return data != null ? moment(data).format('DD.MM.YYYY HH:mm:ss') : ''; } },
            { data: 'Donem' },
            { data: 'LhubStatu' },
            { data: 'KayitDonemi' },
            { data: 'TeslimAlan' },
            { data: 'YSKararVerenTkns' },
            { data: 'FiyatGrubu' },
            { data: 'IrsNo' },
            { data: 'Tk', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'GlobalId' },
            { data: 'Email' },
            { data: 'MusteriAransin', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'GeriDon' },
            { data: 'Sigorta', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Doa', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'KampanyaTipi' },
            { data: 'EndUserAnket', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'KargoGonderiNo' },
            { data: 'KargoTeslimatNo' },
            { data: 'BbHubaGonderildi', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Channel' },
            { data: 'IsSpecialCustomer', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'MusteriAranmasin', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Hizmet10Gun', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'GelenKutuNo' },
            { data: 'GidenKutuNo' },
            { data: 'Kargo' },
            { data: 'Wrt' },
            { data: 'Wpt' },
            { data: 'Grms' },
            { data: 'Ld' },
            { data: 'PriceDesc' },
            { data: 'MalGrubu' },
            { data: 'AltBayiKodu' },
            { data: 'AltBayiUnvan' },
            { data: 'Segment' }
        ]
        , order: [[13, "desc"]]
    });

    $('#dr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtDashboardReport.button(0).trigger();
    });

    $('#dr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtDashboardReport.button(1).trigger();
    });

    $('#dr_export_print').on('click', function (e) {
        e.preventDefault();
        dtDashboardReport.button(2).trigger();
    });
};