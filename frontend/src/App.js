import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./components/pages/Landing";
import LoginPage from "./components/pages/LoginPage";
import Dashboard from "./components/pages/ISD-Super-Admin/Dashboard";
import History from "./components/pages/History" ;
import Settings from './components/pages/Settings' ;
import EmployeeDashboard from "./components/pages/Employee-Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/pages/Admin-Dashboard/AdminDashboard";

const PrivateRoute = ({ children }) =>
  localStorage.getItem("auth") === "true" ? children : <Navigate to="/login" replace />;

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/employee-dashboard" element={<PrivateRoute><EmployeeDashboard /></PrivateRoute>} />
        <Route path="/admin-dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
    </Router>
  );
}
