import React, { useMemo, useState } from "react";
import { Paper, Stack, TextField, Typography } from "@mui/material";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import ScrapedOfferCharts from "../common/ScrapedOfferCharts";
import useFetch from "../../hooks/useFetch";
import { getScrapedOffers } from "../../services/offerCandidateService";
import { isInRange } from "../../utils/dates";

const contains = (value, search) =>
  (value || "").toLowerCase().includes(search.trim().toLowerCase());

const CandidateOfferAnalytics = () => {
  const { data: offers, loading, error, reload } = useFetch(getScrapedOffers);
  const [country, setCountry] = useState("");
  const [sector, setSector] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const filtered = useMemo(
    () =>
      offers.filter(
        (o) =>
          contains(o.country_name, country) &&
          contains(o.sector, sector) &&
          isInRange(o.publication_date, start, end)
      ),
    [offers, country, sector, start, end]
  );

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Job Market Analytics
      </Typography>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} mb={3}>
        <TextField label="Country" size="small" value={country} onChange={(e) => setCountry(e.target.value)} />
        <TextField label="Sector" size="small" value={sector} onChange={(e) => setSector(e.target.value)} />
        <DateField label="Start Date" value={start} onChange={setStart} />
        <DateField label="End Date" value={end} onChange={setEnd} />
      </Stack>
      <DataState loading={loading} error={error} onRetry={reload}>
        <ScrapedOfferCharts offers={filtered} />
      </DataState>
    </Paper>
  );
};

export default CandidateOfferAnalytics;
