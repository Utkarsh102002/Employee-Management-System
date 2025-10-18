import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmplyeeDashboard from "./components/Dashboard/EmplyeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

function App() {
  const [user, setUser] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem("loggedInUser");
    if (loggedInUserStr) {
      const userData = JSON.parse(loggedInUserStr);
      if (userData && userData.role) {
        setUser({ role: userData.role });

        // If employee, get fresh data from localStorage
        if (userData.role === "employee") {
          const employees = JSON.parse(localStorage.getItem("employees"));
          const currentEmployee = employees?.find(
            (emp) => emp.email === userData.email
          );
          setLoggedInUser(currentEmployee || userData);
        } else {
          setLoggedInUser(userData);
        }
      }
    }
  }, []);

  const handleLogin = (email, password) => {
    // Check for admin login
    if (authData && authData.admin) {
      const admin = authData.admin.find(
        (a) => email === a.email && password === a.password
      );

      if (admin) {
        const adminData = { role: "admin", ...admin };
        setUser({ role: "admin" });
        setLoggedInUser(adminData);
        localStorage.setItem("loggedInUser", JSON.stringify(adminData));
        return;
      }
    }

    // Check for employee login
    if (authData && authData.employees) {
      const employee = authData.employees.find(
        (e) => email === e.email && password === e.password
      );

      if (employee) {
        const employeeData = { role: "employee", ...employee };
        setUser({ role: "employee" });
        setLoggedInUser(employee); // Pass employee object, not employeeData
        localStorage.setItem("loggedInUser", JSON.stringify(employeeData));
        return;
      }
    }

    alert("Invalid Credential");
  };

  return (
    <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user.role === "admin" ? (
        <AdminDashboard changeUser={setUser} data={loggedInUser} />
      ) : (
        <EmplyeeDashboard changeUser={setUser} data={loggedInUser} />
      )}
    </>
  );
}

export default App;
