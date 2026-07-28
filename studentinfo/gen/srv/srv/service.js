const cds = require('@sap/cds');
const { SELECT } = cds.ql;

module.exports = cds.service.impl(async function () {

    const { students } = this.entities;

    // Task 1,2,3
    this.before('CREATE', students, async (req) => {
        let data = req.data;

        console.log("Incoming Data:", data);

        // Prevent duplicate ID
        const existingID = await SELECT.one
            .from(students)
            .where({ ID: data.ID });

        if (existingID) {
            req.error(400, "Duplicate ID is not allowed");
        }

        // Add country code
        if (data.PhoneNumber) {
            if (data.Country === "India" && !data.PhoneNumber.startsWith("+91")) {
                data.PhoneNumber = "+91" + data.PhoneNumber;
            }
            else if (data.Country === "USA" && !data.PhoneNumber.startsWith("+1")) {
                data.PhoneNumber = "+1" + data.PhoneNumber;
            }
            else if (data.Country === "UK" && !data.PhoneNumber.startsWith("+44")) {
                data.PhoneNumber = "+44" + data.PhoneNumber;
            }
        }

        // Prevent duplicate phone
        const existingPhone = await SELECT.one
            .from(students)
            .where({ PhoneNumber: data.PhoneNumber });

        if (existingPhone) {
            req.error(400, "Duplicate Phone Number is not allowed");
        }

        // Convert name to uppercase
        if (data.Name) {
            data.Name = data.Name.toUpperCase();
        }
    });

    // Task 4
    this.after('CREATE', students, async (data) => {
        console.log(`Student ${data.Name} created successfully`);
    });

    // Task 5
    this.before('DELETE', students, async (req) => {

        const studentData = await SELECT.one
            .from(students)
            .where({ ID: req.data.ID });

        if (studentData && studentData.Country === "India") {
            req.error(400, "Indian students cannot be deleted");
        }
    });

});