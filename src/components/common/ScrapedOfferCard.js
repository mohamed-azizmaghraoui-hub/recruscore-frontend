import React from "react";
import { Card, CardActionArea, Typography } from "@mui/material";
import { normalize } from "../../utils/charts";

export const cleanTitle = (title) => (title || "").replace(/\(h\/f\)/gi, "").trim();

// The location often already ends with the country name.
const place = ({ location, country_name }) => {
  const known = [location, country_name].filter(normalize);
  const [first = "", second] = known;
  return second && !first.toLowerCase().includes(second.toLowerCase())
    ? known.join(", ")
    : first;
};

const ScrapedOfferCard = ({ offer, onClick }) => {
  const details = [
    offer.company_name,
    place(offer),
    offer.contract_type,
    offer.salary,
  ].filter(normalize);

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardActionArea onClick={onClick} sx={{ px: 3, py: 2 }}>
        <Typography variant="h6" component="h3">
          {cleanTitle(offer.job_title) || "Untitled offer"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {details.join(", ")}
        </Typography>
      </CardActionArea>
    </Card>
  );
};

export default ScrapedOfferCard;
