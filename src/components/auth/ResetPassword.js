import React, { useState } from "react";
import { Box, Button, Stack, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { errorMessage } from "../../services/api";
import { resetPassword } from "../../services/authService";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword !== confirm) {
      setError("Passwords don't match.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await resetPassword(token, newPassword);
      setSuccess(data.message);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(errorMessage(err, "Reset failed."));
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset Your Password" error={error} success={success}>
      <Box component="form" onSubmit={handleReset}>
        <Stack spacing={2}>
          <TextField
            label="New Password"
            type="password"
            autoComplete="new-password"
            helperText="At least 8 characters"
            slotProps={{ htmlInput: { minLength: 8 } }}
            required
            fullWidth
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <TextField
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            required
            fullWidth
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth disabled={loading}>
            Confirm Reset
          </Button>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default ResetPassword;
