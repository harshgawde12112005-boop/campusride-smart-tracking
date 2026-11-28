import React from "react";
import Login from "./components/login/login.jsx";

function App() {
  const handleLogin = (user) => {
    console.log("Login successful:", user);
  };

  return (
    <Login onLoginSuccess={handleLogin} />
  );
}

export default App;