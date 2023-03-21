$('#il').change(function () {
    var Il = $("#il option:selected").val();
    $.ajax({
        url: '/Home/IlceGetir/',
        type: "GET",
        dataType: "JSON",
        data: { Il: Il },
        success: function (commodities) {
            $("#IlcelerSelect").html('<option value="">İlçe Seçiniz</option>');
            $.each(commodities,
                function (i, commodity) {
                    $("#IlcelerSelect").append(
                        $('<option></option>').val(commodity.Value).html(commodity.Text));

                    $("#BayilerSelect").append(
                        $('<option></option>').val(commodity.Value).html(commodity.Text));
                });
        }
    });
});

$('#IlcelerSelect').change(function () {
    var Il = $("#il option:selected").val();
    var Ilce = $('#IlcelerSelect option:selected').val();
    $.ajax({
        url: '/Home/BayiGetir',
        type: "GET",
        dataType: "JSON",
        data: { Il: Il, Ilce: Ilce },
        success: function (commodities) {
            $("#BayilerSelect").html("<option value=''>Bayi Seçiniz...</option>");
            $.each(commodities,
                function (i, commodity) {
                    $("#BayilerSelect").append(
                        $('<option></option>').val(commodity.Value).html(commodity.Text + ' - ' + commodity.Value));
                });
        },
        error: function () {
            alert("Bayiler getirilirken bilinmeyen bir hata oluştu.")
        }
    });
});

$('#BayilerSelect').change(function () {

    var Il = $("#il").val();
    var Ilce = $("#IlcelerSelect option:selected").val();
    var BayiKodu = $("#BayilerSelect option:selected").val();
    $.ajax({
        url: "/Home/SubeGetir",
        type: "GET",
        data: {
            Il: Il,
            Ilce: Ilce,
            BayiKodu: BayiKodu
        },
        success: function (commodities) {
            $("#SubelerSelect").html("<option value=''>Şube Seçiniz...</option>");
            $.each(commodities,
                function (i, commodity) {
                    $("#SubelerSelect").append(
                        $('<option></option>').val(commodity.Value).html(commodity.Text));
                });
        },
        error: function () {
            alert("Şubeler getirilirken bilinmeyen bir hata oluştu.")
        }
    });
});

$('#SubelerSelect').change(function () {

    var Il = $("#il").val();
    var Ilce = $("#IlcelerSelect option:selected").val();
    var BayiKodu = $("#BayilerSelect option:selected").val();
    var SubeKodu = $("#SubelerSelect option:selected").val();
    $.ajax({
        url: "/CihazSorgulama/IndexCagir",
        type: "GET",
        data: {
            Il: Il,
            Ilce: Ilce,
            BayiKodu: BayiKodu,
            SubeKodu: SubeKodu
        },
        success: function (data) {
            window.location.href = data.Url;
        },
        error: function (data) {
            alert("Hata");
        }
    });
});