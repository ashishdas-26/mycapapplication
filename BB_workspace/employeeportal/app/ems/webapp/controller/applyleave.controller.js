sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.bb.ems.controller.applyleave", {

        onInit() {

        },

        async onSubmit() {

            const oModel = this.getView().getModel();

            const oPayload = {
                employeeId: this.byId("empId").getValue(),
                employeeName: this.byId("empName").getValue(),
                leaveType: this.byId("leaveType").getSelectedKey(),
                fromDate: this.byId("fromDate").getDateValue()?.toISOString().split("T")[0],
                toDate: this.byId("toDate").getDateValue()?.toISOString().split("T")[0],
                halfDay: this.byId("halfDay").getSelected(),
                numberOfDays: parseInt(this.byId("numDays").getValue()) || 0,
                reason: this.byId("reason").getValue(),
                emergencyContact: this.byId("emergencyContact").getValue()
            };

            if (
                !oPayload.employeeId ||
                !oPayload.employeeName ||
                !oPayload.leaveType ||
                !oPayload.fromDate ||
                !oPayload.toDate ||
                !oPayload.reason
            ) {
                MessageBox.error("Please fill all mandatory fields.");
                return;
            }

            try {

                const oBinding = oModel.bindList("/LeaveRequests");

                const oContext = oBinding.create(oPayload);

                await oContext.created();

                MessageToast.show("Leave applied successfully.");

                this.onReset();
                this.getOwnerComponent().getRouter().navTo("myLeaveRequests");

            } catch (oError) {

                console.error(oError);

                MessageBox.error("Failed to submit leave request.");

            }
        },

        onReset() {

            this.byId("empId").setValue("");
            this.byId("empName").setValue("");
            this.byId("leaveType").setSelectedKey("");
            this.byId("fromDate").setValue("");
            this.byId("toDate").setValue("");
            this.byId("halfDay").setSelected(false);
            this.byId("numDays").setValue("");
            this.byId("reason").setValue("");
            this.byId("emergencyContact").setValue("");

        },

        onCancel() {

            this.onReset();
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView1");

        }

    });
});