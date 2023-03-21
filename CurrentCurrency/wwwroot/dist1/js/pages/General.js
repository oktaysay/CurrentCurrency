"use strict";

//#region Get's 
var dtServiceStates;
function LoadServiceStates(Years, FormNo, AllowInsert, AllowUpdate) {
    dtServiceStates = $('#dtServiceStates').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetStates",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'DepartmanKodu' },
            { data: 'State' },
            {
                data: 'Finished', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'FinishedUser' },
            { data: 'FinishedDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceStates(\'' + data + '\')"> <i class="far fa-edit"></i></button>'
                    }
                    else {
                        return null;
                    }
                },
            }
        ],
    });
};

function LoadServiceTransHist(Years, FormNo, AllowInsert, AllowUpdate) {
    var dtStatuTarihcesi = $('#dtStatuTarihcesi').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceTransHist",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'UserId' },
            { data: 'Dated', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'DepartmanKodu' },
            { data: 'State' },
            { data: 'ImeiNo' },
            { data: 'GroupDesc' },
            { data: 'Description' },
            { data: 'LastTime' },
            { data: 'TotalDate' },
            { data: 'TotalTime' },
            { data: 'TotalTimeSer' },
            { data: 'Garanti', render: function (data) { if (data) { return 'Garanti Dahil' } else { return data == 'FALSE' ?'Garanti Hariç':'' } } },
            { data: 'Objversion' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            { targets: 2, type: "date" },
            {
                targets: 13,
                visible: false,
                searchable: false
            },
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceTransHist(' + data + ')"> <i class="far fa-edit"></i></button>';
                    }
                    else {
                        return null;
                    }
                },
            }
        ],
        order: [13, 'desc'],
        dom: 'l<"toolbar TransHist">frtip'
    });
    if (AllowInsert) {
        $("div.TransHist").html('<LoadCombutton type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceTransHist(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtServiceSikayet;
function LoadServiceComplaint(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtServiceSikayet = $('#dtServiceSikayet').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceComplaint",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'SikayetKodu' },
            { data: 'SkAciklama' },
            { data: 'DetayKodu' },
            { data: 'DtyAciklama' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        /*columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceComplaint(\'' + data + '\')"> <i class="far fa-edit"></i></button>';*/
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServiceComplaint\',\'' + data + '\',\'' + Objversion + '\',\'dtServiceSikayet\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ServiceComplaint">frtip'
    });
    if (AllowInsert) {
        $("div.ServiceComplaint").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceComplaint(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function LoadServiceComplaintOlds(ImeiNo, FormNo, AllowInsert, AllowUpdate) {
    var dtServiceSikayetOlds = $('#dtServiceSikayetOlds').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceComplaintOlds",
            data: { 'ImeiNo': ImeiNo, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'Years' },
            {
                data: 'FormNo', render: function (data, type, row) {
                    var years = row['Years'];
                    if (type === 'display') {
                        if (data != '') {
                            return '<a href="/Reports/ServiceRequest?Years=' + years + '&FormNo=' + data + '" target="_blank">' + data + '</a>';
                        } else {
                            return '';
                        }
                    }
                    return data;
                }
            },
            { data: 'DateEntered', render: function (data) { return moment(data).format('DD/MM/YYYY HH:mm:ss') } },
            { data: 'Sikayet' },
            { data: 'TesAciklama' }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateOldComplaint(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar ServiceSikayetOlds">frtip'
    });
    if (AllowInsert) {
        $("div.ServiceSikayetOlds").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceComplaintOlds(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function LoadServiceComplaintOldsFromImei(ImeiNo) {
    var dtServiceSikayetOlds = $('#dtServiceSikayetOlds').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceComplaintOldsFromImei",
            data: { 'ImeiNo': ImeiNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'Years' },
            {
                data: 'FormNo', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data != '') {
                            return '<a href="/Reports/ServiceTrans?FormNo=' + data + '" target="_blank">' + data + '</a>';
                        } else {
                            return '';
                        }
                    }
                    return data;
                }
            },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Sikayet' },
            { data: 'TesAciklama' }
        ]
    });
};

var dtTeslimatAciklamalari;
function LoadServiceDeliveryDescription(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtTeslimatAciklamalari = $('#dtTeslimatAciklamalari').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceDeliveryDescription",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Aciklama' },
            { data: 'Contract' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceDeliveryDescription(' + data + ')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServiceDeliveryDescription\',\'' + data + '\',\'' + Objversion + '\',\'dtTeslimatAciklamalari\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar DeliveryDescription">frtip'
    });
    if (AllowInsert) {
        $("div.DeliveryDescription").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceDeliveryDescription(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }

};

var dtServiceSpecialNote;
function LoadServiceSpecialNote(Years, FormNo, AllowInsert, AllowUpdate, pageLength = 10, showCheckbox = false) {
    dtServiceSpecialNote = $('.dtServiceSpecialNote').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        pageLength: pageLength,
        ajax: {
            type: "POST",
            url: "/General/GetServiceSpecialNote",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'RowNo' },
            { data: 'Description' },
            { data: 'FndUser' },
            { data: 'Dated', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : '' } },
            { data: 'Contract' },
            {
                data: 'OzelOnay', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceSpecialNote(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    else {
                        return null;
                    }
                },
            },
            {
                targets: 5,
                title: 'Özel Onay Notu',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<label class="checkbox"><input class="form-control" type="checkbox" ' + (row.OzelOnay ? "checked" : "") + ' readonly disabled><span></span></label>';
                },
            }
        ],
        dom: 'l<"toolbar SpecialNote">frtip'
    });
    if (AllowInsert) {
        $("div.SpecialNote").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceSpecialNote(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtServiceSpecialNote2;
function LoadServiceSpecialNote2(Years, FormNo, AllowInsert, AllowUpdate, pageLength = 10) {
    dtServiceSpecialNote2 = $('.dtServiceSpecialNote2').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        pageLength: pageLength,
        ajax: {
            type: "POST",
            url: "/General/GetServiceSpecialNote2",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'RowNo' },
            { data: 'Description' },
            { data: 'FndUser' },
            { data: 'Dated', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : '' } },
            { data: 'Contract' }
        ]
    });
};

