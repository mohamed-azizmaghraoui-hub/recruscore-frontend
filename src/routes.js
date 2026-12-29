import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import AdminDashboard from "./components/admin/AdminDashboard";
import ForgotPassword from "./components/auth/ForgotPassword";
import Login from "./components/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import ResetPassword from "./components/auth/ResetPassword";
import Signup from "./components/auth/Signup";
import CandidateDashboard from "./components/pages/CandidateDashboard";
import CompanyDashboard from "./components/pages/CompanyDashboard";
import Home from "./components/pages/Home";

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login/:role" element={<Login />} />
      <Route path="/signup/:role" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route
        path="/dashboard/company"
        element={
          <ProtectedRoute roles={["company"]}>
            <CompanyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/candidate"
        element={
          <ProtectedRoute roles={["candidate", "expert"]}>
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Router>
);

export default AppRoutes;
