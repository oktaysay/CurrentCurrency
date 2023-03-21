"use strict";

var dataFilter;
var dtGeneralFormTracking;

function LoadGeneralFormTracking(filter) {
    var i = 0;
    $('#dtGeneralFormTracking').dataTable().fnDestroy();
    dtGeneralFormTracking = $('#dtGeneralFormTracking').DataTable({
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
                                    if ($.isNumeric(data.replace(',', '.'))) {
                                        data = data.replace('.','').replace(',', '.');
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
                                //if (data != null) {
                                //    if (column === 3 || column === 4) {
                                //        return data;
                                //    }
                                //}
                                if (data != null) {
                                    data = $('<p>' + data + '</p>').text();
                                    //return $.isNumeric(data.replace(',', '.')) ? data.replace(',', '.') : data;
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
            url: "/GeneralFormTracking/FilterGeneralFormTracking",
            method: "post",
            dataType: "json",
            data: filter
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
            { data: 'DepartmanKodu' }, {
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
            /*{ data: 'OdemeTutari' , render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'IscilikTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' }  },
            { data: 'ParcaTutari', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' }  },*/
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
            { data: 'Segment' },
            { data: 'Tse', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TseCertificate', render: function (data) { return data == true ? 'Evet' : 'Hayır' } }
        ]
        , order: [[13, "desc"]],
        createdRow: function (row, data, rowIndex) {
            // Per-cell function to do whatever needed with cells
            i = i + 1;
            $(row).attr('data-row-id', i);
            var doa = data['Doa'];
            if (doa) {
                $(row).addClass('bg-primary text-white');
            }
            //$.each($('td', row), function (colIndex) {
            //    $(this).attr('data-row-id', i+1);
            //});
        }
    });

    $('#gft_export_excel').on('click', function (e) {
        e.preventDefault();
        dtGeneralFormTracking.button(0).trigger();
    });

    $('#gft_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtGeneralFormTracking.button(1).trigger();
    });

    $('#gft_export_print').on('click', function (e) {
        e.preventDefault();
        dtGeneralFormTracking.button(2).trigger();
    });

    LoadRightClick();
};



function InitDetay(data) {
    if (data.DepartmanKodu == "TESLİMAT") {
        window.open('/Delivery?Objid=' + encodeURIComponent(data.Objid), "_blank");
    } else if (data.DepartmanKodu == "RESEPSİYON") {
        window.open('/Reception?Objid=' + encodeURIComponent(data.Objid), "_blank");
    } else if (data.DepartmanKodu == "KALITEKONTROL") {
        window.open('/Quality?Objid=' + encodeURIComponent(data.Objid), "_blank");
    } else if (data.DepartmanKodu == "LABORATUVAR") {
        window.open('/Repair?Objid=' + encodeURIComponent(data.Objid), "_blank");
    } else if (data.DepartmanKodu == "BÖLGE") {
        window.open('/Reception?Objid=' + encodeURIComponent(data.Objid), "_blank");
    } else if (data.DepartmanKodu == "YÜKSEK SEVIYE") {
        window.open('/Reception?Objid=' + encodeURIComponent(data.Objid), "_blank");
    }
}
function InitFormTarihcesi(data) {
    window.open('/Reports/ServiceTrans?FormNo=' + data.FormNo, "_blank");
}
function InitFormBilgileriGoruntuleme(data) {
    window.open('/Reports/ServiceRequest?ObjId=' + encodeURIComponent(data.Objid), "_blank");
}
function InitFiyatOnayBilgisi(data) {

    window.open('/Payment/PaymentApprove?ObjId=' + encodeURIComponent(data.Objid), "_blank");

}
function InitBarkodBas(data) {
    if (data.DepartmanKodu == "RESEPSİYON") {
        $.ajax({
            url: "/Home/CreateResepsiyonBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });

    }
    else if (data.DepartmanKodu == "TESLİMAT") {
        $.ajax({
            url: "/Home/CreateDeliveryBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else if (data.DepartmanKodu == "LABORATUVAR") {
        $.ajax({
            url: "/Home/CreateResepsiyonBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });

    }
    else if (data.DepartmanKodu == "KALITEKONTROL") {
        $.ajax({
            url: "/Home/CreateResepsiyonBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });

    }
    else if (data.DepartmanKodu == "BÖLGE") {
        $.ajax({
            url: "/Home/CreateResepsiyonBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });

    }
    else if (data.DepartmanKodu == "YÜKSEK SEVİYE") {
        $.ajax({
            url: "/Home/CreateResepsiyonBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });

    }
    else {
        Swal.fire({
            text: "Bu Statü İçin Barkod Bulunmamaktadır.",
            title: "Barkod",
            icon: "info",
            showCancelButton: false,
            confirmButtonText: "Tamam",
            cancelButtonText: "İptal",
            customClass: {
                confirmButton: 'btn btn-success btn-shadow font-weight-bold min-w-100px',
                cancelButton: 'btn btn-primary btn-shadow font-weight-bold min-w-100px'
            },
            reverseButtons: true
        });
    }
}
function InitSeriNoluBarkodBas(data) {
    if (filter.ObjId != "") {
        $.ajax({
            url: "/Home/CreateSeriNoBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}
function InitLojistikBarkodBas(data) {
    if (filter.ObjId != "") {
        $.ajax({
            url: "/Home/CreateLojBarcode",
            method: "post",
            data: {
                'Years': data.Years,
                'FormNo': data.FormNo
            },
            success: function (result) {
                $("#LoadModal").html("");
                $("#LoadModal").append(result);
                $("#LoadModal").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.responseJSON);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}
function InitKayıtFormu(data) {
    if (filter.ObjId != "") {
        var formNo = data.FormNo;
        var years = data.Years;
        if (formNo != "" && years != "") {
            Swal.fire({
                text: "Lütfen çıktı almak istediğiniz kağıt boyutunu seçiniz.",
                title: "Form Boyutu",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "A4",
                //cancelButtonText: "A5",
                customClass: {
                    confirmButton: 'btn btn-success btn-shadow font-weight-bold min-w-100px',
                    cancelButton: 'btn btn-primary btn-shadow font-weight-bold min-w-100px'
                },
                reverseButtons: true
            }).then(function (emmaConfirm) {
                if (emmaConfirm.value) {
                    window.open('/Home/RegistrationFormNew?Years=' + years + '&FormNo=' + formNo, '_blank');
                }
                /*else {
                    window.open('/Home/HRegistrationForm?Years=' + years + '&FormNo=' + formNo + '&PageSize=A5', '_blank');
                }*/
            });

        };
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}
function InitOzelNotTanimlama(data) {

    var filter = {
        Objid: data['Objid'],
        Years: data['Years'],
        FormNo: data['FormNo']
    };

    if (filter.Objid != "") {
        $.ajax({
            url: '/Repair/InitOzelNotModal',
            method: "post",
            data: filter,
            success: function (result) {
                $("#divOzelNotModal").html(result);
                LoadServiceSpecialNote(filter.Years, filter.FormNo, false, true, 5, true);
                LoadServiceSpecialNote2(filter.Years, filter.FormNo, false, false, 5, true);
                $("#modalOzelNot").modal("show");
            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}
function SaveOzelNot(isForKVK) {

    var data = {
        Note: $("#onDescription").val().trim(),
        OzelOnay: $("#onOzelOnay").is(":checked") ? "TRUE" : "FALSE",
        FormNo: dataFilter.FormNo,
        Years: dataFilter.Years,
        isForKVK: isForKVK
    };

    $.ajax({
        url: '/Repair/SaveOzelNot',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                $("#onDescription").val('');
                $("#onOzelOnay").removeAttr('checked');

                dtServiceSpecialNote.ajax.reload();
                dtServiceSpecialNote2.ajax.reload();

                ScreenMessage("success", "İşlem Başarılı", result.Message);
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
function InitCagriKaydiAcma(data) {
    window.open('/CcCase/NewCcCase?ObjId=' + data.Objid, "_blank");
}
function InitCallCenterBilgisi(data) {
    window.open('/CcCase?FormNo=' + data.FormNo, "_blank");

}
function InitSmsGonder(data) {
    if (filter.ObjId != "") {
        window.open('/Sms/SmsSend?PhoneNumber=' + data.ContactPhone, "_blank");
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Seçilmedi.");
    }
}


jQuery(document).ready(function () {

    //LoadGeneralFormTracking();

});

function LoadRightClick() {
    var RowData = null;
    $('#dtGeneralFormTracking tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtGeneralFormTracking').DataTable().row(this).data();
        if (e.button == 2) {
            RowData = data;
        }
        else {
            RowData = null;
        }
    });
    var dtGeneralFormTrackingMenu = new BootstrapMenu('#dtGeneralFormTracking tbody', {
        fetchElementData: function () {
            return RowData;
        },
        actionsGroups: [
            ['Detay'],
            ['FormTarihcesi', 'FormBilgileriGoruntuleme', 'FiyatOnayBilgisi'],
            ['BarkodBas', 'SeriNoluBarkodBas', 'LojistikBarkodBas'],
            ['KayıtFormu', 'CagriKaydiAcma', 'CallCenterBilgisi'],
            ['SmsGonder']
        ],
        actions: {
            Detay: {
                name: 'Detay',
                /*iconClass: 'fa-trash-o',*/
                onClick: function (row) {
                    InitDetay(RowData);
                }/*,
                isEnabled: function (row) {
                    return false;
                },
                isShown: function (row) {
                    return !row.isEditable;
                }*/
            },
            FormTarihcesi: {
                name: 'Form Tarihçesi',
                onClick: function (row) {
                    InitFormTarihcesi(RowData);
                }
            },
            FormBilgileriGoruntuleme: {
                name: 'Form Bilgileri Görüntüleme',
                onClick: function (row) {
                    InitFormBilgileriGoruntuleme(RowData);
                }
            },
            FiyatOnayBilgisi: {
                name: 'Fiyat Onay Bilgisi',
                onClick: function (row) {
                    InitFiyatOnayBilgisi(RowData);
                }
            },
            BarkodBas: {
                name: 'Barkod Bas',
                onClick: function (row) {
                    InitBarkodBas(RowData);
                }
            },
            SeriNoluBarkodBas: {
                name: 'Seri Nolu Barkod Bas',
                onClick: function (row) {
                    InitSeriNoluBarkodBas(RowData);
                }
            },
            LojistikBarkodBas: {
                name: 'Barkod Bas-Lojistik',
                onClick: function (row) {
                    InitLojistikBarkodBas(RowData);
                }
            },
            KayıtFormu: {
                name: 'Kayıt Formu',
                onClick: function (row) {
                    InitKayıtFormu(RowData);
                }
            },
            CagriKaydiAcma: {
                name: 'Çağrı Kaydı Açma No Wiz',
                onClick: function (row) {
                    InitCagriKaydiAcma(RowData);
                }
            },
            CallCenterBilgisi: {
                name: 'Call Center Bilgisi',
                onClick: function (row) {
                    InitCallCenterBilgisi(RowData);
                }
            },
            SmsGonder: {
                name: 'Sms Gönder',
                onClick: function (row) {
                    InitSmsGonder(RowData);
                }
            }
        }
    });
}