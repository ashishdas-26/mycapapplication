sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.bb.ems.controller.Employeelist", {
      onInit() {
      },
      onEmployeePress: function (oEvent) {

                const oContext =
                    oEvent.getSource()
                        .getBindingContext();

                const sEmployeeId =
                    oContext.getProperty("ID");

                this.getOwnerComponent()
                    .getRouter()
                    .navTo(
                        "employeeDetail",
                        {
                            employeeId: sEmployeeId
                        }
                    );
            },

            onCreateEmployee: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("newEmployee");
            }
        }
    );
});