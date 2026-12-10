import React, { useEffect, useState } from "react";

import Login from "./components/login/login";
import StudentDashboard from "./components/student/StudentDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import DriverDashboard from "./components/driver/DriverDashboard";
import { apiFetch, setAuthToken } from "./utils/apiClient";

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

const VALID_TABS = {
  student: ["Dashboard", "Live Tracking", "My Routes", "Notifications", "Settings"],
  admin: ["dashboard", "tracking", "routes", "buses", "stops", "students", "notifications", "reports", "settings"],
  driver: ["dashboard", "stops", "inspection", "alerts", "settings"],
};

function getDefaultTab(role) {
  return role === "admin" || role === "driver" ? "dashboard" : "Dashboard";
}

function normalizeTab(role, candidate) {
  const allowed = VALID_TABS[role] || VALID_TABS.student;
  return allowed.includes(candidate) ? candidate : getDefaultTab(role);
}

function buildHash(role, tab) {
  if (!role) return "#/login";
  return `#/${role}/${encodeURIComponent(normalizeTab(role, tab))}`;
}

function parseHash() {
  const raw = window.location.hash || "";
  if (!raw || raw === "#/login") return { view: "login", role: null, tab: null };
  const cleaned = raw.replace(/^#\/?/, "");
  const [rolePart, tabPart] = cleaned.split("/");
  if (!VALID_TABS[rolePart]) return { view: "portal", role: null, tab: null };
  const decodedTab = tabPart ? decodeURIComponent(tabPart) : getDefaultTab(rolePart);
  return {
    view: "portal",
    role: rolePart,
    tab: normalizeTab(rolePart, decodedTab),
  };
}

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveStoredUser(profile) {
  try {
    if (profile) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    return;
  }
}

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
  const [user, setUser] = useState(readStoredUser);
  const [activeTab, setActiveTab] = useState(() => {
    const stored = readStoredUser();
    if (!stored) return "Dashboard";
    const parsed = parseHash();
    if (parsed.role === stored.role && parsed.tab) {
      return parsed.tab;
    }
    return getDefaultTab(stored.role);
  });

  useEffect(() => {
    const initialRole = user?.role || null;
    const initialTab = initialRole ? normalizeTab(initialRole, activeTab) : null;
    const initialState = user
      ? { view: "portal", user, tab: initialTab }
      : { view: "login", user: null, tab: null };

    window.history.replaceState(
      initialState,
      "",
      window.location.pathname + window.location.search + buildHash(initialRole, initialTab)
    );

    const handlePopState = (event) => {
      const state = event.state;
      if (state && state.view === "login") {
        setUser(null);
        saveStoredUser(null);
        return;
      }

      if (state && state.view === "portal" && state.user) {
        const nextTab = normalizeTab(state.user.role, state.tab);
        setUser(state.user);
        setActiveTab(nextTab);
        saveStoredUser(state.user);
        return;
      }

      const parsed = parseHash();
      if (parsed.view === "login") {
        setUser(null);
        saveStoredUser(null);
        return;
      }

      const stored = readStoredUser();
      const targetUser = stored || (parsed.role ? DEFAULT_PROFILES[parsed.role] : null);
      if (targetUser) {
        const targetRole = parsed.role || targetUser.role;
        const resolvedUser = targetUser.role === targetRole ? targetUser : DEFAULT_PROFILES[targetRole];
        const nextTab = normalizeTab(resolvedUser.role, parsed.tab);
        setUser(resolvedUser);
        setActiveTab(nextTab);
        saveStoredUser(resolvedUser);
      } else {
        setUser(null);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const pushPortalState = (profile, tab) => {
    const nextTab = normalizeTab(profile.role, tab);
    setUser(profile);
    setActiveTab(nextTab);
    saveStoredUser(profile);
    window.history.pushState(
      { view: "portal", user: profile, tab: nextTab },
      "",
      window.location.pathname + window.location.search + buildHash(profile.role, nextTab)
    );
  };

  const handleLogin = (profile) => {
    pushPortalState(profile, getDefaultTab(profile.role));
  };

  const handleLogout = () => {
    apiFetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    setAuthToken("");
    setUser(null);
    saveStoredUser(null);
    window.history.pushState(
      { view: "login", user: null, tab: null },
      "",
      window.location.pathname + window.location.search + "#/login"
    );
  };

  const handleUpdateUser = (updatedProfile) => {
    setUser(updatedProfile);
    saveStoredUser(updatedProfile);
    window.history.replaceState(
      { view: "portal", user: updatedProfile, tab: activeTab },
      "",
      window.location.pathname + window.location.search + buildHash(updatedProfile.role, activeTab)
    );
  };

  const switchRole = (role) => {
    pushPortalState(DEFAULT_PROFILES[role], getDefaultTab(role));
  };

  const handleTabChange = (nextTab) => {
    if (!user) return;
    const normalized = normalizeTab(user.role, nextTab);
    if (normalized === activeTab) return;
    setActiveTab(normalized);
    window.history.pushState(
      { view: "portal", user, tab: normalized },
      "",
      window.location.pathname + window.location.search + buildHash(user.role, normalized)
    );
  };

  if (!user) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  if (user.role === "admin") {
    return (
      <AdminDashboard
        user={user}
        currentTab={normalizeTab("admin", activeTab)}
        onTabChange={handleTabChange}
        onLogout={handleLogout}
        onUpdateUser={handleUpdateUser}
        onSwitchToStudent={() => switchRole("student")}
        onSwitchToDriver={() => switchRole("driver")}
      />
    );
  }

  if (user.role === "driver") {
    return (
      <DriverDashboard
        user={user}
        currentTab={normalizeTab("driver", activeTab)}
        onTabChange={handleTabChange}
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
      currentPage={normalizeTab("student", activeTab)}
      onPageChange={handleTabChange}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      onSwitchToAdmin={() => switchRole("admin")}
      onSwitchToDriver={() => switchRole("driver")}
    />
  );
}

export default App;
