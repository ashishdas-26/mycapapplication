sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], (BaseController,Filter,FilterOperator) => {
  "use strict";

  return BaseController.extend("com.bb.ems.controller.MyLeaveRequests", {
      onInit() {
      },
      formatStatusState: function (sStatus) {

    switch (sStatus) {

        case "Approved":
            return "Success";

        case "Pending":
            return "Warning";

        case "Rejected":
            return "Error";

        default:
            return "None";
    }
},

onBackToDashboard: function () {
    this.getOwnerComponent()
        .getRouter()
        .navTo("RouteView1");
},

onFilterPress: function () {

            var sStatus = this.byId("statusFilter").getSelectedKey();

            var oTable = this.byId("leaveTable");
            var oBinding = oTable.getBinding("items");

            if (!sStatus) {
                // All Status selected
                oBinding.filter([]);
                return;
            }

            if (sStatus === "all") {
    oBinding.filter([]);
    return;
}

            var oFilter = new Filter(
                "status",
                FilterOperator.EQ,
                sStatus
            );

            oBinding.filter([oFilter]);
        },
  });
});