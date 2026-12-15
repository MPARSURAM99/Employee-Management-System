
const db = require("../config/db");

// ADD EMPLOYEE
exports.addEmployee = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date
        } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO employees
            (name, email, phone, department,
             designation, salary, joining_date)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                email,
                phone || null,
                department || null,
                designation || null,
                salary || null,
                joining_date || null
            ]
        );

        res.status(201).json({
            message: "Employee added successfully",
            id: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Employee email already exists"
            });
        }

        res.status(500).json({
            message: "Error adding employee"
        });
    }
};


// DISPLAY ALL EMPLOYEES
exports.getEmployees = async (req, res) => {
    try {
        const [employees] = await db.query(
            "SELECT * FROM employees ORDER BY id DESC"
        );

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching employees"
        });
    }
};


// GET SINGLE EMPLOYEE
exports.getEmployeeById = async (req, res) => {
    try {
        const [employees] = await db.query(
            "SELECT * FROM employees WHERE id = ?",
            [req.params.id]
        );

        if (employees.length === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employees[0]);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching employee"
        });
    }
};


// UPDATE EMPLOYEE
exports.updateEmployee = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date
        } = req.body;

        const [result] = await db.query(
            `UPDATE employees SET
            name = ?,
            email = ?,
            phone = ?,
            department = ?,
            designation = ?,
            salary = ?,
            joining_date = ?
            WHERE id = ?`,
            [
                name,
                email,
                phone || null,
                department || null,
                designation || null,
                salary || null,
                joining_date || null,
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Error updating employee"
        });
    }
};


// DELETE EMPLOYEE
exports.deleteEmployee = async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM employees WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting employee"
        });
    }
};


// SEARCH EMPLOYEE
exports.searchEmployees = async (req, res) => {
    try {
        const search = `%${req.query.q || ""}%`;

        const [employees] = await db.query(
            `SELECT * FROM employees
             WHERE name LIKE ?
             OR email LIKE ?
             OR department LIKE ?
             ORDER BY id DESC`,
            [search, search, search]
        );

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Error searching employees"
        });
    }
};
