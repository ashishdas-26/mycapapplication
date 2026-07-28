sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Controller,
    MessageToast,
    Filter,
    FilterOperator
) {
    "use strict";

    return Controller.extend("com.bb.ems.controller.Approvals", {

        onInit() {

            this.getOwnerComponent()
                .getRouter()
                .getRoute("approvals")
                .attachPatternMatched(
                    this._onRouteMatched,
                    this
                );

        },

        _onRouteMatched() {

            const oTable = this.byId("approvalTable");

            if (oTable && oTable.getBinding("items")) {

                oTable.getBinding("items").refresh();

                oTable.getBinding("items").filter([
                    new Filter(
                        "status",
                        FilterOperator.EQ,
                        "Pending"
                    )
                ]);

            }

        },

        async onApprove(oEvent) {

            try {

                const oContext =
                    oEvent.getSource()
                        .getBindingContext();

                oContext.setProperty(
                    "status",
                    "Approved"
                );

                oContext.setProperty(
                    "approvedBy",
                    "Manager"
                );

                oContext.setProperty(
                    "approvedDate",
                    new Date().toISOString()
                );

                await this.getView()
                    .getModel()
                    .submitBatch("$auto");

                MessageToast.show(
                    "Leave Approved Successfully"
                );

                setTimeout(() => {

                    this.getOwnerComponent()
                        .getRouter()
                        .navTo("RouteMyLeaveRequests");

                }, 1000);

            } catch (e) {

                console.error(e);

                MessageToast.show(
                    "Approval Failed"
                );

            }

        },

        async onReject(oEvent) {

            try {

                const oContext =
                    oEvent.getSource()
                        .getBindingContext();

                oContext.setProperty(
                    "status",
                    "Rejected"
                );

                oContext.setProperty(
                    "rejectionReason",
                    "Rejected by Manager"
                );

                await this.getView()
                    .getModel()
                    .submitBatch("$auto");

                MessageToast.show(
                    "Leave Rejected Successfully"
                );

                setTimeout(() => {

                    this.getOwnerComponent()
                        .getRouter()
                        .navTo("RouteMyLeaveRequests");

                }, 1000);

            } catch (e) {

                console.error(e);

                MessageToast.show(
                    "Rejection Failed"
                );

            }

        },

        getStatusState(sStatus) {

            switch (sStatus) {

                case "Approved":
                    return "Success";

                case "Rejected":
                    return "Error";

                case "Pending":
                    return "Warning";

                default:
                    return "None";
            }

        }

    });

});