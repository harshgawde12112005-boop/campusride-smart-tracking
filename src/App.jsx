import React, { useState } from "react";
import Login from "./components/login/Login.jsx";
import StudentDashboard from "./components/student/StudentDashboard.jsx";
import AdminDashboard from "./components/admin/AdminDashboard.jsx";
import { Dashboard as DriverDashboard } from "./components/driver/DriverDashboard.jsx";

const defaultAdminUser = {
  name: "Admin",
  email: "admin@cdgi.edu.in",
  role: "admin",
  department: "CDGI Admin",
  avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
};

const defaultStudentUser = {
  name: "Harsh Gawde",
  email: "student@cdgi.edu.in",
  role: "student",
  department: "AI & DS | 3rd Year",
  avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80"
};

const defaultDriverUser = {
  name: "MR. SUMIT",
  email: "driver@cdgi.edu.in",
  role: "driver",
  busNumber: "Bus #1",
  route: "Route 1",
  phone: "+91 9826014120",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
};

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      // Allow instant URL access: ?view=admin, ?view=student, or ?view=driver
      const params = new URLSearchParams(window.location.search);
      const view = params.get("view");
      if (view === "admin") return defaultAdminUser;
      if (view === "student") return defaultStudentUser;
      if (view === "driver") return defaultDriverUser;

      const saved = sessionStorage.getItem("cdgi_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLoginSuccess = (userProfile) => {
    setCurrentUser(userProfile);
    try {
      sessionStorage.setItem("cdgi_current_user", JSON.stringify(userProfile));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      sessionStorage.removeItem("cdgi_current_user");
      // Clear URL params if any
      if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchToStudent = () => {
    setCurrentUser(defaultStudentUser);
    try {
      sessionStorage.setItem("cdgi_current_user", JSON.stringify(defaultStudentUser));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchToAdmin = () => {
    setCurrentUser(defaultAdminUser);
    try {
      sessionStorage.setItem("cdgi_current_user", JSON.stringify(defaultAdminUser));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchToDriver = () => {
    setCurrentUser(defaultDriverUser);
    try {
      sessionStorage.setItem("cdgi_current_user", JSON.stringify(defaultDriverUser));
    } catch (e) {
      console.error(e);
    }
  };

  // 1. Not Logged In -> Render Clean Login Screen
  if (!currentUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // 2. Admin Role -> Render Full Admin Dashboard
  if (currentUser.role === "admin") {
    return (
      <AdminDashboard 
        user={currentUser} 
        onLogout={handleLogout} 
        onSwitchToStudent={handleSwitchToStudent} 
      />
    );
  }

  // 3. Driver Role -> Render Driver Transit Portal
  if (currentUser.role === "driver") {
    return (
      <DriverDashboard 
        user={currentUser} 
        onLogout={handleLogout} 
        onSwitchToStudent={handleSwitchToStudent}
        onSwitchToAdmin={handleSwitchToAdmin}
      />
    );
  }

  // 4. Student Role (Default) -> Render Student Dashboard
  return (
    <StudentDashboard 
      user={currentUser} 
      onLogout={handleLogout} 
      onSwitchToAdmin={handleSwitchToAdmin} 
    />
  );
}
