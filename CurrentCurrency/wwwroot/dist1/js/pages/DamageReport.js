"use strict";

var dtDamageReport;
var filter;
function LoadDamageReportList(filter) {
    dtDamageReport = $('#dtDamageReport').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        order: false,
        buttons: [
            'excelHtml5',
            'pdfHtml5',
            'print',
        ],
        ajax: {
            url: "/DamageReport/GetDamageReportList",
            type: "POST",
            data: filter

        },
        columns: [
            { data: 'HasarNo' },
            { data: 'MusteriAdiSoyadi' },
            { data: 'TckNo' },
            { data: 'Urun' },
            { data: 'KampanyaAdi' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'Imei' },
            { data: 'CihazFiyat' },
            { data: 'Email' },
            { data: 'Email2' },
            { data: 'Gsm' },
            { data: 'Gsm2' },
            { data: 'SigortaBaslangic', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'SigortaBitis', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Hikaye' },
            { data: 'HasarTeminat' },
            { data: 'HasarSebebi' },
            { data: 'HasarYer' },
            { data: 'HasarTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'KayitTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'TelekomRegBilTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'PolisBilTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'PolisReferansNo' },
            { data: 'CihazAlinAdres' },
            { data: 'CihazAlinAdresIlce' },
            { data: 'CihazAlinAdresIl' },
            { data: 'CihazAlinPostaKodu', render: function (data) { return data != 0 ? data : '' } },
            { data: 'CihazTeslimAdres' },
            { data: 'CihazTeslimAdresIlce' },
            { data: 'CihazTeslimAdresIl' },
            { data: 'CihazTeslimPostaKodu', render: function (data) { return data != 0 ? data : '' } },
            { data: 'KayitYapan' },
            { data: 'Kurye', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ServisMerkezi' },
            { data: 'Statu' },
            { data: 'Years', render: function (data) { return data != 0 ? data : '' } },
            { data: 'FormNo' },
            { data: 'GlobalTaskId' },
            { data: 'HasarKaydi', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'HasarFormuGonTrh', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'IptalTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'IptalEdenUser' },
            { data: 'IptalAciklama' },
            { data: 'EuroCrossId' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateDamageReport(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                },
            }
        ],
        order: [[0, "desc"]],
        dom: 'l<"toolbar DamageReport">frtip'
    });

    //$("div.DamageReport").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewDamageReport()\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');


    $('#dr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtDamageReport.button(0).trigger();
    });

    $('#dr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtDamageReport.button(1).trigger();
    });

    $('#dr_export_print').on('click', function (e) {
        e.preventDefault();
        dtDamageReport.button(2).trigger();
    });
};

