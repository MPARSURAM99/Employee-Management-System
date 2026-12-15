require("dotenv").config();

const db = require("./config/db");
const bcrypt = require("bcryptjs");

async function createAdmin() {
    try {
        const name = "Admin";
        const email = "admin@gmail.com";
        const password = "Admin@123";

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        await db.query(
            `INSERT INTO users (name, email, password)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE
             name = VALUES(name)`,
            [name, email, hashedPassword]
        );

        console.log("Admin account created successfully");

    } catch (error) {
        console.error(error);
    } finally {
        await db.end();
    }
}

createAdmin();