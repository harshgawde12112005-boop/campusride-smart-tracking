
import React from "react";
import StudentDashboard from "./components/student/StudentDashboard";

function App() {
  const studentUser = {
    name: "Harsh Gawde"
  };

  const handleLogout = () => {
    console.log("Student logged out");
  };

  const handleSwitchToAdmin = () => {
    console.log("Switching to Admin Dashboard");
  };

  return (
    <StudentDashboard
      user={studentUser}
      onLogout={handleLogout}
      onSwitchToAdmin={handleSwitchToAdmin}
    />
  );
}

export default App;
