import { useEffect } from "react";
import { supabase } from "../supabase";

function Employee() {

    useEffect(() => {
        getEmployees();
    }, []);

    async function getEmployees() {

        const { data, error } = await supabase
            .from("employee")
            .select("*");

        if (error) {
            console.log("Error:", error);
            return;
        }

        console.log("Employees:", data);
    }

    return (
        <h1>Check Browser Console</h1>
    );
}

export default Employee;