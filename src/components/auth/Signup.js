import React, { useEffect, useState } from "react";
import { Box, Button, Link, Stack } from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate, useParams } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import UserFormFields, { EMPTY_USER } from "../common/UserFormFields";
import { errorMessage } from "../../services/api";
import { signup } from "../../services/authService";

const Signup = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(EMPTY_USER);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = `Sign Up - ${role} | RecruScore`;
  }, [role]);

  if (!["candidate", "company"].includes(role)) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup({ ...formData, role });
      setSuccess("Account created successfully. Redirecting to login...");
      setTimeout(() => navigate(`/login/${role}`), 1500);
    } catch (err) {
      setError(errorMessage(err, "Signup failed."));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={role === "company" ? "Create a company account" : "Create a candidate account"}
      error={error}
      success={success}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <UserFormFields
            values={formData}
            onChange={setFormData}
            isCompany={role === "company"}
          />
          <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
            Create account
          </Button>
          <Link component={RouterLink} to={`/login/${role}`} variant="body2" textAlign="center">
            Already have an account? Log in
          </Link>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default Signup;
