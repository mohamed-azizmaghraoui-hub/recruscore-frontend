import React, { useEffect, useState } from "react";
import { Button, Paper, Stack, Typography } from "@mui/material";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import sampleSize from "lodash/sampleSize";
import DataState from "../common/DataState";
import OfferDetailsDialog from "../common/OfferDetailsDialog";
import ScrapedOfferCard from "../common/ScrapedOfferCard";
import useFetch from "../../hooks/useFetch";
import { getScrapedOffers } from "../../services/offerCandidateService";

const SAMPLE_SIZE = 10;

// Random selection among the offers already collected in the data warehouse.
const ScrappingNewJobsCandidate = () => {
  const { data: offers, loading, error, reload } = useFetch(getScrapedOffers);
  const [sample, setSample] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSample(sampleSize(offers, SAMPLE_SIZE));
  }, [offers]);

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" component="h2" fontWeight="bold">
          Discover Offers
        </Typography>
        <Button
          variant="contained"
          startIcon={<ShuffleIcon />}
          disabled={offers.length === 0}
          onClick={() => setSample(sampleSize(offers, SAMPLE_SIZE))}
        >
          Show others
        </Button>
      </Stack>
      <DataState loading={loading} error={error} onRetry={reload}>
        <Stack spacing={2}>
          {sample.map((offer) => (
            <ScrapedOfferCard
              key={offer.offre_id}
              offer={offer}
              onClick={() => setSelected(offer)}
            />
          ))}
        </Stack>
      </DataState>
      <OfferDetailsDialog offer={selected} onClose={() => setSelected(null)} />
    </Paper>
  );
};

export default ScrappingNewJobsCandidate;
