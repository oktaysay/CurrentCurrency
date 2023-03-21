
    var conhub = $.connection.intranetHub;
    conhub.client.messageCount = function (model) {
        $(".messagecount").text(model);
        if (model > 0) {
            $(".messagecount").removeClass("hidden");
            $(".mesajcounttext").text(model + " Okunmamış Mesaj");
            document.title = "(" + model + ") " + var_StartTitle;
        } else {
            $(".messagecount").addClass("hidden");
            $(".mesajcounttext").text("Okunmamış Mesajınız Yok");
            document.title = var_StartTitle;
        }
    };

    conhub.client.readMessage = function (model) {
        if ((window.location.href.indexOf("Message") > 0) && (var_MessageId !== null)) {
            if (var_MessageId == model.ConversationId) {
                var UserStyle, ReadStatus;
                if (model.Username === var_CurrentUser) {
                    UserStyle = "currentuser";
                    ReadStatus = "read";
                } else {
                    UserStyle = "otheruser";
                    ReadStatus = "unread";
                }
                var addHtml = '<div class="' + UserStyle + ' ' + ReadStatus + ' ' + model.Username + ' messageitem" data-id="' + model.ConversationContentId + '">'
                + '<div style="background-image:url(' + model.Picture + ');" class="userpicture"></div>'
                    + '<span class="givenname">' + model.GivenName + '</span>'
                    + '<div class="contentcontainer">'
                        + '<span class="content" data-toggle="tooltip" data-placement="top" title="' + model.SendDate + '">'
                            + model.Content
                        + '</span>'
                     + '</div>'
               + '</div>';
                $(".messageList").append(addHtml);
                $(".messageList").slimScroll({ scrollTo: 1000000 });
                conhub.server.setConversationLog(model.ConversationId);
                $('[data-toggle="tooltip"]').tooltip();
            }
        }
    }
    $.connection.hub.start()
                 .done(function () {
                     conhub.server.getUnReadCount();
                     $("body").delegate("#popupSendMessage", "click", function () {
                         var ReceiveUsers = $("#messagepopup").find("#ReceiveUser").is("input") ? $("#messagepopup").find("#ReceiveUser").val() : $("#messagepopup").find("#ReceiveUser").val().join(",");
                         var Title = $("#messagepopup").find("#Title").val();
                         var Content = $("#messagepopup").find("#Content").val();
                         if (Content == "") {
                             alertify.alert("Mesaj içeriğini yazmalısınız")
                         } if (ReceiveUsers == "") {
                             alertify.alert("Mesaj göndereceğiniz kişiyi seçmelisiniz");
                         } else {
                             conhub.server.sendMessagePopup(Title, Content, ReceiveUsers).done(function () {
                                 $("#messagepopup").find("#Content").val("");
                                 $("#messagepopup").modal("hide");
                                 if (window.location.href.indexOf("Message") > 0) {
                                     $(".messageTypeSelect.active").click();
                                 }
                             });
                         }
                     });

                     $("body").delegate("#Content", "keypress", function (event) {
                         if ((event.which === 13 || event.keyCode === 13)) {
                             conhub.server.sendMessagePage($("#Content").val(), var_MessageId).fail(function (e) {
                                 if (e.source === 'HubException') {
                                     alertify.alert("Mesajlaşma", e.message);
                                 }
                             }).done(function () {
                                 conhub.server.setConversationLog(var_MessageId);
                                 $("#Content").val("").focus();
                             });
                         }
                     });
                     if (window.location.href.indexOf("Message") > 0) {
                         conhub.server.setConversationLog(var_MessageId);
                     }
                 })
                 .fail(function (reason) {
                 });

    $.connection.hub.error = function (error) {
    };