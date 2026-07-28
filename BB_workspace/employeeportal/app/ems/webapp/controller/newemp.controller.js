sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (
    Controller,
    MessageToast,
    MessageBox
) {
    "use strict";

    return Controller.extend(
        "com.bb.ems.controller.newemp",
        {

            onAddEducation: function () {

                const oModel =
                    this.getOwnerComponent()
                        .getModel("education");

                const aData =
                    oModel.getProperty("/EducationalDetails");

                aData.push({
                    institution: "",
                    degree: "",
                    fieldOfStudy: "",
                    completionDate: null,
                    notes: ""
                });

                oModel.refresh(true);
            },

            onAddExperience: function () {

                const oModel =
                    this.getOwnerComponent()
                        .getModel("experience");

                const aData =
                    oModel.getProperty("/ExperienceDetails");

                aData.push({
                    company: "",
                    occupation: "",
                    summary: "",
                    duration: "",
                    status: ""
                });

                oModel.refresh(true);
            },

            onCreateEmployee: async function () {

                const oEmployee =
                    this.getOwnerComponent()
                        .getModel("employee")
                        .getData();

                const oAddress =
                    this.getOwnerComponent()
                        .getModel("address")
                        .getData();

                const aEducation =
                    this.getOwnerComponent()
                        .getModel("education")
                        .getProperty("/EducationalDetails");

                const aExperience =
                    this.getOwnerComponent()
                        .getModel("experience")
                        .getProperty("/ExperienceDetails");

                const oModel =
                    this.getOwnerComponent()
                        .getModel();
                const sJoiningDate = oEmployee.joiningDate
                    ? new Date(oEmployee.joiningDate)
                    .toISOString()
                    .split("T")[0]
                    : null;

                const oListBinding =
                    oModel.bindList("/Employees");

                const oPayload = {

                    firstName: oEmployee.firstName,
                    lastName: oEmployee.lastName,
                    email: oEmployee.email,
                    officialEmail: oEmployee.officialEmail,
                    phone: oEmployee.phone,
                    aadharNo: oEmployee.aadharNo,
                    panNumber: oEmployee.panNumber,

                    experience: oEmployee.experience,
                    sourceOfHire: oEmployee.sourceOfHire,
                    skillSet: oEmployee.skillSet,
                    highestQualification: oEmployee.highestQualification,

                    currentSalary:
                        Number(oEmployee.currentSalary),

                    joiningDate: sJoiningDate,

                    department_ID:
                        oEmployee.department_ID,

                    designation_ID:
                        oEmployee.designation_ID,

                    location_ID:
                        oEmployee.location_ID,

                    address: {
                        addressLine1:
                            oAddress.addressLine1,

                        addressLine2:
                            oAddress.addressLine2,

                        city:
                            oAddress.city,

                        state:
                            oAddress.state,

                        country:
                            oAddress.country,

                        postalCode:
                            oAddress.postalCode
                    },

                    educationalDetails:
                        aEducation,

                    experienceDetails:
                        aExperience
                };

                try {

    const oContext =
        oListBinding.create(oPayload);

    await oContext.created();

    MessageToast.show(
        "Employee Created Successfully"
    );

    // Refresh OData model
    oModel.refresh();

    // Navigate to Employee List
    this.getOwnerComponent()
        .getRouter()
        .navTo("employeeList");

} catch (error) {

    MessageBox.error(
        error.message
    );
}
            }
        }
    );
});