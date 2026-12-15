
import { useEffect, useState } from "react";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: ""
};

function EmployeeForm({ employee, onSave, onCancel }) {

    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        if (employee) {
            setForm({
                name: employee.name || "",
                email: employee.email || "",
                phone: employee.phone || "",
                department: employee.department || "",
                designation: employee.designation || "",
                salary: employee.salary ?? "",
                joining_date: employee.joining_date
                    ? String(employee.joining_date).slice(0, 10)
                    : ""
            });
        } else {
            setForm(initialForm);
        }
    }, [employee]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <div className="form-container">

            <h2>
                {employee ? "Edit Employee" : "Add Employee"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Employee Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                />

                <input
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                />

                <input
                    name="designation"
                    placeholder="Designation"
                    value={form.designation}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    min="0"
                    step="0.01"
                    value={form.salary}
                    onChange={handleChange}
                />

                <label>Joining Date</label>

                <input
                    type="date"
                    name="joining_date"
                    value={form.joining_date}
                    onChange={handleChange}
                />

                <div className="form-buttons">

                    <button type="submit">
                        {employee ? "Update" : "Save Employee"}
                    </button>

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                </div>

            </form>
        </div>
    );
}

export default EmployeeForm;
