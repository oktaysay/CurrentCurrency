/*const alertify = require("../../design/00_sistem/16_alertify");*/

travel = function () {

    return {
            travelLoad: function () {
                var activeTable = "#travelTable";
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
                                { field: 'DisplayName', title: 'Talep Sahibi', sortable: true, align: 'center' },
                                { field: 'Deparment', title: 'Departman', sortable: true, align: 'center' },
                                { field: 'Date', title: 'Talep Tarihi', sortable: true, align: 'center', formatter: 'travel.dateFormatter' },
                                { field: 'State', title: 'Durum', sortable: true, align: 'center' },
                                { field: 'Purpose', title: 'Seyahat Amacı', sortable: true, align: 'center' },
                                { field: 'Fee', title: 'Avans', sortable: true, align: 'center' },
                                { field: null, align: 'center', formatter: 'travel.editButtonFormatter' },
                                { field: null, align: 'center', formatter: 'travel.deleteButtonFormatter' },
                            ]
                        ]
                    });
                $(activeTable).on("load-success.bs.table", function () {
                    var count = $(activeTable).bootstrapTable("getData").length;
                });
                $.ajax({
                    url: "/Profile/Travel/GetAllTravelData",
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
            dateFormatter: function (value, row, index) {
                return moment(value).format('DD/MM/YYYY');
            },
            editButtonFormatter: function (value, row, index) {

                return "<a class='edit' title='Düzenle' onclick='travel.updateTravel(" + row.RequisitionNo + ");'><i class='fa fa-pencil fa-lg'></i></a>";

            },
            deleteButtonFormatter: function (value, row, index) {

                return "<a class='delete' title='İptal Et' onclick='travel.deleteTravel(" + row.RequisitionNo + ");'><i class='fa fa-trash fa-lg'></i></a>";

            },
            updateTravel: function (requisitionNo) {
                window.location = "/Profile/Travel/Edit/" + requisitionNo;
            },
            deleteTravel: function (requisitionNo) {
                $.ajax({
                    url: '/Profile/Travel/Delete?Id=' + requisitionNo,
                    type: "POST",
                    data: { id: requisitionNo, type: 'Delete' },
                    dataType: "json",
                    success: function (data, textStatus, jqXHR) {
                        console.log(data);
                        if (data.Success) {
                            alertify.success(data.Data);
                            travel.init();
                        } else {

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
                travel.travelLoad();
            },
            travelList: function () {
                $("#travelTable").dataTable({
                    autoWidth: false,
                    order: [[1, 'desc']],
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
    $('.btn-trans').click(function (e) {
        e.preventDefault();
        $("#Output-t").load('/Profile/Travel/CreateTransportation?Id=' + $('#hdnRequisitionNo').val(),
            function (response, status, xhr) {
                if (status == "error") {
                    var msg = "Sayfa yüklenemedi: ";
                    alertify.error(msg + xhr.status + " " + xhr.statusText);
                } else {
                    //if (!Modernizr.inputtypes.date) {
                    //    $('input[type=date]').datepicker({
                    //        format: "yyyy-mm-dd",
                    //        autoclose: true,
                    //    });
                    //}
                }
            });
 

    $('.btn-acc').click(function (e) {
        e.preventDefault();
        $("#Output-a").load('/Profile/Travel/CreateAccommodation?Id=' + $('#hdnRequisitionNo').val(),
            function (response, status, xhr) {
                if (status == "error") {
                    var msg = "Sayfa yüklenemedi: ";
                    alertify.error(msg + xhr.status + " " + xhr.statusText);
                } else {
                    //if (!Modernizr.inputtypes.date) {
                    //    $('input[type=date]').datepicker({
                    //        format: "yyyy-mm-dd",
                    //        autoclose: true,
                    //    });
                    //}
                }
            });

    });

});

    $("#btnAccommodation").click(function () {
        if ($('#Dates').val() <= 0) {
            alertify.alert("Hata", "Lütfen gün sayısı giriniz!");
            return false;
        }
        if ($("#HotelName option:selected").val() === '' && $("#Payment option:selected").val() === 'SetCard') {
            alertify.alert("Hata", "Lütfen Otel Seçiniz!");
            return false;
        }
    });
    $('#City').change(function () {
        var City = $("#City option:selected").val();
        $.ajax({
            url: '/Travel/CountiesAccommodation',
            type: "GET",
            dataType: "JSON",
            data: { city: City },
            success: function (commodities) {
                $("#County").html("<option value=''>Seçiniz...</option>");
                $.each(commodities,
                    function (i, commodity) {
                        $("#County").append(
                            $('<option></option>').val(commodity.Value).html(commodity.Text));
                    });
            }
        });
    });
    $('#County').change(function () {
        var city = $("#City option:selected").val();
        var county = $('#County option:selected').val();
        $.ajax({
            url: '/Travel/HotelAccommodation',
            type: "GET",
            dataType: "JSON",
            data: { city: city, county: county },
            success: function (commodities) {
                $("#HotelName").html("<option value=''>Seçiniz...</option>");
                $.each(commodities,
                    function (i, commodity) {
                        $("#HotelName").append(
                            $('<option></option>').val(commodity.Value).html(commodity.Text));
                    });
            }
        });
    });

    $('#HotelName').change(function () {
        var lineNo = $("#HotelName option:selected").val();
        var star = "";
        $.ajax({
            url: '/Travel/HotelInfo',
            type: "GET",
            dataType: "JSON",
            data: { lineno: lineNo },
            success: function (commodities) {
                $.each(commodities,
                    function (i, commodity) {
                        for (var i = 1; i <= commodity.Value; i++) {
                            star = star + '<span class="fa fa-star checked">';
                        }
                        alertify.success('Otel Bilgisi: ');
                        alertify.success(commodity.Text);
                        alertify.success(star);
                    });
            }
        });
    });

    $('.btn-trans-del').click(function (event) {
        event.preventDefault();
        $self = $(this);
        alertify.confirm('Ulaşım Bilgisi',
            'Ulaşım bilgisi silinecek, Emin misiniz?',
            function (e) {
                $('#Output-t').load($self.data('url'),
                    function (response, status, xhr) {
                        if (status == "error") {
                            var msg = "Sayfa yüklenemedi: ";
                            alertify.error(msg + xhr.status + " " + xhr.statusText);
                        }
                    });
            },
            function (e) { });
    });

    $('.btn-acc-del').click(function (event) {
        event.preventDefault();
        $self = $(this);
        alertify.confirm('Konaklama Bilgisi',
            'Konaklama bilgisi silinecek, Emin misiniz?',
            function (e) {
                $('#Output-a').load($self.data('url'),
                    function (response, status, xhr) {
                        if (status == "error") {
                            var msg = "Sayfa yüklenemedi: ";
                            alertify.error(msg + xhr.status + " " + xhr.statusText);
                        }
                    });
            },
            function (e) { });
    });



});