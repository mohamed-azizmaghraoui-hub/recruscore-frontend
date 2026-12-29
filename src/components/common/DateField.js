import React from "react";
import { TextField } from "@mui/material";

const DateField = ({ label, value, onChange }) => (
  <TextField
    type="date"
    size="small"
    label={label}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    slotProps={{ inputLabel: { shrink: true } }}
    sx={{ minWidth: 165, flexShrink: 0 }}
  />
);

export default DateField;
