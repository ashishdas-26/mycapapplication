sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend(
        "com.bb.ems.controller.empdetail",
        {

            onInit: function () {
                const oEditModel = new sap.ui.model.json.JSONModel({
                    editMode: false
                });

                this.getView().setModel(
                    oEditModel,
                    "view"
                );

                this.getOwnerComponent()
                    .getRouter()
                    .getRoute("employeeDetail")
                    .attachPatternMatched(
                        this._onObjectMatched,
                        this
                    );
                this.getOwnerComponent()
                    .getRouter()
                    .getRoute("employeeDetail")
                    .attachPatternMatched(
                        this._onObjectMatched,
                        this
                    );
            },

            _onObjectMatched: function (oEvent) {

                const sEmployeeId =
                    oEvent.getParameter("arguments")
                        .employeeId;

                this.getView().bindElement({

                    path: "/Employees('" + sEmployeeId + "')",

                    parameters: {
                        $expand:
                            "department," +
                            "designation," +
                            "location," +
                            "address," +
                            "educationalDetails," +
                            "experienceDetails"
                    }
                });
            },
            onEdit: function () {

                this.getView()
                    .getModel("view")
                    .setProperty(
                        "/editMode",
                        true
                    );

            },
            onSave: async function () {

                try {

                    await this.getView()
                        .getModel()
                        .submitBatch("$auto");

                    this.getView()
                        .getModel("view")
                        .setProperty(
                            "/editMode",
                            false
                        );

                    sap.m.MessageToast.show(
                        "Employee Updated Successfully"
                    );

                } catch (e) {

                    console.error(e);

                    sap.m.MessageBox.error(
                        "Update Failed"
                    );

                }

            },
            onCancel: function () {

                this.getView()
                    .getModel()
                    .resetChanges();

                this.getView()
                    .getModel("view")
                    .setProperty(
                        "/editMode",
                        false
                    );

            },

        }
    );
});