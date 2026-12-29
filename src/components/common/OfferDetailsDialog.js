import React from "react";
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography,
} from "@mui/material";
import { formatDate } from "../../utils/dates";

const text = (value) =>
  (Array.isArray(value) ? value.join(", ") : value) || "—";

const skills = (list) =>
  (list || []).map(({ name, level }) => (level ? `${name} (${level})` : name));

// Works for both published offers and offers coming from the data warehouse.
const rows = (offer) => [
  ["Title", offer.job_title],
  ["Company", offer.company_name],
  ["Location", offer.location],
  ["Country", offer.country || offer.country_name],
  ["Sector", offer.sector],
  ["Contract", offer.contract_type],
  ["Salary", offer.salary],
  ["Experience", offer.experience_years],
  ["Education", offer.education_level],
  ["Availability", offer.availability],
  offer.skills ? ["Skills", skills(offer.skills)] : ["Languages", offer.languages],
  ["Published on", formatDate(offer.publication_date)],
  ["Description", offer.description],
];

const OfferDetailsDialog = ({ offer, onClose }) => (
  <Dialog open={Boolean(offer)} onClose={onClose} fullWidth maxWidth="sm">
    <DialogTitle>Offer Details</DialogTitle>
    <DialogContent dividers>
      {offer && (
        <Stack spacing={1.5}>
          {rows(offer).map(([label, value]) => (
            <Typography key={label} sx={{ whiteSpace: "pre-line" }}>
              <strong>{label}:</strong> {text(value)}
            </Typography>
          ))}
        </Stack>
      )}
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} variant="outlined">Close</Button>
    </DialogActions>
  </Dialog>
);

export default OfferDetailsDialog;