var dtAlinanParca;
function LoadReceivedItem(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtAlinanParca = $('#dtAlinanParca').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetReceivedItem",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'PartNo' },
            { data: 'PartCatalogDescription' },
            { data: 'Qty' },
            { data: 'SerialNo' },
            { data: 'Contract' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateReceivedItem(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveReceivedItem\',\'' + data + '\',\'' + Objversion + '\',\'dtAlinanParca\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ReceivedItem">frtip'
    });
    if (AllowInsert) {
        $("div.ReceivedItem").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewReceivedItem(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtSikayetAriza;
function LoadComplaintFault(Years, FormNo, Contract, CommodityCode, AllowInsert, AllowUpdate, AllowRemove) {
    dtSikayetAriza = $('#dtSikayetAriza').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetComplaintFault",
            data: { 'Years': Years, 'FormNo': FormNo, 'Contract': Contract, 'CommodityCode': CommodityCode }
        },
        columns: [
            { data: 'DetayKodu' },
            { data: 'DetayTanimi' },
            { data: 'SikayetKodu' },
            { data: 'ArizaKodu' },
            { data: 'ArizaTanimi' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        /*columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateComplaintFault(\'' + data + '\', \'' + Years + '\', \'' + FormNo + '\')"> <i class="far fa-edit"></i></button>';*/
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveComplaintFault\',\'' + data + '\',\'' + Objversion + '\',\'dtSikayetAriza\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ComplaintFault">frtip'
    });
    if (AllowInsert) {
        $("div.ComplaintFault").html('<button type=\"button\" id=\"btnComplaintFault\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewComplaintFault(' + Years + ',' + FormNo + ',' + Contract + ') \"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtServisTamir;
function LoadServiceRepair(Years, FormNo, CommodityCode, AllowInsert, AllowUpdate, AllowRemove,AllowOthers) {
    dtServisTamir = $('#dtServisTamir').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceRepair",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Hurda', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Contract' },
            { data: 'ArızaKodu' },
            { data: 'DetayKodu' },
            { data: 'ArizaTanimi' },
            { data: 'Id' },
            { data: 'TamirTanimi' },
            { data: 'UreticiTamirKodu' },
            { data: 'RowNo' },
            { data: 'Iscilik' },
            { data: 'SubPartNo' },
            { data: 'ParcaTanimi' },
            { data: 'Note' },
            { data: 'CctRef' },
            { data: 'ModuleKodu' },
            { data: 'PartInStock' },
            { data: 'Qty' },
            { data: 'PriceListNo' },
            { data: 'Pb', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Pd', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Swap', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ImeiNo' },
            { data: 'SerialNo' },
            { data: 'PYear' },
            { data: 'PWeek' },
            { data: 'KvktListeFatura' },
            { data: 'DateEntered', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'OrderNo' },
            { data: 'PartInStock' },
            { data: 'ServisKoduId' },
            { data: 'ImeiNo2' },
            { data: 'TalepStatu' },
            { data: 'RefId' },
            { data: 'RefRowNo' },
            { data: 'ReportingPart' },
            { data: 'NetDoviz', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'NetTl', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'CareToolOnay', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'SebepCafeId' },
            { data: 'EntCode' },
            { data: 'Objversion' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: 38,
                visible: false,
                searchable: false
            },
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center min-w70",
                render: function (data, type, row) {
                    var orderNo = row['OrderNo'];
                    var qty = row['Qty'];
                    var hurda = row['Hurda'];
                    var talepStatu = row['TalepStatu'];
                    var talepStatuDb = row['TalepStatuDb'];
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Güncelle" onclick="UpdateServiceRepair(\'' + data + '\')"> <i class="far fa-edit text-white"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServiceRepair\',\'' + data + '\',\'' + Objversion + '\',\'dtServisTamir\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    if (AllowOthers) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Kopyala" onclick="CopyServiceRepair(\'' + data + '\')"> <i class="far fa-copy text-white"></i></button>';
                        if (orderNo != '') {
                            if (talepStatu == null) {
                                if (qty > 0) {
                                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-primary btn-hover-primary" title="Talep Oluştur" onclick="RequestPartCreate(\'' + data + '\')"> <i class="fas fa-file-medical text-white"></i></button>';
                                }
                                else {
                                    if (hurda == true) {
                                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-primary btn-hover-primary" title="Talep Oluştur" onclick="RequestPartCreate(\'' + data + '\')"> <i class="fas fa-file-medical text-white"></i></button>';
                                    }
                                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talep Oluştur" onclick="RequestPartCreate(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-medical text-white"></i></button>';
                                }
                                columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talebi İptal Et" onclick="RequestPartCancel(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-excel text-white"></i></button>';
                                //columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Rezerve Et" onclick="ReservePart(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-prescription"></i></button>';
                            }
                            else {
                                columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talep Oluştur" onclick="RequestPartCreate(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-medical text-white"></i></button>';
                                if (talepStatuDb != '3') {
                                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-danger btn-hover-danger" title="Talebi İptal Et" onclick="RequestPartCancel(\'' + data + '\')"> <i class="fas fa-file-excel text-white"></i></button>';
                                    /*if (talepStatu == 'Released') {
                                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon btn-icon-warning btn-hover-warning" title="Rezerve Et" onclick="ReservePart(\'' + data + '\')"> <i class="fas fa-file-prescription"></i></button>';
                                    }
                                    else {
                                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Rezerve Et" onclick="ReservePart(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-prescription"></i></button>';
                                    }*/
                                }
                                else {
                                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talebi İptal Et" onclick="RequestPartCancel(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-excel text-white"></i></button>';
                                    //columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Rezerve Et" onclick="ReservePart(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-prescription"></i></button>';
                                }
                            }                            
                        }
                        else {
                            columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talep Oluştur" onclick="RequestPartCreate(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-medical text-white"></i></button>';
                            columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Talebi İptal Et" onclick="RequestPartCancel(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-excel text-white"></i></button>';
                            //columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Rezerve Et" onclick="ReservePart(\'' + data + '\')" disabled="disabled"> <i class="fas fa-file-prescription"></i></button>';
                        }                        
                    }
                    if (orderNo != '') {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon" title="Barkod Bas" onclick="printFbBarcode(' + Years + ', ' + FormNo + ', ' + orderNo + ')"> <i class="fas fa-barcode text-white"></i></button>';
                    }
                    return columnResult;
                },
                order: [38, 'asc'],
            }
        ],

        createdRow: function (row, data, index) {
            if (data["TalepStatuDb"] == '9') {
                //$(row).css("background-color", "#32ff7e");
                $(row).addClass("gradient-45deg-green-teal");
            }
            else if (parseInt(data["PartInStock"]) >= parseInt(data["Qty"])) {
                //$(row).css("background-color", "#fffa65");                
                $(row).addClass("gradient-45deg-amber-amber");
            }
            else {
                //$(row).css("background-color", "#ff4d4d");
                $(row).addClass("gradient-45deg-red-pink");
            }
        },
        dom: 'l<"toolbar ServiceRepair">frtip'
    });
    if (AllowInsert) {
        $("div.ServiceRepair").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceRepair(' + Years + ',' + FormNo + ',\'' + CommodityCode + '\') \"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
    //$('#dtServisTamir tbody').on('mousedown', 'tr', function (e) {
    //    if (e.button !== 0) {
    //        return; // not left mouse button
    //    }
    //    table.$('tr.selected').removeClass('selected');
    //    $(this).addClass('selected');
    //    var data = $('#dtServisTamir').DataTable().row(this).data();
    //});
};

var dtAccidentAssurance;
function LoadServiceAccidentAssurance(Years, FormNo, AllowInsert, AllowUpdate) {
    dtAccidentAssurance = $('#dtAccidentAssurance').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceAccidentAssurance",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'Price', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'Description' },
            {
                data: 'IsActive', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'TranDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Param1' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    //var DetayKodu = row['ArizaKodu'];
                    //var ArizaKodu = row['ArizaKodu'];
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceAccidentAssurance(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar AccidentAssurance">frtip'
    });
    if (AllowInsert) {
        $("div.AccidentAssurance").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceAccidentAssurance(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function LoadServiceRepairSerialSwapInfo(Years, FormNo, AllowInsert, AllowUpdate) {
    var dtServiceSerialSwapInfo = $('#dtServiceSerialSwapInfo').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceSerialSwapInfo",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'ImeiNo' },
            { data: 'Years' },
            { data: 'Contract' },
            { data: 'FormNo' },
            { data: 'PYear' },
            { data: 'PWeek' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceRepairSerialSwapInfo(' + data + ')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar SwapInfo">frtip'
    });
    if (AllowInsert) {
        $("div.SwapInfo").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceRepairSerialSwapInfo(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function LoadServiceTransactionHistoryHigh(Years, FormNo, AllowInsert, AllowUpdate) {
    var dtServiceTransactionHistoryHigh = $('#dtServiceTransactionHistoryHigh').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceTransactionHistoryHigh",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'ContractDesc' },
            { data: 'Dated', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    //var DetayKodu = row['ArizaKodu'];
                    //var ArizaKodu = row['ArizaKodu'];
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceTransactionHistoryHigh(' + data + ')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar HistoryHigh">frtip'
    });
    if (AllowInsert) {
        $("div.HistoryHigh").attr('id', 'divTransactionHistoryHigh').html('<button type=\"button\" id=\"btnTransactionHistoryHigh\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceTransactionHistoryHigh(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};
var dtOdemeBilgileri;
function LoadServicePayment(Years, FormNo, AllowInsert, AllowUpdate) {
    dtOdemeBilgileri = $('#dtOdemeBilgileri').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServicePayment",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'RowNo' },
            { data: 'PaymentDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'OdemeTutari', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'KvktPaymentTypes' },
            { data: 'RangerDesc' },
            { data: 'InstituteId' },
            { data: 'CashAccount' },
            { data: 'NakitHesapTnm' },
            { data: 'IadeTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'IadeEdildi' },
            { data: 'PosId' },
            { data: 'KartNo' },
            { data: 'UserId' },
            { data: 'PaymentNo', "visible": false, },
            { data: 'Description' },
            { data: 'Objid', responsivePriority: -1 }


        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    //var DetayKodu = row['ArizaKodu'];
                    var formNo = row['formNo'];
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServicePayment(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar ServicePayment">frtip'
    });
    if (AllowInsert) {
        $("div.ServicePayment").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServicePayment(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>' + '<button type="button" class="btn btn-sm btn-light-danger ml-5" title="Transfer Et" onclick="PayTransfer(\'' + FormNo + '\')"> <i class="fas fa-exchange-alt"></i> Ödemeyi Transfer Et</button>');
    }

    //$('#dtOdemeBilgileri tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtOdemeBilgileri').DataTable().row(this).data();
    //    if (data.PaymentNo) {
    //        $("#ctxOdemeyiIptalEt").removeClass("disabled");
    //    } else {
    //        $("#ctxOdemeyiIptalEt").addClass("disabled");
    //    }
    //    if (e.button == 2) {
    //        $("#dtOdemeBilgileri").contextMenu({
    //            menuSelector: "#ctxMenuOdemeBilgileri",
    //            menuSelected: function (invokedOn, selectedMenu) {

    //                if (selectedMenu.text() == "Ödemeyi İptal Et") {
    //                    console.log(data);
    //                    $.ajax({
    //                        url: '/Function/OdemeyiIptalEt',
    //                        type: "POST",
    //                        dataType: "json",
    //                        data: {
    //                            'Years': Years,
    //                            'FormNo': FormNo,
    //                            'RowNo': data.RowNo
    //                        },
    //                        success: function (result) {
    //                            if (result.Success) {
    //                                ScreenMessage("success", "İşlem Başarılı", result.Message);
    //                                dtOdemeBilgileri.ajax.reload();
    //                            }
    //                            else {
    //                                ScreenMessage("error", "İşlem Başarısız", result.Message);
    //                            }
    //                        },
    //                        error: function (err) {
    //                            ScreenMessage("error", "Hata Oluştu", err.Message);
    //                        }
    //                    });

    //                }

    //            }
    //        });
    //    };
    //});
    var RowOBData = null;
    $('#dtOdemeBilgileri tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtOdemeBilgileri').DataTable().row(this).data();
        if (e.button == 2) {
            RowOBData = data;
        }
        else {
            RowOBData = null;
        }
    });
    var dtOdemeBilgileriMenu = new BootstrapMenu('#dtOdemeBilgileri tbody', {
        fetchElementData: function () {
            return RowOBData;
        },
        actions: {
            CancelPayment: {
                name: 'Ödemeyi İptal Et',
                /*iconClass: 'fa-trash-o',*/
                onClick: function (row) {
                    $.ajax({
                        url: '/Function/OdemeyiIptalEt',
                        type: "POST",
                        dataType: "json",
                        data: {
                            'Years': Years,
                            'FormNo': FormNo,
                            'RowNo': RowOBData.RowNo
                        },
                        success: function (result) {
                            if (result.Success) {
                                ScreenMessage("success", "İşlem Başarılı", result.Message);
                                dtOdemeBilgileri.ajax.reload();
                            }
                            else {
                                ScreenMessage("error", "İşlem Başarısız", result.Message);
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                },
                isEnabled: function (row) {
                    return true;
                }/*,
                isShown: function (row) {
                    return !row.isEditable;
                }*/
            }
        }
    });
};

var dtIadeBilgileri;
function LoadServiceReturn(Years, FormNo, AllowInsert, AllowUpdate) {
    dtIadeBilgileri = $('#dtIadeBilgileri').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceReturn",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'ReturnNo' },
            { data: 'ReturnDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Amount' },
            { data: 'PaymentType' },
            { data: 'PaymentTypeDb' },
            { data: 'ReturnAccount' },
            { data: 'ReturnIban' },
            { data: 'ReturnReason' },
            { data: 'NoteText' },
            { data: 'BranchApproved' },
            { data: 'BranchApprovalDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'MaınApproved' },
            { data: 'MaınApprovalDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'PaymentNo' },
            { data: 'Contract' },
            { data: 'CustomerName' },
            { data: 'Company' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    //var DetayKodu = row['ArizaKodu'];
                    var formNo = row['formNo'];
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceReturn(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar ServiceReturn">frtip'
    });
    if (AllowInsert) {
        $("div.ServiceReturn").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceReturn(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }

    var RowOBData = null;
    $('#dtIadeBilgileri tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtIadeBilgileri').DataTable().row(this).data();
        if (e.button == 2) {
            RowOBData = data;
        }
        else {
            RowOBData = null;
        }
    });
    var dtIadeBilgileri = new BootstrapMenu('#dtIadeBilgileri tbody', {
        fetchElementData: function () {
            return RowOBData;
        },
        actions: {
            CancelPayment: {
                name: 'Ödemeyi İptal Et',
                /*iconClass: 'fa-trash-o',*/
                onClick: function (row) {
                    $.ajax({
                        url: '/Function/OdemeyiIptalEt',
                        type: "POST",
                        dataType: "json",
                        data: {
                            'Years': Years,
                            'FormNo': FormNo,
                            'RowNo': RowOBData.RowNo
                        },
                        success: function (result) {
                            if (result.Success) {
                                ScreenMessage("success", "İşlem Başarılı", result.Message);
                                dtOdemeBilgileri.ajax.reload();
                            }
                            else {
                                ScreenMessage("error", "İşlem Başarısız", result.Message);
                            }
                        },
                        error: function (err) {
                            ScreenMessage("error", "Hata Oluştu", err.Message);
                        }
                    });
                },
                isEnabled: function (row) {
                    return true;
                }/*,
                isShown: function (row) {
                    return !row.isEditable;
                }*/
            }
        }
    });
};

var dtUcretIadesi;
function LoadServicePriceRefund(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtUcretIadesi = $('#dtUcretIadesi').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServicePriceRefund",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Contract' },
            { data: 'Sebep' },
            { data: 'CustomerNo' },
            { data: 'MusteriAdi' },
            { data: 'IslemTipi' },
            { data: 'FaturaNo' },
            { data: 'FaturaTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Toplam', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'KdvTutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'Tutar', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'GiderPusulaNo' },
            { data: 'GiderPusulaTarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'GiderPusulaTutar' },
            { data: 'BildirimYapan' },
            { data: 'CmtTakipNo' },
            { data: 'OnayVeren' },
            { data: 'KvktUcIadeOdemeTip' },
            { data: 'Banka' },
            { data: 'Sube' },
            { data: 'HesapNo' },
            { data: 'BolgeOnayli' },
            { data: 'BolgeOdemeNo' },
            { data: 'Marka' },
            { data: 'ContactPhone' },
            { data: 'SonyNote' },
            { data: 'ExcelTeslimTarihi', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ExcelTeslimEvNo' },
            { data: 'FizikiImei' },
            { data: 'Masraf' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    //var DetayKodu = row['ArizaKodu'];
                    //var ArizaKodu = row['ArizaKodu'];
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServicePriceRefund(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        var BolgeOdemeNo = row['BolgeOdemeNo'];
                        if (BolgeOdemeNo == '' || BolgeOdemeNo == null) {
                            columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServicePriceRefund\',\'' + data + '\',\'' + Objversion + '\',\'dtUcretIadesi\')"> <i class="far fa-trash-alt"></i></button>';
                        }
                    }
                    return columnResult;


                },
            }
        ],
        dom: 'l<"toolbar PriceRefund">frtip'
    });
    if (AllowInsert) {
        $("div.PriceRefund").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServicePriceRefund(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }

    //$('#dtUcretIadesi tbody').on('mousedown', 'tr', function (e) {
    //    var data = $('#dtUcretIadesi').DataTable().row(this).data();
    //    if (e.button == 2) {
    //        $("#divUcretIadesi").contextMenu({
    //            menuSelector: "#context-menu-ucret",
    //            menuSelected: function (invokedOn, selectedMenu) {

    //                if (selectedMenu.text() == "Iadeyi İptal Et") {
    //                    InitUcretIadesi(Years, FormNo);
    //                }

    //            }
    //        });
    //    };
    //});

    var RowUIData = null;
    $('#dtUcretIadesi tbody').on('mousedown', 'tr', function (e) {
        var data = $('#dtUcretIadesi').DataTable().row(this).data();
        if (e.button == 2) {
            RowUIData = data;
        }
        else {
            RowUIData = null;
        }
    });
    var dtUcretIadesiMenu = new BootstrapMenu('#dtUcretIadesi tbody', {
        fetchElementData: function () {
            return RowUIData;
        },
        actions: {
            CancelUcretIadesi: {
                name: 'Iadeyi İptal Et',
                /*iconClass: 'fa-trash-o',*/
                onClick: function (row) {
                    InitUcretIadesi(Years, FormNo);
                },
                isEnabled: function (row) {
                    if (row == null) return false;
                    var BolgeOdemeNo = row['BolgeOdemeNo'];
                    if (BolgeOdemeNo == null || BolgeOdemeNo == '') return false;
                },
                /*isShown: function (row) {
                    return !row.isEditable;
                }*/
            }
        }
    });
};

function InitUcretIadesi(Years, FormNo) {
    $.ajax({
        url: '/Function/IadeyiIptalEt',
        type: "POST",
        dataType: "json",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtUcretIadesi.ajax.reload();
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
function InsertImeiDescription(data) {
    $.ajax({
        url: '/General/InsertImeiDescription',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtImeiDescription.ajax.reload();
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
function NewImeiDescription() {
    $.ajax({
        url: "/General/NewImeiNoDescription",
        method: "post",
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
var dtImeiDescription;
function LoadImeiDescription(ImeiNo, ButtonsOn, AllowInsert, AllowUpdate) {
    dtImeiDescription = $('#dtImeiDescription').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetImeiDescription",
            data: { 'ImeiNo': ImeiNo.ImeiNo, 'UserId': ImeiNo.UserId }
        },
        columns: [
            { data: 'ImeiNo' },
            { data: 'Description' },
            { data: 'UserId' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'TeslimdeCiksin' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: 4,
                title: 'Teslimde Çıksın',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<label class="checkbox"><input class="form-control" type="checkbox" ' + (row.TeslimdeCiksin == "TRUE" ? "checked" : "") + ' readonly disabled><span></span></label>';
                },
            },
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    var Objversion = row.Objversion;
                    columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveImeiDescription\',\'' + data + '\',\'' + Objversion + '\',\'dtImeiDescription\')"> <i class="far fa-trash-alt"></i></button>';

                    return columnResult;
                },
            }
        ],
        aaSorting: []
    });
    if (ButtonsOn) {

        new $.fn.dataTable.Buttons(dtImeiDescription, {
            buttons: [
                'excelHtml5',
                'pdfHtml5',
                'print'
            ]
        });

        $('#id_export_excel').on('click', function (e) {
            e.preventDefault();
            dtImeiDescription.button(0).trigger();
        });

        $('#id_export_pdf').on('click', function (e) {
            e.preventDefault();
            dtImeiDescription.button(1).trigger();
        });

        $('#id_export_print').on('click', function (e) {
            e.preventDefault();
            dtImeiDescription.button(2).trigger();
        });
    }
};

var dtStokHariciKullMlz;
function LoadStokHariciKullMlz(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtStokHariciKullMlz = $('#dtStokHariciKullMlz').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetStokHariciKullMlz",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Contract' },
            { data: 'PartNo' },
            { data: 'Qty' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateStokHariciKullMlz(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveStokHariciKullMlz\',\'' + data + '\',\'' + Objversion + '\',\'dtStokHariciKullMlz\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar StokHarici">frtip'
    });
    if (AllowInsert) {
        $("div.StokHarici").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewStokHariciKullMlz(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }

};

var dtLhubRepair;
function LoadLhubRepair(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtLhubRepair = $('#dtLhubRepair').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetLhubRepair",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'YapilanIslem' },
            {
                data: 'Approved', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceLhubRepair(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveLhubRepair\',\'' + data + '\',\'' + Objversion + '\',\'dtLhubRepair\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar LhubRepair">frtip'
    });
    if (AllowInsert) {
        $("div.LhubRepair").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewLhubRepair(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtReasonCode;
function LoadServiceReasonCode(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtReasonCode = $('#dtReasonCode').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceReasonCode",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'ReasonCode' },
            { data: 'Aciklama' },
            { data: 'TurkceAciklama' },
            { data: 'Baslik' },
            {
                data: 'Approved', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            {
                data: 'InternalMi', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceReasonCode(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServiceReasonCode\',\'' + data + '\',\'' + Objversion + '\',\'dtReasonCode\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ReasonCode">frtip'
    });
    if (AllowInsert) {
        $("div.ReasonCode").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceReasonCode(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }

};

var dtSendBackQuality;
function LoadServiceBackQuality(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtSendBackQuality = $('#dtSendBackQuality').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceBackQuality",
            data: { 'Years': Years, 'FormNo': FormNo },
        },
        columns: [
            { data: 'Question' },
            {
                data: 'Approved', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceSendBackQuality(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveSendBackQuality\',\'' + data + '\',\'' + Objversion + '\',\'dtSendBackQuality\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar BackQuality">frtip'
    });
    if (AllowInsert) {
        $("div.BackQuality").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceBackQuality(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtProjectRepair;
function LoadServiceProjectRepair(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtProjectRepair = $('#dtProjectRepair').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceProjectRepair",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Years' },
            { data: 'FormNo' },
            { data: 'ProjectId' },
            { data: 'ProjeAdi' },
            { data: 'DahilOnarım' },
            {
                data: 'Onay', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }

        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceProjectRepair(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveServiceProjectRepair\',\'' + data + '\',\'' + Objversion + '\',\'dtProjectRepair\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ProjectRepair">frtip'
    });
    if (AllowInsert) {
        $("div.ProjectRepair").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewServiceProjectRepair(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtProjectInformation;
function LoadProjectInformation(Years, FormNo, AllowInsert, AllowUpdate, AllowRemove) {
    dtProjectInformation = $('#dtProjectInformation').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceProjectInformation",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'ProjectId' },
            { data: 'ProjeAdi' },
            { data: 'Objid', responsivePriority: -1 }
        ],
        columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    var columnResult = '';
                    if (AllowUpdate) {
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceProjectInformation(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveProjectInformation\',\'' + data + '\',\'' + Objversion + '\',\'dtProjectInformation\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar ProjectInformation">frtip'
    });
    if (AllowInsert) {
        $("div.ProjectInformation").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewProjectInformation(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function LoadServiceKozmetik(Years, FormNo, AllowInsert, AllowUpdate) {
    var dtServiceKozmetik = $('#dtServiceKozmetik').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceKozmetik",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Description' },
            { data: 'KozDurum' }
        ]
    });
};

function LoadServiceFileManager(Years, FormNo, AllowInsert, AllowUpdate) {
    var dtFileManager = $('#dtFileManager').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetServiceFileManager",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'FormNo' },
            { data: 'Tarih', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'Resim' },
            { data: 'Aciklama' }
        ]
    });
};

var dtQualityQuest;
function LoadQualityQuest(Years, FormNo, AllowInsert, AllowUpdate) {
    dtQualityQuest = $('#dtQualityQuest').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/General/GetQualityQuest",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Question' },
            {
                data: 'Approved', render: function (data, type, row) {
                    if (type === 'display') {
                        if (data == true) {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled checked><span></span></label>';
                        } else {
                            return '<label class="checkbox checkbox-md justify-content-center"><input type="checkbox" disabled><span></span></label>';
                        }
                    }
                    return data;
                },
            },
            { data: 'Objid', responsivePriority: -1 }
        ], columnDefs: [
            {
                targets: -1,
                title: 'İşlemler',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    if (AllowUpdate) {
                        return '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceQualityQuestion(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    } else {
                        return null;
                    }
                },
            }
        ],
        dom: 'l<"toolbar QualityQuest">frtip'
    });
    if (AllowInsert) {
        $("div.QualityQuest").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"NewQualityQuest(' + Years + ',' + FormNo + ')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

var dtFiyatUcretParca;
function LoadFiyatUcretParca(Years, FormNo) {
    dtFiyatUcretParca = $('#dtFiyatUcretParca').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        pageLength: 5,
        ajax: {
            type: "POST",
            url: "/General/GetFiyatUcretParca",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'ParcaKodu' },
            { data: 'ParcaTanimi' },
            { data: 'FiyatListesiTanimi' },
            { data: 'Miktar' },
            { data: 'BirimFiyat', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } },
            { data: 'DovizKodu' },
            { data: 'Toplam', render: function (data) { return data != null ? data.toLocaleString("tr-TR") : '' } }
        ],
        dom: 'l<"toolbar QualityQuest">frtip'
    });
};

var selectedFiyatUcrets = [];
var fiyatUcretObjversion = '';
function setFiyatUcretOk(chk, Objid, Objversion) {
    fiyatUcretObjversion = Objversion;
    var isChecked = $(chk).is(':checked');
    if (isChecked) {
        selectedFiyatUcrets.push(Objid);
    }
    else {
        selectedFiyatUcrets = selectedFiyatUcrets.filter(item => item !== Objid);
    }
}
var dtFiyatUcretStatu;
function LoadFiyatUcretStatu(Years, FormNo) {
    dtFiyatUcretStatu = $('#dtFiyatUcretStatu').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        pageLength: 5,
        searching: false,
        lengthChange: false,
        ajax: {
            type: "POST",
            url: "/General/GetFiyatUcretStatu",
            data: { 'Years': Years, 'FormNo': FormNo }
        },
        columns: [
            { data: 'Statu' },
            { data: 'OK' }
        ],
        columnDefs: [
            {
                targets: 1,
                title: 'OK',
                orderable: false,
                className: "dt-center",
                render: function (data, type, row) {
                    return '<label class="checkbox"><input type="checkbox" class="form-control" onchange="setFiyatUcretOk(this, \'' + row['Objid'] + '\', \'' + row['Objversion'] + '\')" ' + (data ? 'checked' : '') + ' /><span></span></label>'
                },
            }
        ],
        dom: 'l<"toolbar QualityQuest">frtip'
    });
};

var dtParcaListesi;
function LoadParcaListesi(filter) {
    dtParcaListesi = $('#dtParcaListesi').DataTable({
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
            url: "/General/GetParcaListesi",
            data: filter
        },
        columns: [
            { data: 'CommodityCode' },
            { data: 'UrunRrfId' },
            { data: 'RrfTanimi' },
            { data: 'PartNo' },
            { data: 'PartCatalogDescription' },
            { data: 'OrgPartNo' },
            { data: 'OrgPartDesc' },
            { data: 'SubPartNo' },
            { data: 'SubPartDescription' },
            { data: 'ServisIslemId' },
            { data: 'ServisIslemTanimi' },
            { data: 'ServisKoduId' },
            { data: 'ServisKoduTanimi' },
            { data: 'CctRef' },
            { data: 'SeviyeId' },
            { data: 'ServisSeviyeTanimi' },
            { data: 'ListeId' },
            { data: 'ParcaListesiTanimi' },
            { data: 'ModulKodu' },
            { data: 'ValidUntil', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY HH:mm:ss') : ''; } },
            { data: 'Birebir', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'Active', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'UrunGrubu' }
        ]
    });

    $('#qr_export_excel').on('click', function (e) {
        e.preventDefault();
        dtParcaListesi.button(0).trigger();
    });

    $('#qr_export_pdf').on('click', function (e) {
        e.preventDefault();
        dtParcaListesi.button(1).trigger();
    });

    $('#qr_export_print').on('click', function (e) {
        e.preventDefault();
        dtParcaListesi.button(2).trigger();
    });
};
//#endregion

//#region New's
//function NewRepairComplaintFault(Years, FormNo) {
//    $.ajax({
//        url: "/General/NewRepairComplaintFault",
//        method: "post",
//        data: {
//            'Years': Years,
//            'FormNo': FormNo
//        },
//        success: function (result) {
//            $("#LoadModal").html("");
//            $("#LoadModal").append(result);
//            $("#LoadModal").modal("show");
//        },
//        error: function (err) {
//            ScreenMessage("error", "Hata Oluştu", err.Message);
//        }
//    });
//};

function NewServiceTransHist(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceTransHist",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceComplaint(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceComplaint",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceComplaintOlds(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceComplaintOlds",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceDeliveryDescription(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceDeliveryDescription",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceSpecialNote(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceSpecialNote",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewReceivedItem(Years, FormNo) {
    $.ajax({
        url: "/General/NewReceivedItem",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewComplaintFault(Years, FormNo, Contract, CommodityCode) {
    $.ajax({
        url: "/General/NewComplaintFault",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo,
            'Contract': Contract,
            'CommodityCode': CommodityCode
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
};

function NewServiceRepair(Years, FormNo, CommodityCode) {
    $.ajax({
        url: "/General/NewServiceRepair",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo,
            'CommodityCode': CommodityCode
        },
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

function NewServiceAccidentAssurance(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceAccidentAssurance",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceRepairSerialSwapInfo(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceRepairSerialSwapInfo",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceTransactionHistoryHigh(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceTransactionHistoryHigh",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServicePayment(Years, FormNo) {
    $.ajax({
        url: "/General/NewServicePayment",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServicePriceRefund(Years, FormNo) {
    $.ajax({
        url: "/General/NewServicePriceRefund",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewLhubRepair(Years, FormNo) {
    $.ajax({
        url: "/General/NewLhubRepair",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceBackQuality(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceBackQuality",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewQualityQuest(Years, FormNo) {
    $.ajax({
        url: "/General/NewQualityQuest",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewStokHariciKullMlz(Years, FormNo) {
    $.ajax({
        url: "/General/NewStokHariciKullMlz",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewProjectInformation(Years, FormNo) {
    $.ajax({
        url: "/General/NewProjectInformation",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewProjectRepair(Years, FormNo) {
    $.ajax({
        url: "/General/NewProjectRepair",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function NewServiceReasonCode(Years, FormNo) {
    $.ajax({
        url: "/General/NewServiceReasonCode",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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
function NewServiceProjectRepair(Years, FormNo) {
    $.ajax({
        url: "/General/NewProjectRepair",
        method: "post",
        data: {
            'Years': Years,
            'FormNo': FormNo
        },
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

function InsertServiceRepair(data) {
    if (data.CommodityCode == "ZEBRA" || data.CommodityCode == "ALCTL") {
        $.get('/General/GetServicePopup?Marka=' + data.CommodityCode + '&ArizaKodu=' + data.Id + '&Years=' + data.Years + '&FormNo=' + data.FormNo, function (result) {
            if (result != "") {
                console.dir(result);
                var messageText;
                for (var i = 0; i < result.length; i++) {
                    if (result[i].RootLink.length > 0) {
                        messageText = result[i].Note + '\n' + result[i].RootLink;
                    }
                    else {
                        messageText = result[i].Note;
                    }
                    Swal.fire({
                        text: messageText,
                        title: "Bilgi",
                        icon: "info",
                        showCancelButton: false,
                        confirmButtonText: "Evet",
                        cancelButtonText: "Hayır",
                        reverseButtons: true
                    });
                }
            }
        });
    }
    $.ajax({
        url: '/General/InsertServiceRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtServisTamir.ajax.reload();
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
//#endregion

//#region Update's

function UpdateServiceRepair(Objid) {
    $.ajax({
        url: "/General/UpdateServiceRepair",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function CopyServiceRepair(Objid) {
    $.ajax({
        url: "/General/CopyServiceRepair",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceLhubRepair(Objid) {
    $.ajax({
        url: "/General/UpdateServiceLhubRepair",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateOldComplaint(Objid) {
    $.ajax({
        url: "/General/UpdateOldComplaint",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceFileManager(Objid) {
    $.ajax({
        url: "/General/UpdateServiceFileManager",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceSendBackQuality(Objid) {
    $.ajax({
        url: "/General/UpdateServiceSendBackQuality",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateImeiDescription(Objid) {
    $.ajax({
        url: "/General/UpdateImeiDescription",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceQualityQuestion(Objid) {
    $.ajax({
        url: "/General/UpdateServiceQualityQuestion",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceAccidentAssurance(Objid) {
    $.ajax({
        url: "/General/UpdateServiceAccidentAssurance",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServicePayment(Objid) {
    $.ajax({
        url: "/General/UpdateServicePayment",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateRepairServiceSpecialNote(Objid) {
    $.ajax({
        url: "/General/UpdateRepairServiceSpecialNote",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceProjectInformation(Objid) {
    $.ajax({
        url: "/General/UpdateServiceProjectInformation",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceProjectRepair(Objid) {
    $.ajax({
        url: "/General/UpdateServiceProjectRepair",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceReasonCode(Objid) {
    $.ajax({
        url: "/General/UpdateServiceReasonCode",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceKozmetik(Objid) {
    $.ajax({
        url: "/General/UpdateServiceKozmetik",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceComplaint(Objid) {
    $.ajax({
        url: "/General/UpdateServiceComplaint",
        method: "post",
        data: {
            Objid: Objid
        },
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

function UpdateComplaintFault(Objid, Years, FormNo) {
    $.ajax({
        url: "/General/UpdateComplaintFault",
        method: "post",
        data: {
            'Objid': Objid,
            'Years': Years,
            'FormNo': FormNo
        },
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

function UpdateServiceStates(Objid) {
    $.ajax({
        url: "/General/UpdateServiceStates",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceTransHistory(Objid) {
    $.ajax({
        url: "/General/UpdateServiceTransHistory",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateStokHariciKullMlz(Objid) {
    $.ajax({
        url: "/General/UpdateStokHariciKullMlz",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceRepairSerialSwapInfo(Objid) {
    $.ajax({
        url: "/General/UpdateServiceRepairSerialSwapInfo",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateRepairReceivedItem(Objid) {
    $.ajax({
        url: "/General/UpdateRepairReceivedItem",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceDeliveryDescription(Objid) {
    $.ajax({
        url: "/General/UpdateServiceDeliveryDescription",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateRepairServiceSpecialNote2(Objid) {
    $.ajax({
        url: "/General/UpdateRepairServiceSpecialNote2",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServicePriceRefund(Objid) {
    $.ajax({
        url: "/General/UpdateServicePriceRefund",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceTransactionHistoryHigh(Objid) {
    $.ajax({
        url: "/General/UpdateServiceTransactionHistoryHigh",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateReceivedItem(Objid) {
    $.ajax({
        url: "/General/UpdateReceivedItem",
        method: "post",
        data: {
            'Objid': Objid
        },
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

function UpdateServiceSpecialNote(Objid) {
    $.ajax({
        url: "/General/UpdateServiceSpecialNote",
        method: "post",
        data: {
            'Objid': Objid
        },
        success: function (result) {
            $("#LoadModal").html("");
            $("#LoadModal").append(result);
            $("#LoadModal").modal("show");
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}
//#endregion

//#region Insert's

function InsertServicePriceRefund(data) {
    $.ajax({
        url: '/General/InsertServicePriceRefund',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                LoadServicePriceRefund(data.Years, data.FormNo, true, true);
                ClearModal('LoadModal');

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

function InsertServiceLhubRepair(json) {
    var data = {
        json: JSON.stringify(json),
    };

    $.ajax({
        url: '/General/InsertServiceLhubRepair',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                dtLhubRepair.ajax.reload();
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

function InsertServiceComplaint(json) {
    var data = {
        json: JSON.stringify(json),
    };

    $.ajax({
        url: '/General/InsertServiceComplaint',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtServiceSikayet.ajax.reload();
                WebLabaAktar();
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

function InsertServiceComplaintOlds(data) {
    $.ajax({
        url: '/General/InsertServiceComplaintOlds',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                LoadServiceComplaintOlds(data.ImeiNo, data.FormNo, true);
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

function InsertServiceFileManager(data) {
    $.ajax({
        url: '/General/InsertServiceFileManager',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                LoadServiceFileManager(data.Years, data.FormNo, true);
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

function InsertServiceSendBackQuality(json) {
    var data = {
        json: JSON.stringify(json),
    };

    $.ajax({
        url: '/General/InsertServiceSendBackQuality',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtSendBackQuality.ajax.reload();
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

function InsertServiceQualityQuestion(data) {
    $.ajax({
        url: '/General/InsertServiceQualityQuestion',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadServiceBackQuality(data.Years, data.FormNo, true);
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

function InsertServiceAccidentAssurance(json) {
    var data = {
        json: JSON.stringify(json),
    };

    $.ajax({
        url: '/General/InsertServiceAccidentAssurance',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                dtAccidentAssurance.ajax.reload();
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

function InsertServiceDeliveryDescription(data) {
    $.ajax({
        url: '/General/InsertServiceDeliveryDescription',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                dtTeslimatAciklamalari.ajax.reload();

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

function InsertServicePayment(data) {
    $.ajax({
        url: '/General/InsertServicePayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtOdemeBilgileri.ajax.reload();
                //return true;
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
                //return false;
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
}

function InsertRepairReceivedItem(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/General/InsertRepairReceivedItem',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                //LoadReceivedItem(data.Years, data.FormNo, true, false, false);
                dtAlinanParca.ajax.reload();
                WebLabaAktar();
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

function InsertStokHariciKullMlz(data) {
    $.ajax({
        url: '/General/InsertStokHariciKullMlz',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                LoadStokHariciKullMlz(data.Years, data.FormNo, true, true, false);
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

function InsertComplaintFault(json) {
    var data = {
        json: JSON.stringify(json)
    }
    $.ajax({
        url: '/General/InsertComplaintFault',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                //LoadComplaintFault(data.Years, data.FormNo, data.Contract, data.CommodityCode, true, true);
                dtSikayetAriza.ajax.reload();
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

function InsertProjectInformation(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/General/InsertProjectInformation',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                LoadProjectInformation(data.Years, data.FormNo, true, true);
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

function InsertProjectRepair(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/General/InsertProjectRepair',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtProjectRepair.ajax.reload();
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

function InsertServiceReasonCode(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/General/InsertServiceReasonCode',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtReasonCode.ajax.reload();
                $("#LoadModal").modal("hide");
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

//#endregion

//#region Modify's

function ModifyServicePriceRefund(data) {
    $.ajax({
        url: '/General/ModifyServicePriceRefund',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                if (dtUcretIadesi) {
                    dtUcretIadesi.ajax.reload();
                }
                //LoadServicePriceRefund(result.Years, result.FormNo, true, true); 
                if (dtServicePriceRefund) {
                    dtServicePriceRefund.ajax.reload();
                } else {
                    dtUcretIadesi.ajax.reload();
                }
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

function ModifyServiceComplaint(json) {
    var data = {
        json: JSON.stringify(json),
    };

    $.ajax({
        url: '/General/ModifyServiceComplaint',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtServiceSikayet.ajax.reload();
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

function ModifyStokHariciKullMlz(data) {
    $.ajax({
        url: '/General/ModifyStokHariciKullMlz',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                //var filter = { FormNo: data.FormNo };
                //LoadStokHariciKullMlz(data.Years, data.FormNo, true);
                $("#LoadModal").modal("hide");
                dtStokHariciKullMlz.ajax.reload();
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

function ModifyServiceStates(data) {
    $.ajax({
        url: '/General/ModifyServiceStates',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                ClearModal("LoadModal");
                FormNoSelected();
                //dtServiceStates.ajax.reload();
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

function ModifyServiceLhubRepair(data) {
    data.Finished = data.Approved[0];
    $.ajax({
        url: '/General/ModifyServiceLhubRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtLhubRepair.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function ModifyServiceProjectRepair(data) {
    if (data.Onay.constructor.name == "Array") {
        data.Onay = data.Onay[0];
    }
    $.ajax({
        url: '/General/ModifyServiceProjectRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtProjectRepair.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

function ModifyServiceSendBackQuality(data) {
    $.ajax({
        url: '/General/ModifyServiceSendBackQuality',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtSendBackQuality.ajax.reload();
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

function ModifyServiceAccidentAssurance(data) {
    $.ajax({
        url: '/General/ModifyServiceAccidentAssurance',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtAccidentAssurance.ajax.reload();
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

function ModifyServiceQualityQuestion(data) {
    $.ajax({
        url: '/General/ModifyServiceQualityQuestion',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtQualityQuest.ajax.reload();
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

function ModifyRepairReceivedItem(json) {
    var data = {
        json: JSON.stringify(json)
    }

    $.ajax({
        url: '/General/ModifyRepairReceivedItem',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtAlinanParca.ajax.reload();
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
function ModifyServicePayment(data) {
    $.ajax({
        url: '/General/ModifyServicePayment',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtOdemeBilgileri.ajax.reload();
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

function ModifyComplaintFault(json) {
    var data = {
        json: JSON.stringify(json)
    }
    $.ajax({
        url: '/General/ModifyComplaintFault',
        type: "POST",
        dataType: "json",
        //contentType: "application/json; charset=utf-8",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtSikayetAriza.ajax.reload();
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

function ModifyServiceRepair(data) {
    $.ajax({
        url: '/General/ModifyServiceRepair',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtServisTamir.ajax.reload();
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

function ModifyServiceSpecialNote(data) {
    $.ajax({
        url: '/General/ModifyServiceSpecialNote',
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data),
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                $("#LoadModal").modal("hide");
                dtServiceSpecialNote.ajax.reload();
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

async function getCities(cityInputId, country, city) {
    $.get('/General/GetCities?country=' + country, async function (result) {
        if (result) {
            $('#' +cityInputId + " option").remove();
            $('#' +cityInputId).append($('<option/>', {
                value: "",
                text: "Seçiniz"
            }));
            result.forEach(r => {
                $('#' +cityInputId).append('<option value="' + r.Value + '" ' + (city === r.Value ? 'selected="selected"' : "") + '>' + r.Text + '</option>');
            });
        }
    });
}

function CityAndCountry(cityInputId, countryInputId, county, country) {
    $('#' + cityInputId).select2();
    $('#' + countryInputId).select2();
    $('#' + cityInputId).change(function () {
        var city = $(this).val();
        getCounties(city, county, countryInputId, country);
    });

    $('#' + cityInputId).trigger('change');

    //$('#' + countryInputId).val(country).trigger('change');
}

function getCounties(city, county, input, country) {
    $.get('/General/GetCounties?city=' + city + '&country=' + country, function (result) {
        if (result) {
            $('#' + input + " option").remove();
            $('#' + input).append($('<option/>', {
                value: "",
                text: "Seçiniz"
            }));
            result.forEach(r => {
                $('#' + input).append('<option value="' + r.Value + '" ' + (county === r.Value ? 'selected="selected"' : "") + '>' + r.Text + '</option>');
            });
        }
    });
};
//#endregion

function RemoveDataFromTable(url, objid, objversion, id) {
    Swal.fire({
        title: "Emin misiniz?",
        text: "Dikkat! Bu kaydı silmek istediğinize emin misiniz?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet, sil!",
        cancelButtonText: "Hayır, silme!",
        reverseButtons: true
    }).then(function (result) {
        if (result.value) {
            $.ajax({
                url: url,
                type: "POST",
                dataType: "json",
                data: {
                    'Objid': objid,
                    'Objversion': objversion
                },
                success: function (result) {
                    if (result.Success) {
                        ScreenMessage("success", "İşlem Başarılı", result.Message);
                        var getTable = $('#' + id).DataTable();
                        getTable.ajax.reload();
                    }
                    else {
                        ScreenMessage("error", "İşlem Başarısız", result.Message);
                    }
                },
                error: function (err) {
                    ScreenMessage("error", "Hata Oluştu", err.Message);
                }
            });
        } else if (result.dismiss === "cancel") {
            Swal.fire(
                "İptal Edildi",
                "Silme işlemi iptal edilmiştir",
                "error"
            )
        }
    });
};

var dtCustomerInfo;
function SearchCustomer(filter, inputId) {
    $('#dtCustomerInfo').dataTable().fnDestroy();
    dtCustomerInfo = $('#dtCustomerInfo').DataTable({
        responsive: true,
        autoWidth: false,
        ajax: {
            url: "/General/SearchCustomerInfo",
            data: filter
        },
        columns: [
            { data: 'CUSTOMER_ID' },
            { data: 'NAME' },
            { data: 'ASSOCIATION_NO' },
            { data: 'CORPORATE_FORM' },
            { data: 'CHECK_LIMIT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'LIMIT_CONTROL_TYPE' },
            { data: 'PASSIVE_ACCOUNT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TIM', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ZINCIR_MAGZA', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'UCRET_GORUNMESIN', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'IDENTIFIER_REFERENCE' },
            { data: 'IDENTIFIER_REF_VALIDATION' }
        ]
    });
    $('#dtCustomerInfo tbody').on('dblclick', 'tr', function () {
        var data = $('#dtCustomerInfo').DataTable().row(this).data();
        $("#" + inputId).val(data['CUSTOMER_ID']);
        $("#" + inputId).trigger("set");
        ClearModal('LoadModal');
    });
};

var dtEndUser;
function SearchEndUser(filter, InputId) {
    $('#dtEndUser').dataTable().fnDestroy();
    dtEndUser = $('#dtEndUser').DataTable({
        responsive: true,
        autoWidth: false,
        ajax: {
            url: "/General/SearchEndUserInfo",
            data: filter
        },
        columns: [
            { data: 'EndUserCode' },
            { data: 'EndUser' },
            { data: 'EndUserCity' },
            { data: 'EndUserCounty' },
            { data: 'EndUserAddr1' },
            { data: 'EndUserAddr2' },
            { data: 'EndUserPhone' },
            { data: 'EndUserPhone2' },
            { data: 'ContactPhone' }
        ]
    });
    $('#dtEndUser tbody').on('dblclick', 'tr', function () {
        var data = $('#dtEndUser').DataTable().row(this).data();
        $("#" + InputId).val(data['EndUserCode']);
        $("#" + InputId).trigger("set");
        ClearModal('LoadModal');
    });
};

var dtAltBayi;
function SearchAltBayiUpd(filter, inputId) {
    $('#dtAltBayi').dataTable().fnDestroy();
    dtAltBayi = $('#dtAltBayi').DataTable({
        responsive: true,
        autoWidth: false,
        ajax: {
            url: "/General/SearchCustomerInfo",
            data: filter
        },
        columns: [
            { data: 'CUSTOMER_ID' },
            { data: 'NAME' },
            { data: 'ASSOCIATION_NO' },
            { data: 'CORPORATE_FORM' },
            { data: 'CHECK_LIMIT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'LIMIT_CONTROL_TYPE' },
            { data: 'PASSIVE_ACCOUNT', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'TIM', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'ZINCIR_MAGZA', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'UCRET_GORUNMESIN', render: function (data) { return data == true ? 'Evet' : 'Hayır' } },
            { data: 'IDENTIFIER_REFERENCE' },
            { data: 'IDENTIFIER_REF_VALIDATION' }
        ]
    });
    $('#dtAltBayi tbody').on('dblclick', 'tr', function () {
        var data = $('#dtAltBayi').DataTable().row(this).data();
        $("#" + inputId).val(data['CUSTOMER_ID']);
        $("#" + inputId).trigger("set");
        ClearModal('LoadModal');
    });
};

function ModifyServiceReasonCode(json) {
    var data = {
        json: JSON.stringify(json),
    };
    $.ajax({
        url: '/General/ModifyServiceReasonCode',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtReasonCode.ajax.reload();
                $("#LoadModal").modal("hide");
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

function PayTransfer(FormNo) {
    $.ajax({
        url: "/General/PayTransfer",
        method: "post",
        data: {
            'FormNo': FormNo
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
};

function CreatePayTransfer(data) {
    $.ajax({
        url: '/General/FormPayTransfer',
        type: "POST",
        dataType: "json",
        data: data,
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtServisTamir.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};


//#region others
function ReservePart(Objid) {
    $.ajax({
        url: "/General/CheckReservePart",
        method: "post",
        data: {
            'Objid': Objid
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
};
var dtInventoryNopal;
function LoadInventoryNopal(filter) {
    $('#dtInventoryNopal').dataTable().fnDestroy();
    dtInventoryNopal = $('#dtInventoryNopal').DataTable({
        responsive: true,
        autoWidth: false,
        ajax: {
            url: "/General/GetInventoryNopal",
            data: filter
        },
        columns: [
            { data: null, render: function () { return 1; } },
            { data: 'QtyAvailable' },
            { data: 'QtyAssigned' },
            { data: 'LocationNo' },
            { data: 'LocWarehouse' },
            { data: 'LocBay' },
            { data: 'LocRow' },
            { data: 'LocTier' },
            { data: 'LocBin' },
            { data: 'PartNo' },
            { data: 'LotBatchNo' },
            { data: 'SerialNo' },
            { data: 'WaivDevRejNo' },
            { data: 'ProgramId' },
            { data: 'ProgramDescription' },
            { data: 'ProjectId' },
            { data: 'ProjectName' },
            { data: 'SubProjectId' },
            { data: 'SubProjectDescription' },
            { data: 'ActivityNo' },
            { data: 'ActivityDescription' },
            { data: 'ActivitySeq' },
            { data: 'AvailabilityControlId' },
            { data: 'AvailabilityDescription' },
            { data: 'ExpirationDate', render: function (data) { return data != null ? moment(data).format('DD/MM/YYYY') : '' } },
            { data: 'ConfigurationId' }
        ]
    });
};

function RequestPartCreate(objid) {
    $.ajax({
        url: '/General/CreateMaterialReq',
        type: "POST",
        dataType: "json",
        data: { 'Objid': objid },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtServisTamir.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function RequestPartCancel(objid) {
    $.ajax({
        url: '/General/CancelMaterialReq',
        type: "POST",
        dataType: "json",
        data: { 'Objid': objid },
        success: function (result) {
            if (result.Success) {
                ScreenMessage("success", "İşlem Başarılı", result.Message);
                dtServisTamir.ajax.reload();
            }
            else {
                ScreenMessage("error", "İşlem Başarısız", result.Message);
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};
function printFbBarcode(years, formNo, orderNo) {
    if (formNo != "" && years != "" && orderNo != "") {
        $.ajax({
            url: "/Home/CreateFbBarcode",
            method: "post",
            data: {
                'Years': years,
                'FormNo': formNo,
                'OrderNo': orderNo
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
}
//#endregion