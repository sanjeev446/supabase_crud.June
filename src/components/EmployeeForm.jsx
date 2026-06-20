import { useState } from "react";
import { supabase } from "../supabase";

function EmployeeForm({ loadEmployees }) {

    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");

    async function saveEmployee() {

        const { error } = await supabase
            .from("employee")
            .insert([
                {
                    name,
                    department,
                    salary: Number(salary)
                }
            ]);

        if (error) {
            console.log(error);
            return;
        }

        setName("");
        setDepartment("");
        setSalary("");

        loadEmployees();
    }

    return (
        <div>

            <h2>Add Employee</h2>

            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
            />

            <input
                placeholder="Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
            />

            <button onClick={saveEmployee}>
                Save
            </button>

        </div>
    );
}

export default EmployeeForm;