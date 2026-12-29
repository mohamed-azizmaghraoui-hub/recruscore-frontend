import React from "react";
import { MenuItem, TextField } from "@mui/material";

const RoleFilter = ({ value, onChange }) => (
  <TextField
    select
    size="small"
    label="Role"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    sx={{ minWidth: 140 }}
  >
    <MenuItem value="">All</MenuItem>
    <MenuItem value="admin">Admin</MenuItem>
    <MenuItem value="company">Company</MenuItem>
    <MenuItem value="candidate">Candidate</MenuItem>
    <MenuItem value="expert">Expert</MenuItem>
  </TextField>
);

export default RoleFilter;
