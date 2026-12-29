import React, { useState } from "react";
import {
  Alert, Button, Card, CardActions, CardContent, Grid, Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ConfirmDialog from "./ConfirmDialog";
import EditJobDialog from "./EditJobDialog";
import OfferDetailsDialog from "./OfferDetailsDialog";
import { errorMessage } from "../../services/api";
import jobService from "../../services/jobService";
import { formatDate } from "../../utils/dates";

// Published offers with view, edit and delete actions.
const JobManager = ({ jobs, onChanged, hideCompany = false }) => {
  const [viewed, setViewed] = useState(null);
  const [edited, setEdited] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    const { _id } = toDelete;
    setToDelete(null);
    setError("");
    try {
      await jobService.deleteJob(_id);
      onChanged();
    } catch (err) {
      setError(errorMessage(err, "Unable to delete the offer."));
    }
  };

  return (
    <>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {jobs.length === 0 && (
        <Typography variant="body2" color="text.secondary">No offers to display.</Typography>
      )}
      <Grid container spacing={2}>
        {jobs.map((job) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={job._id}>
            <Card
              variant="outlined"
              sx={{ height: "100%", display: "flex", flexDirection: "column", borderRadius: 2 }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h3">{job.job_title}</Typography>
                {!hideCompany && (
                  <Typography color="text.secondary">{job.company_name}</Typography>
                )}
                <Typography variant="body2" mt={1}>
                  <strong>Sector:</strong> {job.sector || "—"}
                </Typography>
                <Typography variant="body2">
                  <strong>Location:</strong> {job.location || "—"}
                </Typography>
                <Typography variant="body2">
                  <strong>Contract:</strong> {job.contract_type || "—"}
                </Typography>
                <Typography variant="body2">
                  <strong>Salary:</strong> {job.salary || "—"}
                </Typography>
                <Typography variant="body2">
                  <strong>Published on:</strong> {formatDate(job.publication_date)}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" startIcon={<VisibilityIcon />} onClick={() => setViewed(job)}>
                  View
                </Button>
                <Button size="small" startIcon={<EditIcon />} onClick={() => setEdited(job)}>
                  Edit
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => setToDelete(job)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <OfferDetailsDialog offer={viewed} onClose={() => setViewed(null)} />
      {edited && (
        <EditJobDialog
          key={edited._id}
          job={edited}
          hideCompany={hideCompany}
          onClose={() => setEdited(null)}
          onSaved={() => {
            setEdited(null);
            onChanged();
          }}
        />
      )}
      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this offer?"
        message={`"${toDelete?.job_title}" will be permanently deleted.`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default JobManager;
