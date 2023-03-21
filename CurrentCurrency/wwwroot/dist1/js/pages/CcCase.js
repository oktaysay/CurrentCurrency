"use strict";
$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const caseId = urlParams.get('CaseId');
    if (caseId != null) {
        var filter = {
            CaseLocalId: caseId
        };
        LoadCcCase(filter);
    }
});

function LoadCcCase(filter) {
    console.log(filter);
    document.getElementById("selectedSeperator").classList.add('invisible');
    document.getElementById("selectedFormNo").innerText = "";
    var oldRec = $('#cDurumId').val().trim();
    if (!filter) {
        filter = {
            CaseLocalId: null
        }
    }
    ClearAll("divCcCase");
    $.ajax({
        url: "/CcCase/FilterCcCase",
        method: "post",
        data: filter,
        success: function (result) {
            LoadSelect(result, 'cDurumId', 'Seçiniz');
            if (Object.keys(result).length > 0) {
                $('#cDurumId').val($('#cDurumId option:eq(1)').val()).trigger('change.select2');
            }
        },
        error: function (err) {
            ScreenMessage("error", "Hata Oluştu", err.Message);
        }
    });
};

var filter;

function FormNoSelected() {
    var Objid = $("#cDurumId").val().trim();
    if (Objid != "" && Objid != 0) {
        $.ajax({
            url: '/CcCase/LoadDurumId',
            type: "POST",
            dataType: "json",
            data: { 'ObjId': Objid },
            success: function (ccCase) {
                $('#cTitle').val(ccCase.Title);
                $('#cCategoryId').val(ccCase.CaseCategoryId);
                $('#cSubCategory').val(ccCase.SubCategory);
                $('#cTanimi').val(ccCase.Tanimi);
                $('#cCustomerId').val(ccCase.CustomerId);
                $('#cCustomerName').val(ccCase.CustomerDesc);
                $('#cOurPriority').val(ccCase.OurPriority);
                $('#cOurSeverity').val(ccCase.OurSeverity);
                $('#cState').val(ccCase.State);
                $('#cImeiNo').val(ccCase.ImeiNo);
                $('#cMarka').val(ccCase.Marka);
                $('#cModel').val(ccCase.Model);
                $('#cArayanIlgili').val(ccCase.ArayanIlgili);
                $('#cCustomerTel').val(ccCase.CustomerTel);
                $('#cEposta').val(ccCase.Eposta);
                $('#cCaseViaCode').val(ccCase.CaseViaCode);
                $('#cDescription').val(ccCase.Description);
                $('#cFocusId').val(ccCase.FocusId);
                $('#cFocusDate').val(new Date(parseInt(ccCase.ContactDate.substr(6))).toLocaleDateString("tr-tr"));
                $('#cChannel').val(ccCase.Channel);
                $('#cCustomerSupportOrg').val(ccCase.CustomerSupportOrg);
                $('#cOrganizationId').val(ccCase.OrganizationId);
                $('#cOrganizationName').val(ccCase.OrganizationName);
                $('#cConcatQueue').val(ccCase.ConcatQueue);
                $('#cWorkFolder').val(ccCase.WorkFolder);
                $('#cSolutionId').val(ccCase.SolutionId);
                $('#Dokuman').checked = ccCase.Dokuman;

                document.getElementById("selectedFormNo").innerText = 'Durum ID : ' + ccCase.CaseLocalId;

                LoadIsNesneleri(ccCase.CaseId, false, false, false);
                LoadIlgililer(ccCase.CaseId, true, true, true);

                filter = {
                    ObjId: Objid,
                    ObjVersion: ccCase.Objversion
                };

                //$(".ctx-item").addClass("disabled");
                //var activeMenus = ccCase.ObjEvents.split('^');
                //activeMenus.forEach(element => {
                //    $("#ctxMenu_" + element.trim()).removeClass("disabled");
                //});

            },
            error: function (err) {
                ScreenMessage("error", "Hata Oluştu", err.Message);
            }
        });
    }
}

