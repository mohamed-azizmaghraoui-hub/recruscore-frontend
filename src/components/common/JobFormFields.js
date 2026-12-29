import React from "react";
import { Grid, TextField } from "@mui/material";
import { JOB_FIELDS } from "../../utils/jobFields";

const JobFormFields = ({ values, onChange, hideCompany = false }) => (
  <Grid container spacing={2}>
    {JOB_FIELDS.filter((f) => !(hideCompany && f.name === "company_name")).map(
      ({ name, label, required, multiline }) => (
        <Grid size={{ xs: 12, sm: multiline ? 12 : 6 }} key={name}>
          <TextField
            name={name}
            label={label}
            value={values[name]}
            onChange={(e) => onChange({ ...values, [name]: e.target.value })}
            required={required}
            multiline={multiline}
            minRows={multiline ? 4 : undefined}
            fullWidth
          />
        </Grid>
      )
    )}
  </Grid>
);

export default JobFormFields;
