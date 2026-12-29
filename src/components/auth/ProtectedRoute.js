import React from "react";
import { Navigate } from "react-router-dom";
import { dashboardPath, getUser } from "../../services/session";

const ProtectedRoute = ({ roles, children }) => {
  const user = getUser();
  if (!user) return <Navigate to="/" replace />;
  if (!roles.includes(user.role)) {
    return <Navigate to={dashboardPath(user.role)} replace />;
  }
  return children;
};

export default ProtectedRoute;
