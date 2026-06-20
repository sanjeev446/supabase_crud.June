import { useState, useEffect } from 'react';
import './App.css';
import { supabase } from './supabase';
import Dashboard from './components/Dashboard';
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    const { data, error } = await supabase
      .from('employee')
      .select('*')
      .order('id');

    if (error) {
      console.error('Supabase Error:', error);
      return;
    }

    console.log('Employees:', data);
    setEmployees(data || []);
  }

  return (
    <div>
      <Dashboard employees={employees} />
      <EmployeeForm employees={employees} loadEmployees={employees}/>
      <EmployeeList employees={employees} loadEmployees={employees}/>
    </div>
  );
}

export default App;