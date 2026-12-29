import React from "react";
import { TextField } from "@mui/material";

export const EMPTY_USER = {
  name: "",
  phoneNumber: "",
  email: "",
  country: "",
  password: "",
};

const UserFormFields = ({ values, onChange, isCompany }) => {
  const prefix = isCompany ? "Company " : "";
  const fields = [
    { name: "name", label: isCompany ? "Company Name" : "Full Name" },
    { name: "phoneNumber", label: `${prefix}Phone Number`, type: "tel" },
    { name: "email", label: `${prefix}Email`, type: "email" },
    { name: "country", label: "Country" },
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: "new-password",
      helperText: "At least 8 characters",
      slotProps: { htmlInput: { minLength: 8 } },
    },
  ];

  return fields.map((field) => (
    <TextField
      key={field.name}
      {...field}
      value={values[field.name]}
      onChange={(e) => onChange({ ...values, [field.name]: e.target.value })}
      required
      fullWidth
    />
  ));
};

export default UserFormFields;