var dtIsNesneleri;
function LoadIsNesneleri(DurumId, AllowInsert, AllowUpdate, AllowRemove) {
    dtIsNesneleri = $('#dtIsNesneleri').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/CcCase/LoadIsNesneleri",
            data: { 'DurumId': DurumId }
        },
        columns: [
            { data: 'FormNo' },
            { data: 'ImeiNo' },
            { data: 'Marka' },
            { data: 'Model' },
            { data: 'Aciklama' },
            { data: 'Bolge' },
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
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceComplaint(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveIlgiliBilgisi\',\'' + data + '\',\'' + Objversion + '\',\'dtIsNesneleri\')"> <i class="far fa-trash-alt"></i></button>';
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

var dtIlgililer;
function LoadIlgililer(DurumId, AllowInsert, AllowUpdate, AllowRemove) {
    dtIlgililer = $('#dtIlgililer').DataTable({
        responsive: true,
        autoWidth: false,
        destroy: true,
        ajax: {
            type: "POST",
            url: "/CcCase/LoadIlgililer",
            data: { 'DurumId': DurumId }
        },
        columns: [
            { data: 'CaseContactId' },
            { data: 'FullName' },
            { data: 'WorkPhone' },
            { data: 'WorkEmail' },
            { data: 'PrefCommunciation' },
            { data: 'Comments' },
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
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Güncelle" onclick="UpdateServiceComplaint(\'' + data + '\')"> <i class="far fa-edit"></i></button>';
                    }
                    if (AllowRemove) {
                        var Objversion = row.Objversion;
                        columnResult += '<button type="button" class="btn btn-sm btn-clean btn-icon mr-2" title="Sil" onclick="RemoveDataFromTable(\'/General/RemoveIlgiliBilgisi\',\'' + data + '\',\'' + Objversion + '\',\'dtIlgililer\')"> <i class="far fa-trash-alt"></i></button>';
                    }
                    return columnResult;
                },
            }
        ],
        dom: 'l<"toolbar Ilgililer">frtip'
    });
    if (AllowInsert) {
        $("div.Ilgililer").html('<button type=\"button\" class=\"btn btn-sm btn-light-primary\" onclick=\"PrepareInsertIlgiliBilgisi(\'' + DurumId + '\')\"> <i class=\"fas fa-plus\"></i> Yeni Kayıt</button>');
    }
};

function UpdateServiceComplaint(Objid) {
    $.ajax({
        url: "/CcCase/GetIlgiliBilgisi",
        method: "post",
        data: {
            ObjId: Objid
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

function PrepareInsertIlgiliBilgisi(durumId) {
    $.ajax({
        url: "/CcCase/PrepareInsertIlgiliBilgisi",
        method: "post",
        data: {
            caseId: durumId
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

function InitDagit() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitDagit',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitKabulCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitKabulCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}
function InitReddetCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitReddetCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitYenidenAcCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitYenidenAcCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function InitTamamlaCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitTamamlaCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}
function InitKapatCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitKapatCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}
function InitIptalEtCallCenter() {
    if (filter.ObjId != "") {
        $.ajax({
            url: '/CcCase/InitIptalEtCallCenter',
            method: "post",
            data: filter,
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
    else {
        ScreenMessage("error", "Hata Oluştu", "Form Numarası Seçilmedi");
    }
}

function CopyCcCase() {
    if (filter.ObjId != null && filter.ObjId != '') {
        window.location.href = '/CcCase/CopyCcCase?Objid=' + encodeURIComponent(filter.ObjId);
    }
    else {
        ScreenMessage("error", "Hata Oluştu", "Çağrı Kaydı Seçmelisiniz.");
    }
};

function CopyAndCloseCcCase() {
    if (filter.ObjId != null && filter.ObjId != '') {
        $.ajax({
            url: '/CcCase/CopyAndCloseCcCase',
            type: "POST",
            dataType: "json",
            data: { 'Objid' : encodeURIComponent(filter.ObjId) },
            success: function (result) {
                if (result.Success) {
                    ScreenMessage("success", "İşlem Başarılı", result.Message);
                    window.location.href = "/CcCase?CaseId=" + result.ReturnId;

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
    else {
        ScreenMessage("error", "Hata Oluştu", "Çağrı Kaydı Seçmelisiniz.");
    }
};