
const mysql = require("mysql2");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "employee_management",
    waitForConnections: true,
    connectionLimit: 10,
    allowPublicKeyRetrieval: true,
    ssl: false
});

module.exports = db.promise();
