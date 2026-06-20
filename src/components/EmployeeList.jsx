import { useState } from "react";
import { supabase } from "../supabase";

function EmployeeList({ employees, loadEmployees }) {

    const [form, setForm] = useState({
        name: "",
        department: "",
        salary: ""
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function addEmployee(e) {
        e.preventDefault();

        await supabase
            .from("employee")
            .insert([
                {
                    name: form.name,
                    department: form.department,
                    salary: Number(form.salary)
                }
            ]);

        setForm({ name: "", department: "", salary: "" });
        loadEmployees();
    }

    async function deleteEmployee(id) {
        await supabase
            .from("employee")
            .delete()
            .eq("id", id);

        loadEmployees();
    }

    return (
        <div>

            <h2>Add Employee</h2>

            <form onSubmit={addEmployee}>
                <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <input
                    name="salary"
                    type="number"
                    placeholder="Salary"
                    value={form.salary}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add</button>
            </form>

            <h2>Employee List</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>
                            <td>
                                <button onClick={() => deleteEmployee(emp.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default EmployeeList;