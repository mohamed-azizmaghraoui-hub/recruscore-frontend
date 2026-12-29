import React, { useState } from "react";
import { Alert, Box, Button, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import UserFormFields, { EMPTY_USER } from "../common/UserFormFields";
import { errorMessage } from "../../services/api";
import { createUser } from "../../services/userService";

const ROLES = ["admin", "company", "candidate", "expert"];

const AddUserForm = () => {
  const [role, setRole] = useState("candidate");
  const [values, setValues] = useState(EMPTY_USER);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const { data } = await createUser({ ...values, role });
      setStatus({ severity: "success", text: data.message });
      setValues(EMPTY_USER);
    } catch (err) {
      setStatus({ severity: "error", text: errorMessage(err, "Unable to create the user.") });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, borderRadius: 3, maxWidth: 640 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Add New User
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            fullWidth
          >
            {ROLES.map((r) => (
              <MenuItem key={r} value={r}>{r}</MenuItem>
            ))}
          </TextField>
          <UserFormFields values={values} onChange={setValues} isCompany={role === "company"} />
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Submitting..." : "Add User"}
          </Button>
          {status && <Alert severity={status.severity}>{status.text}</Alert>}
        </Stack>
      </Box>
    </Paper>
  );
};

export default AddUserForm;
