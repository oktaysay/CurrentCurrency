/*const alertify = require("../../design/00_sistem/16_alertify");*/

vehicleTracking = function () {

    return {
            vehicleTrackingLoad: function () {
                var activeTable = "#vehicleTrackingTable";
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
                        columns: [
                            [
                                { field: 'Plaka', title: 'Plaka', sortable: true, align: 'center',   filterControl: 'select', filterControlPlaceholder: '' },
                                { field: 'VehicleDescription', title: 'Araç Bilgisi', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: ''  },
                                { field: 'DisplayName', title: 'Şöför', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: '' },
                                { field: 'Location', title: 'Gidilen Yer', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: ''  },
                                { field: 'LeaveDate', title: 'Çıkış Zamanı', sortable: true, align: 'center', formatter: 'vehicleTracking.dateFormatter', filterControl: 'select', filterControlPlaceholder: ''  },
                                { field: 'ReturnDate', title: 'Dönüş Zamanı', sortable: true, align: 'center', formatter: 'vehicleTracking.dateFormatter', filterControl: 'select', filterControlPlaceholder: ''  },
                                { field: null, align: 'center', formatter: 'vehicleTracking.editButtonFormatter' },
                                { field: null, align: 'center', formatter: 'vehicleTracking.deleteButtonFormatter' },
                            ]
                        ]
                    });
                $(activeTable).on("load-success.bs.table", function () {
                    var count = $(activeTable).bootstrapTable("getData").length;
                });

            $('[data-field=Plaka]').find('.th-inner').append($('[data-field=Plaka]').find('.filterControl'));


            if ($('#defaultrange').length) {
                $('#defaultrange').daterangepicker({
                    language: 'tr',
                    format: 'dd.mm.yyyy',
                    separator: ' - ',
                    startDate: moment(),
                    endDate: moment().subtract(29, 'days'),
                    minDate: moment().subtract(36, 'month'),
                    maxDate: moment().add(1, 'years'),
                },
                    function (start, end) {
                        $('#defaultrange #txtRange').val(start.format('DD.MM.YYYY') + ' - ' + end.format('DD.MM.YYYY'));
                        $('#defaultrange #txtStartDate').val(start.format('DD.MM.YYYY'));
                        $('#defaultrange #txtEndDate').val(end.format('DD.MM.YYYY'));
                    });
            }
              
                $.ajax({
                    url: "/Profile/vehicleTracking/GetAllvehicleTrackingData",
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
        addSaveVehicleTracking: function (element) {

            $('#btnSaveVehicleTracking').prop('disabled', true);

            var postData = $("#newVehicleTrackingForm").toObject();

            $.ajax({
                url: "/Profile/VehicleTracking/Store",
                type: "POST",
                data: JSON.stringify(postData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                        alertify.alert(data.Message);
                        window.location = '/Profile/VehicleTracking';
                    }
                    else {
                        $('#btnSaveVehicleTracking').prop('disabled', false);
                        alertify.error(data.Message);
                    }
                },
                error: function (data, textStatus, errorThrown) {
                    $('#btnSaveVehicleTracking').prop('disabled', false);
                    alertify.error(data.Message);
                }

            }).done(function () {
                vehicleTracking.refresh();
            });

        },
        updateSaveVehicleTracking: function (element) {

            $('#btnSaveVehicleTracking1').prop('disabled', true);

            var postData = $("#updateVehicleTrackingForm").toObject();

            $.ajax({
                url: "/Profile/VehicleTracking/Update",
                type: "POST",
                data: JSON.stringify(postData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                        alertify.alert(data.Message);
                        window.location = '/Profile/VehicleTracking';
                    }
                    else {
                        $('#btnSaveVehicleTracking1').prop('disabled', false);
                        alertify.error(data.Message);
                    }
                },
                error: function (data, textStatus, errorThrown) {
                    $('#btnSaveVehicleTracking1').prop('disabled', false);
                    alertify.error(data.Message);
                }

            }).done(function () {
                vehicleTracking.refresh();
            });

        },
        createButtons: function () {
            return {
                btnAdd: {
                    text: 'Yeni Güzergah Ekle',
                    icon: 'fa fa-plus fa-md',
                    event: function () {
                        $.ajax({
                            url: "/Profile/VehicleTracking/Detail",
                            type: "POST",
                            dataType: "json",
                            data: { Id: 0 },
                            success: function (result) {
                                if (result.Succeed) {
                                    window.location = '/Profile/VehicleTracking/Detail'
                                }
                                else {
                                    alertify.error(result.Message);
                                }
                            }
                        });
                    },
                    attributes: {
                        title: 'Yeni Güzergah Ekle'
                    }
                }
            }
        },
        refresh: function () {
            vehicleTracking.vehicleTrackingLoad();
        },
            dateFormatter: function (value, row, index) {
            return moment(value).format('DD.MM.YYYY HH:mm');
            
            },
            editButtonFormatter: function (value, row, index) {

                return "<a class='edit' title='Düzenle' onclick='vehicleTracking.updateVehicleTracking(" + row.VehicleTrackingId + ");'><i class='fa fa-pencil fa-lg'></i></a>";

            },
            deleteButtonFormatter: function (value, row, index) {

                return "<a class='delete' title='İptal Et' onclick='vehicleTracking.deleteVehicleTracking(" + row.VehicleTrackingId + ");'><i class='fa fa-trash fa-lg'></i></a>";

            },
        updateVehicleTracking: function (VehicleTrackingId) {
            window.location = "/Profile/VehicleTracking/Detail/" + VehicleTrackingId;
        },
        deleteVehicleTracking: function (VehicleTrackingId) {
                $.ajax({
                    url: '/Profile/VehicleTracking/Delete?Id=' + VehicleTrackingId,
                    type: "POST",
                    data: { id: VehicleTrackingId, type: 'Delete' },
                    dataType: "json",
                    success: function (data, textStatus, jqXHR) {
                        console.log(data);
                        if (data.Success) {
                            alertify.success(data.Data);
                            vehicleTracking.init();
                        } else {
                            alertify.error(data.Data);
                        }
                    },
                    error: function (data, textStatus, errorThrown) {
                    }

                }).done(function (data, textStatus, jqXHR) {
                    if (data.Succeed) {
                    }
                });
            },

            init: function () {
                vehicleTracking.vehicleTrackingLoad();
        },
            vehicleTrackingList: function () {
                $("#vehicleTrackingTable").dataTable({
                    autoWidth: false,
                    language: {
                        "emptyTable": "Gösterilecek veri yok",
                        "info": "_START_ ile _END_ arasında _TOTAL_ kayıt",
                        "infoEmpty": "Gösterilecek veri yok",
                        "infoFiltered": "(filtered1 from _MAX_ total records)",
                        "lengthMenu": "Kayıt Sayısı _MENU_",
                        "search": "Ara:",
                        "zeroRecords": "Eşleşen kayıt bulunamadı",
                        "paginate": {
                            "previous": "Önceki",
                            "next": "Sonraki",
                            "last": "Son",
                            "first": "İlk"
                        }
                    },
                    lengthMenu: [
                        [10, 25, 50, -1],
                        [10, 25, 50, "Tümü"] // change per page values here
                    ]
                });
            }
 
    };

}();


$(document).ready(function () {

});