import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

function Dashboard({ employees = [] }) {

    const map = {};

    employees.forEach(emp => {
        const dept = emp.department || "Unknown";
        map[dept] = (map[dept] || 0) + 1;
    });

    const chartData = Object.entries(map).map(
        ([department, count]) => ({
            department,
            count
        })
    );

    return (
        <div>
            <h2>Employees By Department</h2>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <XAxis dataKey="department" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default Dashboard;