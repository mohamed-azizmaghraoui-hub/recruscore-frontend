import React, { useState } from "react";
import {
  Grid, Paper, Stack, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import ChartCard from "../common/ChartCard";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import ScrapedOfferCharts from "../common/ScrapedOfferCharts";
import useFetch from "../../hooks/useFetch";
import jobService from "../../services/jobService";
import { getScrapedOffers } from "../../services/offerCandidateService";
import { categoryData, countTop, timelineData } from "../../utils/charts";
import { isInRange } from "../../utils/dates";

const getPublishedOffers = () => jobService.getAllJobs();

const PublishedOfferCharts = ({ offers }) => (
  <Grid container spacing={2}>
    <ChartCard
      title="Offers by Country"
      type="bar"
      data={categoryData(countTop(offers, (o) => o.country), "Offers")}
    />
    <ChartCard
      title="Offers by Company"
      type="bar"
      data={categoryData(countTop(offers, (o) => o.company_name), "Offers")}
    />
    <ChartCard
      title="Offers Over Time"
      type="line"
      data={timelineData(offers, (o) => o.publication_date, "Offers")}
    />
  </Grid>
);

const OfferCharts = ({ request, charts: Charts }) => {
  const { data: offers, loading, error, reload } = useFetch(request);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  return (
    <>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
        <DateField label="Start Date" value={start} onChange={setStart} />
        <DateField label="End Date" value={end} onChange={setEnd} />
      </Stack>
      <DataState loading={loading} error={error} onRetry={reload}>
        <Charts offers={offers.filter((o) => isInRange(o.publication_date, start, end))} />
      </DataState>
    </>
  );
};

const OfferAnalytics = () => {
  const [mode, setMode] = useState("published");

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        {mode === "published" ? "Published Offers Analysis" : "Scraped Offers Analysis"}
      </Typography>
      <ToggleButtonGroup
        color="primary"
        value={mode}
        exclusive
        onChange={(e, newMode) => newMode && setMode(newMode)}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="published">Published Offers</ToggleButton>
        <ToggleButton value="scraped">Scraped Offers</ToggleButton>
      </ToggleButtonGroup>
      {mode === "published" ? (
        <OfferCharts key="published" request={getPublishedOffers} charts={PublishedOfferCharts} />
      ) : (
        <OfferCharts key="scraped" request={getScrapedOffers} charts={ScrapedOfferCharts} />
      )}
    </Paper>
  );
};

export default OfferAnalytics;
