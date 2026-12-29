import React, { useMemo, useState } from "react";
import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import OfferDetailsDialog from "../common/OfferDetailsDialog";
import ScrapedOfferCard from "../common/ScrapedOfferCard";
import useFetch from "../../hooks/useFetch";
import { getScrapedOffers } from "../../services/offerCandidateService";
import { isInRange } from "../../utils/dates";

const PAGE_SIZE = 10;

const contains = (value, search) =>
  (value || "").toLowerCase().includes(search.trim().toLowerCase());

const CandidateOfferList = () => {
  const { data: offers, loading, error, reload } = useFetch(getScrapedOffers);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [day, setDay] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);

  // Most recent first; offers without a date go last.
  const sorted = useMemo(
    () =>
      [...offers].sort(
        (a, b) => new Date(b.publication_date || 0) - new Date(a.publication_date || 0)
      ),
    [offers]
  );
  const filtered = useMemo(
    () =>
      sorted.filter(
        (o) =>
          contains(o.job_title, title) &&
          contains(o.company_name, company) &&
          contains(o.country_name, country) &&
          isInRange(o.publication_date, day, day)
      ),
    [sorted, title, company, country, day]
  );

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Job Offers
      </Typography>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} mb={3}>
        <TextField label="Job title" size="small" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextField label="Company" size="small" value={company} onChange={(e) => setCompany(e.target.value)} />
        <TextField label="Country" size="small" value={country} onChange={(e) => setCountry(e.target.value)} />
        <DateField label="Published on" value={day} onChange={setDay} />
      </Stack>

      <DataState loading={loading} error={error} onRetry={reload}>
        <Typography variant="body2" color="text.secondary" mb={2}>
          {filtered.length.toLocaleString()} offers found
        </Typography>
        <Stack spacing={2}>
          {filtered.slice(0, visibleCount).map((offer) => (
            <ScrapedOfferCard
              key={offer.offre_id}
              offer={offer}
              onClick={() => setSelected(offer)}
            />
          ))}
        </Stack>
        {visibleCount < filtered.length && (
          <Box textAlign="center" mt={3}>
            <Button variant="outlined" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
              Show More
            </Button>
          </Box>
        )}
      </DataState>
      <OfferDetailsDialog offer={selected} onClose={() => setSelected(null)} />
    </Paper>
  );
};

export default CandidateOfferList;
