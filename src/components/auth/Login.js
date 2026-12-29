import React, { useEffect, useState } from "react";
import { Box, Button, CircularProgress, Link, Stack, TextField } from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate, useParams } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { errorMessage } from "../../services/api";
import { login } from "../../services/authService";
import { dashboardPath, saveSession } from "../../services/session";

const ROLES = ["candidate", "company", "expert", "admin"];
const ROLE_NAMES = {
  candidate: "a candidate",
  company: "a company",
  expert: "an expert",
  admin: "an administrator",
};
const SELF_SIGNUP_ROLES = ["candidate", "company"];

const Login = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = `Login - ${role} | RecruScore`;
  }, [role]);

  if (!ROLES.includes(role)) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await login({ email, password, role });
      saveSession(data);
      navigate(dashboardPath(data.user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Login failed. Is the server running?"));
      setLoading(false);
    }
  };

  return (
    <AuthLayout title={`Log in as ${ROLE_NAMES[role]}`} error={error}>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label={role === "company" ? "Company email" : "Email"}
            type="email"
            autoComplete="email"
            required
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            required
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
            {loading ? <CircularProgress size={24} color="inherit" /> : "Log in"}
          </Button>
          <Stack direction="row" justifyContent="space-between" flexWrap="wrap" gap={1}>
            {SELF_SIGNUP_ROLES.includes(role) && (
              <Link component={RouterLink} to={`/signup/${role}`} variant="body2">
                Don't have an account? Sign up
              </Link>
            )}
            <Link component={RouterLink} to="/forgot-password" variant="body2">
              Forgot your password?
            </Link>
          </Stack>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default Login;
