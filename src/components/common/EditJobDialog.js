import React, { useState } from "react";
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle,
} from "@mui/material";
import JobFormFields from "./JobFormFields";
import { errorMessage } from "../../services/api";
import jobService from "../../services/jobService";
import { toFormValues } from "../../utils/jobFields";

// Mount with key={job._id} so the form starts from the selected offer.
const EditJobDialog = ({ job, hideCompany, onClose, onSaved }) => {
  const [values, setValues] = useState(toFormValues(job));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await jobService.updateJob(job._id, values);
      onSaved();
    } catch (err) {
      setError(errorMessage(err, "Unable to save the offer."));
      setSaving(false);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="md">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>Edit Offer</DialogTitle>
        <DialogContent dividers>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <JobFormFields values={values} onChange={setValues} hideCompany={hideCompany} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EditJobDialog;
