var Login = function () {
    return {
        init: function () {

            $('form.login-form').submit(function () {
                $(this).find(':submit').attr('disabled', 'disabled');
            });

            $('.login-form input').keypress(function (e) {
                if (e.which == 13) {
                    $('.login-form').submit();
                    return false;
                }
            });
            $.backstretch([
		        "../../design/img/bg/banner_index_5.jpg"
            ], {
                fade: 0,
                duration: 5000000
            });
        }
    };
}();

jQuery(document).ready(function() {
    Login.init();
});