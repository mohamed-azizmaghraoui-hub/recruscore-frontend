import React, { useCallback, useState } from "react";
import { Alert, Box, Button, Grid, Paper, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ViewListIcon from "@mui/icons-material/ViewList";
import ChartCard from "../common/ChartCard";
import DataState from "../common/DataState";
import JobFormFields from "../common/JobFormFields";
import JobManager from "../common/JobManager";
import DashboardLayout from "../layouts/DashboardLayout";
import useFetch from "../../hooks/useFetch";
import { errorMessage } from "../../services/api";
import jobService from "../../services/jobService";
import { getUser } from "../../services/session";
import { categoryData, countTop, timelineData } from "../../utils/charts";
import { toFormValues } from "../../utils/jobFields";

const useCompanyJobs = () => {
  const companyName = getUser()?.name;
  return useFetch(
    useCallback(() => jobService.getAllJobs({ company_name: companyName }), [companyName])
  );
};

const CompanyJobs = () => {
  const { data: jobs, loading, error, reload } = useCompanyJobs();
  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Published Jobs
      </Typography>
      <DataState loading={loading} error={error} onRetry={reload}>
        <JobManager jobs={jobs} onChanged={reload} hideCompany />
      </DataState>
    </Paper>
  );
};

const AddJob = () => {
  const emptyForm = () => toFormValues({ company_name: getUser()?.name });
  const [values, setValues] = useState(emptyForm);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await jobService.createJob(values);
      setStatus({ severity: "success", text: "Job published successfully." });
      setValues(emptyForm());
    } catch (err) {
      setStatus({ severity: "error", text: errorMessage(err, "Unable to publish the job.") });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Add a New Job
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <JobFormFields values={values} onChange={setValues} hideCompany />
        <Button type="submit" variant="contained" disabled={saving} sx={{ mt: 3 }}>
          {saving ? "Submitting..." : "Submit"}
        </Button>
      </Box>
      {status && <Alert severity={status.severity} sx={{ mt: 2 }}>{status.text}</Alert>}
    </Paper>
  );
};

const CompanyAnalytics = () => {
  const { data: jobs, loading, error, reload } = useCompanyJobs();
  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Offer Analytics
      </Typography>
      <DataState loading={loading} error={error} onRetry={reload}>
        <Grid container spacing={2}>
          <ChartCard
            title="Offers Over Time"
            type="line"
            size={{ xs: 12, md: 6 }}
            data={timelineData(jobs, (j) => j.publication_date, "Offers")}
          />
          <ChartCard
            title="Offers by Sector"
            type="bar"
            size={{ xs: 12, md: 6 }}
            data={categoryData(countTop(jobs, (j) => j.sector || "Other"), "Offers")}
          />
        </Grid>
      </DataState>
    </Paper>
  );
};

const SECTIONS = [
  {
    title: "Job Offers",
    items: [
      { label: "Published Jobs", icon: ViewListIcon, component: CompanyJobs },
      { label: "Add New Job", icon: AddIcon, component: AddJob },
      { label: "Offer Analytics", icon: AssessmentIcon, component: CompanyAnalytics },
    ],
  },
];

const CompanyDashboard = () => (
  <DashboardLayout title="Company Dashboard" sections={SECTIONS} />
);

export default CompanyDashboard;
