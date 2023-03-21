"use strict";

function GetBireyselItem() {
    $("#tfMainChange").removeAttr("disabled", "disabled");
    var imeiNo = $('#tImei').val().trim();
    var formNo = $('#tFormNo').val().trim();

    if (imeiNo || formNo) {
        LoadCardifParcalar(imeiNo, formNo);
        LoadCardifDetail(imeiNo, formNo);
        if (imeiNo) {
            $('#tOkutulan').val(imeiNo);
        }
        if (formNo) {
            $('#tOkutulan').val(formNo);
        }
        $('#tImei').val('');
        $('#tFormNo').val('');
    }
    else {
        $('#tImei').val('');
        $('#tFormNo').val('');
    }
}

var dtCardifParcalar;
function LoadCardifParcalar(imeiNo,formNo) {
    dtCardifParcalar = $('#dtCardifParcalar').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/Cardif/GetCardifParcalar",
            data: { 'imeiNo': imeiNo, 'formNo': formNo }
        },
        columns: [
            { data: 'Adet' },
            { data: 'Fiyat' },
            { data: 'Kategori' },
            { data: 'FormNo' },
            { data: 'Years' },
            { data: 'Iscilik' },
            { data: 'Muafiyet' },
            { data: 'TotalAmount' },
            { data: 'Aciklama' },
            { data: 'Degisencihazmarkasi' },
            { data: 'Degisencihazmodeli' },
            { data: 'Swaprenk' },
            { data: 'Iban' },
            { data: 'Marka' }
        ]
    });
};

var dtEuroCrossLog;
function LoadCardifDetail(imeiNo, formNo) {
    dtEuroCrossLog = $('#dtEuroCrossLog').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/Cardif/GetCardifDetail",
            data: { 'imeiNo': imeiNo, 'formNo': formNo }
        },
        columns: [
            { data: 'Id' },
            { data: 'Parametre1' },
            { data: 'FormNo' },
            { data: 'Site' },
            { data: 'Fonksiyon' },
            { data: 'ResultCode' },
            { data: 'ResultDescription' },
            { data: 'EurocrosId' },
            { data: 'Parametre2' },
            { data: 'Parametre3' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Statu' },
            { data: 'Parcalar' }
        ],
        order: [0, 'desc']
    });
};