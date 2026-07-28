sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, formatter, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("odataproject.controller.View1", {

        formatter: formatter,

        onInit() {
            // Initialization logic
        },

        // 🔍 Search Function
        oProductSearch(oEvent) {
            const aFilter = [];
            const oList = this.getView().byId("ProductList");
            const oBind = oList.getBinding("items");
            const oSearchdata = oEvent.getParameter("query");

            if (oSearchdata) {
                aFilter.push(new Filter("Name", FilterOperator.EQ, oSearchdata));
            }

            oBind.filter(aFilter);
        },

        // 🔄 Refresh List
        Onrefresh: function () {
            const oRef = this.getView().byId("ProductList");
            const oBind = oRef.getBinding("items");
            oBind.refresh();
        },

        // 🔀 Navigate to View3
        oNdetails: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView3");
        },

        // 📦 Navigate to Detail Page with Path
        onsave: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext();
            var sPath = oContext.getPath();

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView2", {
                sPath: encodeURIComponent(sPath)
            });
        },
        onAdd: function(){
             var oPayload = {
                "ID": 10,
                "Name": "Ice Cream",
                "Description": "BB Products",
                "ReleaseDate": "/Date(694224000000)/",
                "DiscontinuedDate": null,
                "Rating": 5,
                "Price": "50.50"
            }
            var oModel = this.getOwnerComponent().getModel();
            oModel.create("/Products", oPayload,{
                success: function (oData) {
                    console.log(oData);
                }.bind(this), error: function (err) {
                    console.log(err);
                }
            })
        },
        onPressButton: function () {
            var oModel = this.getOwnerComponent().getModel();
            var that = this;
            oModel.read("/Products",{
                success: function (oData) {
                    that.getView().getModel().setData(oData);
                    console.log(oData);
                }.bind(this), error: function (err) {
                    console.log(err);
                }
            })
        }

    });
});