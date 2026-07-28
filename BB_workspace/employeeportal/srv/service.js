const cds = require("@sap/cds");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = cds.service.impl(function () {

    this.on("login", async (req) => {

        const { username, password } = req.data;

        // Use current request transaction
        const tx = cds.tx(req);

        const user = await tx.run(
            SELECT.one
                .from("employee.management.Users")
                .where({ username })
        );

        if (!user) {
            return {
                success: false,
                message: "Invalid username"
            };
        }

       if (password !== user.password) {
    return {
        success: false,
        message: "Invalid password"
    };
}

        const token = jwt.sign(
            {
                id: user.ID,
                username: user.username,
                role: user.role
            },
            "badgebytes-secret",
            {
                expiresIn: "8h"
            }
        );

        return {
            success: true,
            token,
            message: "Login successful",
            user: {
                username: user.username,
                fullName: user.fullName,
                role: user.role
            }
        };

    });

});