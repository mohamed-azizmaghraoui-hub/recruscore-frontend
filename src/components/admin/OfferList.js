import React, { useState } from "react";
import { Paper, Stack, TextField, Typography } from "@mui/material";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import JobManager from "../common/JobManager";
import useFetch from "../../hooks/useFetch";
import jobService from "../../services/jobService";
import { isInRange } from "../../utils/dates";

const getOffers = () => jobService.getAllJobs();

const OfferList = () => {
  const { data: jobs, loading, error, reload } = useFetch(getOffers);
  const [company, setCompany] = useState("");
  const [day, setDay] = useState("");

  const filtered = jobs.filter(
    (job) =>
      (job.company_name || "").toLowerCase().includes(company.trim().toLowerCase()) &&
      isInRange(job.publication_date, day, day)
  );

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Job Offers
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
        <TextField
          size="small"
          label="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <DateField label="Published on" value={day} onChange={setDay} />
      </Stack>
      <DataState loading={loading} error={error} onRetry={reload}>
        <JobManager jobs={filtered} onChanged={reload} />
      </DataState>
    </Paper>
  );
};

export default OfferList;
