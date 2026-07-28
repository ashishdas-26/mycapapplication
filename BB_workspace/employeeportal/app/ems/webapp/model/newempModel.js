sap.ui.define([], function () {
    "use strict";

    return {

        createEmployeeModel: function () {
            return {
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
            };
        },

        createAddressModel: function () {
            return {
                addressLine1: "",
                addressLine2: "",
                city: "",
                state: "",
                country: "",
                postalCode: ""
            };
        },

        createEducationModel: function () {
            return {
                EducationalDetails: []
            };
        },

        createExperienceModel: function () {
            return {
                ExperienceDetails: []
            };
        }

    };
});