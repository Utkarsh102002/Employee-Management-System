import React, { useEffect, useState } from "react";
import Header from "../../others/Header";
import TaskListNumbers from "../../others/TaskListNumbers";
import TaskList from "../../TaskList/TaskList";

const EmplyeeDashboard = (props) => {
  const [employeeData, setEmployeeData] = useState(props.data);

  // Auto-refresh employee data from localStorage
  useEffect(() => {
    // Initial set
    setEmployeeData(props.data);

    // Set up interval to check for updates
    const interval = setInterval(() => {
      const employees = JSON.parse(localStorage.getItem("employees"));
      if (employees && props.data?.email) {
        const updatedEmployee = employees.find(
          (emp) => emp.email === props.data.email
        );
        if (updatedEmployee) {
          setEmployeeData(updatedEmployee);
        }
      }
    }, 1000); // Check every 1 second

    return () => clearInterval(interval);
  }, [props.data]);

  if (!employeeData) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#1c1c1c]">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-5 bg-[#1c1c1c] h-screen overflow-hidden">
      <Header changeUser={props.changeUser} data={employeeData} />
      <TaskListNumbers data={employeeData} />
      <TaskList data={employeeData} />
    </div>
  );
};

export default EmplyeeDashboard;
