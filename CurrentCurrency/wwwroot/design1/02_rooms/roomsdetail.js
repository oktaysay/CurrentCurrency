Rooms = function () {
    return {
        Init: function () {
            if (var_Id != null) {
                var currentDay = new Date();
                var sDate = Date.parse(new Date(currentDay.getFullYear(), currentDay.getMonth(), currentDay.getDate(), 0, 0, 0, 0));
                var PageOpen = false;
                var ActiveType = "Manuel";
                $('#staticmeetingrooms').fullCalendar({
                    height: "auto",
                    startParam: "start",
                    endParam: "end",
                    dateFormat: "DD.MM.YYYY",
                    timeFormat: "HH:mm",
                    ignoreTimezone: false,
                    timezone: "local",
                    header: {
                        left: 'title',
                        center: '',
                        right: 'prev,next,today,month,agendaWeek,agendaDay,listWeek'
                    },
                    defaultView: 'agendaDay',
                    slotMinutes: 60,
                    eventLimit: true,
                    language: "tr",
                    views: {
                        agendaWeek: { // name of view
                            titleFormat: "DD MMMM YYYY",
                            columnFormat: "ddd D",
                            allDaySlot: false
                        }
                    },
                    events: function (start, end, timezone, callback) {
                        $.ajax({
                            url: Url_StaticMeetingRooms,
                            dataType: 'json',
                            type: "POST",
                            data: {
                                Params: { CalendarId: var_Id, Start: start.format("DD.MM.YYYY HH:mm"), End: end.format("DD.MM.YYYY HH:mm"), }
                            },
                            success: function (result) {

                                if (result != null) {
                                    for (i in result) {
                                        var calEvent = result[i];
                                        calEvent.start = new Date(parseInt(calEvent.start.replace("/Date(", "").replace(")/", ""), 10));
                                        calEvent.end = new Date(parseInt(calEvent.end.replace("/Date(", "").replace(")/", ""), 10));
                                    }
                                }
                                var calevents = result;
                                callback(calevents);
                                appointmentShow("", "Otomatik");
                            }
                        });
                    },
                    eventClick: function (calEvent, jsEvent, view) {
                        appointmentShow(calEvent.Id, "Manuel");
                    }
                });

                function meetingRoomRefresh() {
                    var EventRefresh = setTimeout(function () {
                        $('#staticmeetingrooms').fullCalendar('refetchEvents');
                        meetingRoomRefresh();
                    }, 600000);
                }

                function appointmentAlert() {
                    var AppointmentRefresh = setTimeout(function () {
                        appointmentShow("", "Otomatik");
                        appointmentAlert();
                    }, 30000);
                }
                var Dynamic = "";
                function appointmentShow(AppointmentId, ShowType) {
                    var HtmlContent = $.fn.ajaxprocess(Url_EventDetail, { CalendarId: var_Id, AppointmentId: AppointmentId, ShowType: ShowType });
                    if (PageOpen == true) {
                        $("#meetingdetail").html(Dynamic);
                    } else {
                        if (PageOpen) {
                            $("#meetingdetail").modal('hide');
                            PageOpen = false;
                        }
                        $("#meetingdetail").html(HtmlContent);
                        $("#meetingdetail").modal({ "backdrop": true });
                        $("#meetingdetail").on('hide.bs.modal', function (e) {
                            PageOpen = false;
                        });
                    }
                    ActiveType = ShowType;
                }
                meetingRoomRefresh();
                appointmentAlert();
            }
        }
    }
}();