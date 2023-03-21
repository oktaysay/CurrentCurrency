/*const alertify = require("../../design/00_sistem/16_alertify");*/

contracts = function () {

    return {

        contractsLoad: function () {
            var activeTable = "#tblContracts";
            $(activeTable).bootstrapTable(
                {
                    cache: false,
                    striped: true,
                    pagination: true,
                    sortable: true,
                    pageSize: 10,
                    pageList: [10, 25, 50, 100, 200],
                    search: true,
                    showColumns: false,
                    showToggle: false,
                    fixedColumns: true,
                    columns: [
                        [
                            
                            { field: 'Status', title: 'Durum', sortable: true, align: 'center', formatter: 'contracts.statusFormatter'},
                            { field: 'DocumentTitle', title: 'Sözleşme Adı', sortable: true, align: 'center'},
                            { field: 'StartedDate', title: 'Başlangıç Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter'},
                            { field: 'FinishedDate', title: 'Bitiş Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter'},
                            { field: 'ContractSignDate', title: 'Sözleşme İmza Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'Company', title: 'Firma Adı', sortable: true, align: 'center'},
                            { field: 'Department', title: 'Departman', sortable: true, align: 'center', formatter: 'contracts.departmentFormatter'},
                            { field: 'Category', title: 'Kategori', sortable: true, align: 'center', formatter: 'contracts.categoryFormatter'},
                            { field: 'ContractStatusStr', title: 'Sözleşme Durumu', sortable: true, align: 'center', formatter: 'contracts.contractStatusFormatter' },
                            { field: null,align: 'center', formatter: 'contracts.historyButtonFormatter' },
                            { field: null,align: 'center', formatter: 'contracts.editButtonFormatter' },
                            { field: null,align: 'center', formatter: 'contracts.downloadButtonFormatter' },
                            { field: null,align: 'center', formatter: 'contracts.removeButtonFormatter' }
                            
                        ]
                    ]
                });
            $(activeTable).on("load-success.bs.table", function () {
                var count = $(activeTable).bootstrapTable("getData").length;
            });

            $.ajax({
                url: "/Profile/Contracts/GetAllContractData",
                type: "POST",
                data: null,
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (myData, textStatus, jqXHR) {

                    $(activeTable).bootstrapTable('load', myData);
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            });

        },
        historyLoad: function (docNo) {
            var activeTable = "#tblContractsHistory";
            $(activeTable).bootstrapTable(
                {
                    cache: false,
                    striped: true,
                    pagination: true,
                    sortable: true,
                    pageSize: 10,
                    pageList: [10, 25, 50, 100, 200],
                    search: true,
                    showColumns: false,
                    showToggle: false,
                    fixedColumns: true,
                    columns: [
                        [
                            { field: 'EntryId', title: 'ID', sortable: true, align: 'center' },
                            { field: 'DocumentNumber', title: 'Doküman No', sortable: true, align: 'center' },
                            { field: 'DocumentTitle', title: 'Sözleşme Adı', sortable: true, align: 'center' },
                            { field: 'DocumentTitleNew', title: 'Sözleşme Adı (Güncel)', sortable: true, align: 'center' },
                            { field: 'FileName', title: 'Dosya Adı', sortable: true, align: 'center' },
                            { field: 'FileNameNew', title: 'Dosya Adı (Güncel)', sortable: true, align: 'center' },
                            { field: 'Status', title: 'Durum', sortable: true, align: 'center', formatter: 'contracts.statusFormatter' },
                            { field: 'StatusNew', title: 'Durum (Güncel)', sortable: true, align: 'center', formatter: 'contracts.statusFormatter' },
                            { field: 'ContractStatusStr', title: 'Sözleşme Durumu', sortable: true, align: 'center', formatter: 'contracts.contractStatusFormatter' },
                            { field: 'ContractStatusStrNew', title: 'Sözleşme Durumu (Güncel)', sortable: true, align: 'center', formatter: 'contracts.contractStatusFormatter' },
                            { field: 'ContractSignDate', title: 'Sözleşme İmza Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'ContractSignDateNew', title: 'Sözleşme İmza Tarihi (Güncel)', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'ContractContent', title: 'İçerik', sortable: true, align: 'center' },
                            { field: 'ContractContentNew', title: 'İçerik (Güncel)', sortable: true, align: 'center' },
                            { field: 'Persons', title: 'Kişiler', sortable: true, align: 'center' },
                            { field: 'PersonsNew', title: 'Kişiler (Güncel)', sortable: true, align: 'center' },                            
                            { field: 'DepartmentStr', title: 'Departman', sortable: true, align: 'center'},
                            { field: 'DepartmentStrNew', title: 'Departman (Güncel)', sortable: true, align: 'center'},
                            { field: 'Company', title: 'Firma', sortable: true, align: 'center'},
                            { field: 'CompanyNew', title: 'Firma (Güncel)', sortable: true, align: 'center'},
                            { field: 'Category', title: 'Kategori', sortable: true, align: 'center', formatter: 'contracts.categoryFormatter' },
                            { field: 'CategoryNew', title: 'Kategori (Güncel)', sortable: true, align: 'center', formatter: 'contracts.categoryFormatter' },
                            { field: 'StartedDate', title: 'Başlangıç Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'StartedDateNew', title: 'Başlangıç Tarihi (Güncel)', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'FinishedDate', title: 'Bitiş Tarihi', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'FinishedDateNew', title: 'Bitiş Tarihi (Güncel)', sortable: true, align: 'center', formatter: 'contracts.dateFormatter' },
                            { field: 'EmployeeName', title: 'Kullanıcı Adı', sortable: true, align: 'center' },
                            { field: 'EmployeeNameNew', title: 'Kullanıcı Adı (Güncel)', sortable: true, align: 'center' },
                            { field: 'EmployeeIp', title: 'Kullanıcı IP', sortable: true, align: 'center' },
                            { field: 'EmployeeIpNew', title: 'Kullanıcı IP (Güncel)', sortable: true, align: 'center' }
                        ]
                    ]
                });
            $(activeTable).on("load-success.bs.table", function () {
                var count = $(activeTable).bootstrapTable("getData").length;
            });
            var sendingData = { docNo: $('#hdnDocNo').val() };
            $.ajax({
                url: "/Profile/Contracts/GetAllContractsHistory",
                type: "POST",
                data: JSON.stringify(sendingData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (myData, textStatus, jqXHR) {

                    $(activeTable).bootstrapTable('load', myData);
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            });

        },
        addContracts: function (element) {

            $('#btnSaveContract').prop('disabled', true);

            var postData = $("#newContractsForm").toObject();
            var nameList = [];

            $.each($('#drpPersonList option:selected'), function (index, val) {
                nameList.push(val.value + '|' + val.text);

            });
            postData.PersonList = nameList;
            postData.Department = $('#drpDepartment option:selected').val() + '|' + $('#drpDepartment option:selected').text();
            postData.DealerName = $('#drpDealers option:selected').text();
            postData.DealerCode = $('#drpDealers option:selected').val();
            postData.RelatedFileId = $('#hdnRelatedFileId').val();

            $.ajax({
                url: "/Profile/Contracts/InsertContractsData",
                type: "POST",
                data: JSON.stringify(postData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                        alertify.success(data.Message);
                        window.location = '/Profile/Contracts';
                    }
                    else {
                        $('#btnSaveContract').prop('disabled', false);
                        alertify.error(data.Message);
                    }
                },
                error: function (data, textStatus, errorThrown) {
                    $('#btnSaveContract').prop('disabled', false);
                    alertify.error(data.Message);
                }

            }).done(function () {
                contracts.refresh();                
            });

        },
        historyButtonFormatter: function (value, row, index) {
            return "<a class='history' target='_blank' title='Geçmiş'onclick='contracts.loadContractsHistory(" + row.DocumentNumber + ");'><i class='fa fa-history fa-lg'></i></a>";
            
        },
        editButtonFormatter: function (value, row, index) {

           return "<a class='edit' title='Düzenle' onclick='contracts.updateContracts(" + row.DocumentNumber + ");'><i class='fa fa-pencil fa-lg'></i></a>";
           
        },
        downloadButtonFormatter: function (value, row, index) {

            return "<a class='download' title='İndir' onclick='contracts.downloadContracts(" + row.DocumentNumber + ");'><i class='fa fa-download fa-lg'></i></a>";            

        },
        removeButtonFormatter: function (value, row, index) {

            return "<a class='delete' title='Pasif Et' onclick='contracts.deleteContracts(" + row.DocumentNumber + ");'><i class='fa fa-trash fa-lg'></i></a>";

        },
        statusFormatter: function (value, row, index) {
            return row.StatusStr;
        },
        contractStatusFormatter: function (value, row, index) {
            return row.ContractStatusStr;
        },
        categoryFormatter: function (value, row, index) {
            return row.CategoryStr;
        },
        departmentFormatter: function (value, row, index) {
            return row.DepartmentStr;
        },
        alert: function () {
            alertify.error('Bu işlem için yetkiniz bulunmamaktadır!');
        },
        loadContractsHistory: function (documentNumber) {
            $.ajax({
                url: "/Profile/Contracts/ValidateUser",
                type: "POST",
                data: { documentNo: documentNumber ,type:'History'},
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                        var url = '/Profile/Contracts/History/' + documentNumber;
                        var win = window.open(url, '_blank');
                        if (win) {
                            win.focus();
                        }
                    }
                    else {
                        alertify.error(data.Message);
                    }
                }
            });
        },
        deleteContracts: function (documentNumber) {
            $.ajax({
                url: "/Profile/Contracts/UpdateContractStatus",
                type: "POST",
                data: { documentNo: documentNumber ,type:'Delete'},
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {

                        contracts.contractsLoad();
                    }
                    else {
                        alertify.error(data.Message);
                    }
                },
                error: function (data, textStatus, errorThrown) {
                    alertify.error(data.Message);
                }

            }).done(function (data, textStatus, jqXHR) {
                if (data.Succeed) {

                    alertify.success("Kayıt durumu pasif olarak güncellendi.");
                }
            });
        },
        updateContracts: function (documentNumber) {
            $.ajax({
                url: "/Profile/Contracts/ControlUserPermission",
                type: "POST",
                data: { documentNo: documentNumber },
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                   if (data.Succeed) {
                       var url = '/Profile/Contracts/Detail?documentNumber=' + documentNumber;
                       var win = window.open(url, '_blank');
                       if (win) {
                           win.focus();
                       }
                    }
                    else {
                        alertify.error(data.Message);
                    }
                }
            });
        },
        downloadContracts: function (documentNumber) {
            
            $.ajax({
                url: "/Profile/Contracts/ValidateUser",
                type: "POST",
                data: { documentNo: documentNumber ,type:'Download'},
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                        window.location = '/Profile/Contracts/DownloadFile?documentNumber=' + documentNumber;
                    }
                    else {
                        alertify.error(data.Message);
                    }
                }
            });
        },
        rowWarningFormat: function (data, returnType) {

            return "bulkorder-style";

        },
        dateFormatter: function (value, row, index) {
            return moment(value).format('DD/MM/YYYY');
        },
        refresh: function () {
            contracts.contractsLoad();
        },
        createButtons: function () {
            return {
                btnAdd: {
                    text: 'Yeni Sözleşme Ekle',
                    icon: 'fa fa-plus fa-md',
                    event: function () {
                        //window.location = '/Profile/Contracts/Detail'

                        $.ajax({
                            url: "/Profile/Contracts/ValidateUser",
                            type: "POST",
                            dataType: "json",
                            data: {documentNo:0},
                            success: function (result) {
                                if (result.Succeed) {
                                    window.location = '/Profile/Contracts/Detail'
                                }
                                else {
                                    alertify.error(result.Message);
                                }
                            }
                        });
                    },
                    attributes: {
                        title: 'Yeni Sözleşme Ekle'
                    }
                }
            }
        },
        fillPersonListDropdown(comId) {
            var data = comId != null && comId != undefined ? comId : $("#drpCompany option:selected").val();
            $.ajax({
                url: "/Profile/Contracts/GetUsersByCompany",
                type: "POST",
                data: { companyId: data },
                dataType: "json",
                beforeSend: function () {
                    $("#drpPersonList").empty();
                }
            }).done(function (data) {
                var selectedNames = [];
                $.each(data, function (i, state) {

                    $('#drpPersonList').append('<option value="' + state.EmployeeNo + '">' + state.DisplayName + '</option>');

                    if ($('#hdnPersons').val().indexOf(',') > -1) {
                        $.each($('#hdnPersons').val().split(','), function (index, val) {

                            if (val.split('|')[0] == state.EmployeeNo && val.split('|')[1] == state.DisplayName) {
                                selectedNames.push(state.EmployeeNo);
                            }
                        });
                    }
                    else {

                        if ($('#hdnPersons').val().split('|')[0] == state.EmployeeNo && $('#hdnPersons').val().split('|')[1] == state.DisplayName) {
                            selectedNames.push(state.EmployeeNo);
                        }
                    }

                });

                $('#drpPersonList').val(selectedNames).trigger('chosen:updated');
                $("#drpPersonList").trigger("chosen:updated");
                $("#drpPersonList").trigger("liszt:updated");


            });

        },
        fillDealerCode: function () {
            $.each($('#drpDealers option'), function () {
                if ($(this).val() == $('#hdnDealerCode').val()) {
                    $(this).prop('selected', 'selected');
                }
            });
        },
        init: function () {
            contracts.contractsLoad();
            $.fn.detailWarningStyle = function (row, index) {
                return {
                    classes: permissions.rowWarningFormat(row, "Style")
                };
            };
        }
    };

}();

$(document).ready(function () {

    $("#drpCompany").change(function () {

        contracts.fillPersonListDropdown();
    });

    $("#drpAutoRefreshRight").change(function () {

        if ($(this).val() == '1') {
            $('#dtCancelNotificationDate').removeAttr('disabled');
        }
        else {
            $('#dtCancelNotificationDate').prop('disabled', 'disabled');
        }
    });


    $(".chosen-select").chosen({
        no_results_text: "Kayıt bulunamadı",
    });
    $('#drpPersonList').attr('data-placeholder', 'Seçiniz').trigger("chosen:updated");


    if ($('#hdnCompany').val() != '' && $('#hdnCompany').val() != undefined) {
        contracts.fillPersonListDropdown($('#hdnCompany').val());
    }

    if ($('#drpAutoRefreshRight option:selected').val() == '1') {
        $('#dtCancelNotificationDate').removeAttr('disabled');
    }
    else {
        $('#dtCancelNotificationDate').prop('disabled', 'disabled');
    }

    $("#drpDealers").change(function () {

        $('#txtDealerCode').val($(this).val());
    });

    contracts.fillDealerCode();

});


