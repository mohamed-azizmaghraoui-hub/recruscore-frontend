import React, { useState } from "react";
import { Alert, Box, Button, Paper, Typography } from "@mui/material";
import JobFormFields from "../common/JobFormFields";
import { errorMessage } from "../../services/api";
import jobService from "../../services/jobService";
import { toFormValues } from "../../utils/jobFields";

const AddOfferForm = () => {
  const [values, setValues] = useState(toFormValues());
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await jobService.createJob(values);
      setStatus({ severity: "success", text: "Offer added successfully!" });
      setValues(toFormValues());
    } catch (err) {
      setStatus({ severity: "error", text: errorMessage(err, "Failed to add offer.") });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Add a New Offer
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <JobFormFields values={values} onChange={setValues} />
        <Button type="submit" variant="contained" disabled={saving} sx={{ mt: 3 }}>
          {saving ? "Submitting..." : "Submit Offer"}
        </Button>
      </Box>
      {status && <Alert severity={status.severity} sx={{ mt: 2 }}>{status.text}</Alert>}
    </Paper>
  );
};

export default AddOfferForm;