function HasarNoSelected() {
    $('[data-toggle="popover"]').popover('dispose');
    var Objid = $("#drpHasarNo").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/DamageReport/DamageReportSelected',
            type: "POST",
            dataType: "json",
            data: { 'Objid': Objid },
            success: function (result) {
                document.getElementById("Objid").value = result.Objid;
                document.getElementById("Objversion").value = result.Objversion;
                document.getElementById("selectedSeperator").classList.remove('invisible');
                document.getElementById("selectedHasarNo").innerText = 'Hasar No : ' + result.HasarNo;
                document.getElementById("MusteriAdiSoyadi").value = result.MusteriAdiSoyadi;
                document.getElementById("TckNo").value = result.TckNo;
                document.getElementById("Urun").value = result.Urun;
                document.getElementById("KampanyaAdi").value = result.KampanyaAdi;
                document.getElementById("Marka").value = result.Marka;
                document.getElementById("Model").value = result.Model;
                document.getElementById("Imei").value = result.Imei;
                document.getElementById("CihazFiyat").value = result.CihazFiyat;
                document.getElementById("Email").value = result.Email;
                document.getElementById("Email2").value = result.Email2;
                document.getElementById("Gsm").value = result.Gsm;
                document.getElementById("Gsm2").value = result.Gsm2;
                document.getElementById("SigortaBaslangic").value = moment(result.SigortaBaslangic).format('DD/MM/YYYY');
                document.getElementById("SigortaBitis").value = moment(result.SigortaBitis).format('DD/MM/YYYY');
                document.getElementById("Hikaye").value = result.Hikaye;
                document.getElementById("HasarTeminat").value = result.HasarTeminat;
                document.getElementById("HasarSebebi").value = result.HasarSebebi;
                document.getElementById("HasarYer").value = result.HasarYer;
                document.getElementById("HasarTarihi").value = moment(result.HasarTarihi).format('DD/MM/YYYY');
                document.getElementById("KayitTarihi").value = moment(result.KayitTarihi).format('DD/MM/YYYY');
                document.getElementById("TelekomRegBilTrh").value = moment(result.TelekomRegBilTrh).format('DD/MM/YYYY');
                document.getElementById("PolisBilTrh").value = moment(result.PolisBilTrh).format('DD/MM/YYYY');
                document.getElementById("PolisReferansNo").value = result.PolisReferansNo;
                document.getElementById("CihazAlinAdres").value = result.CihazAlinAdres;
                document.getElementById("CihazAlinAdresIlce").value = result.CihazAlinAdresIlce;
                document.getElementById("CihazAlinAdresIl").value = result.CihazAlinAdresIl;
                document.getElementById("CihazAlinPostaKodu").value = result.CihazAlinPostaKodu;
                document.getElementById("CihazTeslimAdres").value = result.CihazTeslimAdres;
                document.getElementById("CihazTeslimAdresIlce").value = result.CihazTeslimAdresIlce;
                document.getElementById("CihazTeslimAdresIl").value = result.CihazTeslimAdresIl;
                document.getElementById("CihazTeslimPostaKodu").value = result.CihazTeslimPostaKodu;
                document.getElementById("KayitYapan").value = result.KayitYapan;
                document.getElementById("Kurye").checked = result.Kurye;
                document.getElementById("ServisMerkezi").value = result.ServisMerkezi;
                document.getElementById("Statu").value = result.Statu;
                document.getElementById("Years").value = result.Years;
                document.getElementById("FormNo").value = result.FormNo;
                document.getElementById("HasarKaydi").checked = result.HasarKaydi;
                document.getElementById("HasarFormuGonTrh").value = moment(result.HasarFormuGonTrh).format('DD/MM/YYYY');
                document.getElementById("IptalAciklama").value = result.IptalAciklama;
                document.getElementById("EuroCrossId").value = result.EuroCrossId;

                filter = {
                    Objid: result.Objid,
                    Objversion: result.Objversion,
                    HasarNo: result.HasarNo,
                    IptalAciklama: result.IptalAciklama
                };
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
                document.getElementById("selectedSeperator").classList.add('invisible');
                document.getElementById("selectedHasarNo").innerText = "";
                ClearAll("divDamageReport");
            }
        });
    }
    else {
        document.getElementById("selectedSeperator").classList.add('invisible');
        document.getElementById("selectedHasarNo").innerText = "";
        ClearAll("divDamageReport");
    }
    setTimeout(() => {
        ShowPopup("divDamageReport");
    }, 1000);
}

function LoadDamageReport(filter) {
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedHasarNo").innerText = "";
    ClearAll("divDamageReport");
    $.ajax({
        url: "/DamageReport/FilterDamageReport",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'drpHasarNo', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                $('#drpHasarNo').val($('#drpHasarNo option:eq(1)').val()).trigger('change.select2');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function NewDamageReport() {
    $.ajax({
        url: "/DamageReport/NewDamageReport",
        method: "post",
        data: {},
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function InsertDamageReport(data) {
    $.ajax({
        url: '/DamageReport/InsertDamageReport',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearAll('divDamage');
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function UpdateDamageReport(Objid) {
    if (Objid != null && Objid != '') {
        window.open('/DamageReport/UpdateDamageReport?Objid=' + encodeURIComponent(Objid), "_blank");
    }
    else if (filter.Objid != null && filter.Objid != '') {
        window.location = '/DamageReport/UpdateDamageReport?Objid=' + encodeURIComponent(filter.Objid);
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Hasar No Seçmelisiniz.");
    }
};

function ModifyDamageReport(data) {
    $.ajax({
        url: '/DamageReport/ModifyDamageReport',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                window.location = '/DamageReport/DamageReportDetail?Objid=' + encodeURIComponent(data.Objid);
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function CancelDamageReport() {
    if (filter.Objid != null && filter.Objid != '') {
        if (filter.IptalAciklama == '' || filter.IptalAciklama == null) {
            ScreenMessage("error", "İşlem Başarısız", "Önce iptal açıklaması girmelisiniz.");
        }
        else {
            $.ajax({
                url: '/DamageReport/CancelDamageReport',
                type: "POST",
                dataType: "json",
                data: {
                    HasarNo: filter.HasarNo,
                    IptalAciklama: filter.IptalAciklama
                },
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        window.location = '/DamageReport/DamageReportDetail?Objid=' + encodeURIComponent(filter.Objid);
                    }
                    else {
                        ScreenMessage("error", "İşlem Başarısız", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        }
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Hasar No Seçmelisiniz.");
    }
}

function CopyDamageReport() {
    if (filter.Objid != null && filter.Objid != '') {
        window.location = '/DamageReport/CopyDamageReport?Objid=' + encodeURIComponent(filter.Objid);
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Hasar No Seçmelisiniz.");
    }
};

jQuery(document).ready(function () {
    //LoadDamageReportList();
});