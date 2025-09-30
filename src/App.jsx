import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints/Complaints";
import SendOTP from "./components/SendOTP";
import VerifyOTP from "./components/VerifyOTP";

import "./App.css";

function App() {
  const [token, setToken] = useState(null);

  // Check for token on app load
  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");
    if (storedToken) setToken(storedToken);
  }, []);

  // PrivateRoute ensures that user is logged in
  const PrivateRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" replace />;
  };

  // PublicRoute prevents logged-in users from accessing login/register pages
  const PublicRoute = ({ children }) => {
    return !token ? children : <Navigate to="/" replace />;
  };

  // Logout function to clear token
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    setToken(null);
  };

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><Login setToken={setToken} /></PublicRoute>} />
        <Route path="/send-otp" element={<PublicRoute><SendOTP /></PublicRoute>} />
        <Route path="/verify-otp" element={<PublicRoute><VerifyOTP /></PublicRoute>} />

        {/* Private routes */}
        <Route path="/" element={<PrivateRoute><Dashboard setToken={setToken} onLogout={handleLogout} /></PrivateRoute>} />
        <Route path="/complaints" element={<PrivateRoute><Complaints /></PrivateRoute>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
