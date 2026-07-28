sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/bb/ems/model/models"
], (UIComponent, JSONModel, models) => {
    "use strict";

    return UIComponent.extend("com.bb.ems.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            

            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // device model
            this.setModel(models.createDeviceModel(), "device");

            // Employee Model
            this.setModel(
                new JSONModel({
                    firstName: "",
                    lastName: "",
                    email: "",
                    officialEmail: "",
                    phone: "",
                    aadharNo: "",
                    panNumber: "",
                    experience: "",
                    sourceOfHire: "",
                    skillSet: "",
                    highestQualification: "",
                    currentSalary: "",
                    joiningDate: null,

                    department_ID: "",
                    designation_ID: "",
                    location_ID: ""
                }),
                "employee"
            );

            // Address Model
            this.setModel(
                new JSONModel({
                    addressLine1: "",
                    addressLine2: "",
                    city: "",
                    state: "",
                    country: "",
                    postalCode: ""
                }),
                "address"
            );

            // Education Model
            this.setModel(
                new JSONModel({
                    EducationalDetails: []
                }),
                "education"
            );

            // Experience Model
            this.setModel(
                new JSONModel({
                    ExperienceDetails: []
                }),
                "experience"
            );
            
            // enable routing
            this.getRouter().initialize();

            var loggedIn = sessionStorage.getItem("loggedIn");

    if (!loggedIn) {
        this.getRouter().navTo("Login");
    }
    var token = sessionStorage.getItem("token");

if (!token) {

    this.getRouter().navTo("Login");

}
        }
    });
});