const cds = require('@sap/cds');
const { SELECT } = cds;

module.exports = cds.service.impl(async function () {

    const { students } = this.entities;
    const db = await cds.connect.to('db');

    this.before('CREATE', students, async (req) => {
        let data = req.data;

        console.log("Incoming Data:", data);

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

         let existingPhone = await db.run(
            SELECT.one
                .from('student.students')
                .where({ PhoneNumber: data.PhoneNumber })
        );

        if (existingPhone) {
            req.error(400, "Duplicate Phone Number is not allowed");
        }

        if (data.Name) {
            data.Name = data.Name.toUpperCase();
        }
    });

    this.after('CREATE', students, async (data) => {
        console.log(`Student ${data.Name} created successfully`);
    });

    this.before('DELETE', students, async (req) => {
        const student = await SELECT.one
            .from(students)
            .where({ ID: req.data.ID });

        if (student && student.Country === "India") {
            req.error(400, "Indian students cannot be deleted.");
        }
    });

    // this.after('READ', students, (data) => {
    //     const fix = (r) => {
    //         if (!r.PhoneNumber) return;

    //         if (r.Country === 'India' && !r.PhoneNumber.startsWith('+91'))
    //             r.PhoneNumber = '+91' + r.PhoneNumber;

    //         if (r.Country === 'USA' && !r.PhoneNumber.startsWith('+1'))
    //             r.PhoneNumber = '+1' + r.PhoneNumber;

    //         if (r.Country === 'UK' && !r.PhoneNumber.startsWith('+44'))
    //             r.PhoneNumber = '+44' + r.PhoneNumber;

    //         if (r.Name) {
    //             r.Name = r.Name.toUpperCase();
    //         }
    //     };

    //     Array.isArray(data) ? data.forEach(fix) : fix(data);
    // });
});