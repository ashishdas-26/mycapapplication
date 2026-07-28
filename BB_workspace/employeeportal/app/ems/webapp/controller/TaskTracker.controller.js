sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast"
], function (Controller, Fragment, MessageToast) {
    "use strict";

    return Controller.extend("com.bb.ems.controller.TaskTracker", {

        onInit: function () {

        },

        onAddTask: function () {

            if (!this.oDialog) {

                Fragment.load({
                    id: this.getView().getId(),
                    name: "com.bb.ems.fragment.TaskDialog",
                    controller: this
                }).then(function (oDialog) {

                    this.oDialog = oDialog;
                    this.getView().addDependent(this.oDialog);
                    this.oDialog.open();

                }.bind(this));

            } else {

                this.oDialog.open();

            }

        },

        onCloseDialog: function () {

            this.oDialog.close();

        },

        onSaveTask: async function () {

            var oModel = this.getView().getModel();

            var oTask = {

                projectName: this.byId("projectNameInput").getValue(),

                taskDetails: this.byId("taskDetailsInput").getValue(),

                assignedDate: this.byId("assignedDateInput")
                    .getDateValue()
                    .toISOString()
                    .split("T")[0],

                dueDate: this.byId("dueDateInput")
                    .getDateValue()
                    .toISOString()
                    .split("T")[0],

                priority: this.byId("prioritySelect").getSelectedKey(),

                status: this.byId("statusSelect").getSelectedKey(),

                assignedBy: this.byId("assignedByInput").getValue(),

                closeTask: this.byId("statusSelect").getSelectedKey() === "Completed"

            };

            try {

                var oBinding = oModel.bindList("/Tasks");

                await oBinding.create(oTask).created();

                MessageToast.show("Task Saved Successfully");

                this._clearFields();

                this.oDialog.close();

            } catch (oError) {

                MessageToast.show("Error while saving");

                console.log(oError);

            }

        },

        _clearFields: function () {

            this.byId("projectNameInput").setValue("");

            this.byId("taskDetailsInput").setValue("");

            this.byId("assignedDateInput").setValue("");

            this.byId("dueDateInput").setValue("");

            this.byId("prioritySelect").setSelectedKey("");

            this.byId("statusSelect").setSelectedKey("");

            this.byId("assignedByInput").setValue("");

            this.byId("closeTaskCheckBox").setSelected(false);

        },

        priorityState: function (sPriority) {

            switch (sPriority) {

                case "High":
                    return "Error";

                case "Medium":
                    return "Warning";

                case "Low":
                    return "Success";

                default:
                    return "None";

            }

        },

        statusState: function (sStatus) {

            switch (sStatus) {

                case "Open":
                    return "Error";

                case "In Progress":
                    return "Warning";

                case "Completed":
                    return "Success";

                default:
                    return "None";

            }

        },

        closeTaskText: function (sStatus) {

            return sStatus === "Completed" ? "Yes" : "No";

        },

        closeTaskState: function (sStatus) {

            return sStatus === "Completed" ? "Success" : "Warning";

        }

    });

});