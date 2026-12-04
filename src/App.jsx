import React, { useState } from "react";
import Login from "./components/login/login.jsx";
import StudentDashboard from "./components/student/StudentDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import DriverDashboard from "./components/driver/DriverDashboard";

const STORAGE_KEY = "campusride_user";

const DEFAULT_PROFILES = {
  student: {
    name: "Harsh Gawde",
    email: "harsh_gawde@cdgi.edu.in",
    role: "student",
    branch: "AI & DS",
    year: "3rd Year",
    preferredStop: "CDGI Main Gate",
    avatarUrl:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
  },
  admin: {
    name: "CDGI Administrator",
    email: "admin@cdgi.edu.in",
    role: "admin",
    department: "CDGI Fleet Control",
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
  },
  driver: {
    name: "MR. SUMIT",
    email: "driver@cdgi.edu.in",
    role: "driver",
    busNumber: "Bus #1",
    route: "Route 1",
    phone: "+91 9826014120",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
};

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(readStoredUser);

  const persistUser = (profile) => {
    setUser(profile);
    try {
      if (profile) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      return;
    }
  };

  const handleLogin = (profile) => {
    persistUser(profile);
  };

  const handleLogout = () => {
    persistUser(null);
  };

  const handleUpdateUser = (updatedProfile) => {
    persistUser(updatedProfile);
  };

  const switchRole = (role) => {
    persistUser(DEFAULT_PROFILES[role]);
  };

  if (!user) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  if (user.role === "admin") {
    return (
      <AdminDashboard
        user={user}
        onLogout={handleLogout}
        onUpdateUser={handleUpdateUser}
        onSwitchToStudent={() => switchRole("student")}
      />
    );
  }

  if (user.role === "driver") {
    return (
      <DriverDashboard
        user={user}
        onLogout={handleLogout}
        onUpdateUser={handleUpdateUser}
        onSwitchToStudent={() => switchRole("student")}
        onSwitchToAdmin={() => switchRole("admin")}
      />
    );
  }

  return (
    <StudentDashboard
      user={user}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      onSwitchToAdmin={() => switchRole("admin")}
    />
  );
}

export default App;
