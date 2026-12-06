import React, { useState } from "react";
import AdminDashboard from "./components/admin/AdminDashboard";
import DriverDashboard from "./components/driver/DriverDashboard";
import Login from "./components/login/login";
import StudentDashboard from "./components/student/StudentDashboard";

const usersByRole = {
  student: {
    name: "Harsh Gawde",
    email: "harsh_gawde@cdgi.edu.in",
    role: "student",
    branch: "AI & DS",
    year: "3rd Year",
    preferredStop: "CDGI Main Gate",
  },
  admin: {
    name: "CDGI Administrator",
    email: "admin@cdgi.edu.in",
    role: "admin",
    department: "CDGI Fleet Control",
  },
  driver: {
    name: "MR. SUMIT",
    email: "driver@cdgi.edu.in",
    role: "driver",
    busNumber: "Bus #1",
    route: "Route 1",
    phone: "+91 9826014120",
  },
};

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  const handleSwitchRole = (role) => {
    setUser(usersByRole[role]);
  };

  if (!user) {
    return <Login onLoginSuccess={setUser} />;
  }

  const dashboardProps = {
    user,
    onLogout: handleLogout,
    onSwitchToAdmin: () => handleSwitchRole("admin"),
    onSwitchToDriver: () => handleSwitchRole("driver"),
    onSwitchToStudent: () => handleSwitchRole("student"),
  };

  if (user.role === "admin") {
    return <AdminDashboard {...dashboardProps} />;
  }

  if (user.role === "driver") {
    return <DriverDashboard {...dashboardProps} />;
  }

  return <StudentDashboard {...dashboardProps} />;
}

export default App;
