sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/unified/DateTypeRange",
    "sap/ui/core/date/UI5Date"
], function (Controller, DateTypeRange, UI5Date) {
    "use strict";

    return Controller.extend("com.bb.ems.controller.HolidayList", {

        onInit: function () {

            var oCalendar = this.byId("calendar");

            

            oCalendar.setMinDate(new Date(2020, 0, 1));
            oCalendar.setMaxDate(new Date(2035, 11, 31));

            this._loadHolidays();

        },

       _loadHolidays: async function () {


    var oModel = this.getOwnerComponent().getModel();


    var oBinding = oModel.bindList("/Holidays");


    var aContexts = await oBinding.requestContexts();


    var aHolidayData = [];


    aContexts.forEach(function(oContext){


        var oHoliday = oContext.getObject();


        aHolidayData.push(oHoliday);



        var aDate = oHoliday.holidayDate.split("-");


        this.byId("calendar").addSpecialDate(

            new sap.ui.unified.DateTypeRange({

                startDate: new Date(
                    aDate[0],
                    aDate[1]-1,
                    aDate[2]
                ),

                type:"Type01",

                tooltip:oHoliday.holidayName

            })

        );


    }.bind(this));


    var oHolidayModel = new sap.ui.model.json.JSONModel(
        {
            Holidays:aHolidayData
        }
    );


    this.getView().setModel(
        oHolidayModel,
        "holidayModel"
    );


}

    });

});