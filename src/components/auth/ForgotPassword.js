import React, { useState } from "react";
import { Box, Button, CircularProgress, Stack, TextField } from "@mui/material";
import AuthLayout from "./AuthLayout";
import { errorMessage } from "../../services/api";
import { forgotPassword } from "../../services/authService";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const { data } = await forgotPassword(email);
      setSuccess(data.message);
    } catch (err) {
      setError(errorMessage(err, "Something went wrong."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset your password" error={error} success={success}>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            required
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
            {loading ? <CircularProgress size={24} color="inherit" /> : "Send reset link"}
          </Button>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default ForgotPassword;
