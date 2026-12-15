
import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../component/Navbar";
import EmployeeForm from "../component/EmployeeForm";


const API_URL = import.meta.env.VITE_API_URL;
function Dashboard({ user, onLogout }) {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const api = axios.create({
        baseURL: `${API_URL}/api`,
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // FETCH EMPLOYEES
    const fetchEmployees = async () => {
        try {
            const response = await api.get("/employees");
            setEmployees(response.data);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch employees"
            );
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // ADD OR UPDATE EMPLOYEE
    const handleSave = async (formData) => {
        try {
            if (editingEmployee) {
                await api.put(
                    `/employees/${editingEmployee.id}`,
                    formData
                );

                alert("Employee updated successfully");

            } else {
                await api.post(
                    "/employees",
                    formData
                );

                alert("Employee added successfully");
            }

            setShowForm(false);
            setEditingEmployee(null);

            fetchEmployees();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Operation failed"
            );
        }
    };

    // DELETE EMPLOYEE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/employees/${id}`);

            alert("Employee deleted successfully");

            fetchEmployees();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    // SEARCH EMPLOYEES
    const handleSearch = async (value) => {
        setSearch(value);

        try {
            const response = await api.get(
                `/employees/search?q=${encodeURIComponent(value)}`
            );

            setEmployees(response.data);

        } catch (err) {
            setError("Search failed");
        }
    };

    const handleEdit = (employee) => {
        setEditingEmployee(employee);
        setShowForm(true);
    };

    const handleAdd = () => {
        setEditingEmployee(null);
        setShowForm(true);
    };

    return (
        <div>

            <Navbar
                user={user}
                onLogout={onLogout}
            />

            <div className="dashboard">

                <div className="dashboard-header">

                    <h1>Employee Dashboard</h1>

                    <button onClick={handleAdd}>
                        + Add Employee
                    </button>

                </div>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search by name, email or department..."
                        value={search}
                        onChange={(e) =>
                            handleSearch(e.target.value)
                        }
                    />

                </div>

                {error && (
                    <p className="error">{error}</p>
                )}

                {showForm && (
                    <EmployeeForm
                        employee={editingEmployee}
                        onSave={handleSave}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingEmployee(null);
                        }}
                    />
                )}

                <div className="table-container">

                    <h2>Employee Records</h2>

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Salary</th>
                                <th>Joining Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {employees.length > 0 ? (

                                employees.map((employee) => (

                                    <tr key={employee.id}>

                                        <td>{employee.id}</td>
                                        <td>{employee.name}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.phone}</td>
                                        <td>{employee.department}</td>
                                        <td>{employee.designation}</td>
                                        <td>{employee.salary}</td>

                                        <td>
                                            {employee.joining_date
                                                ? String(employee.joining_date).slice(0, 10)
                                                : ""}
                                        </td>

                                        <td>
                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    handleEdit(employee)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(employee.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="9">
                                        No employees found
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
