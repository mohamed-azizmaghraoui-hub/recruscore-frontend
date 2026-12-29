import React from "react";
import { Grid } from "@mui/material";
import ChartCard from "./ChartCard";
import { categoryData, countTop, timelineData } from "../../utils/charts";

const top = (offers, field, limit) =>
  categoryData(countTop(offers, (o) => o[field], limit), "Offers");

const ScrapedOfferCharts = ({ offers }) => (
  <Grid container spacing={2}>
    <ChartCard
      title="Offers Over Time"
      type="line"
      data={timelineData(offers, (o) => o.publication_date, "Offers")}
    />
    <ChartCard title="Top 5 Sectors" type="bar" data={top(offers, "sector", 5)} />
    <ChartCard title="Top 5 Companies" type="bar" data={top(offers, "company_name", 5)} />
    <ChartCard title="Top 5 Contract Types" type="bar" data={top(offers, "contract_type", 5)} />
    <ChartCard title="Offers by Country" type="bar" data={top(offers, "country_name", 10)} />
    <ChartCard title="Offers by Source" type="bar" data={top(offers, "source", 10)} />
  </Grid>
);

export default ScrapedOfferCharts;
