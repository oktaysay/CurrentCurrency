
currency = function () {

    return {
        currencyLoad: function () {
            var activeTable = "#currencyTable";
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
                            { field: 'ForexBuyingUSD', title: 'ForexBuyingUSD', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: '' },
                            { field: 'ForexBuyingEUR', title: 'ForexBuyingEUR', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: '' },
                            { field: 'ForexBuyingGBP', title: 'ForexBuyingGBP', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: '' },
                            { field: 'ForexBuyingCNY', title: 'ForexBuyingCNY', sortable: true, align: 'center', filterControl: 'select', filterControlPlaceholder: '' },
                          //  { field: 'LeaveDate', title: 'Çıkış Zamanı', sortable: true, align: 'center', formatter: 'vehicleTracking.dateFormatter', filterControl: 'select', filterControlPlaceholder: '' },
                        ]
                    ]
                });
            $(activeTable).on("load-success.bs.table", function () {
                var count = $(activeTable).bootstrapTable("getData").length;
            });

            $.ajax({
                url: '/Home/GetAllCurrencyData',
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
        addSaveCurrency: function (element) {

            $('#insertCurrency').prop('disabled', true);


            $.ajax({
               type: "POST",
               url: "/Home/InsertCurrency",
               data: null,
               dataType: "json",
               contentType: "application/json; charset=utf-8",
                success: function (data, textStatus, jqXHR) {
                    if (data.succeed) {
                        swal({ text: data.message });
                        window.location = '/Home/Index';
                    }
                    else {
                        $('#insertCurrency').prop('disabled', false);
                        swal({ text: data.message, });
                    }
                },
                error: function (data, textStatus, errorThrown) {
                    $('#insertCurrency').prop('disabled', false);
                    swal({ text: data.message });
                }

            }).done(function () {
                currency.refresh();
            });

        },
        refresh: function () {
            currency.currencyLoad();
        },
        dateFormatter: function (value, row, index) {
            return moment(value).format('DD.MM.YYYY HH:mm');

        },

        init: function () {
            currency.currencyLoad();
        },
        currencyList: function () {
            $("#currencyLable").dataTable({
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