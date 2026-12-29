import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { Bar, Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import { chartOptions } from "../../utils/charts";
import theme from "../../theme";

ChartJS.defaults.font.family = theme.typography.fontFamily;
ChartJS.defaults.font.size = 13;
ChartJS.defaults.color = theme.palette.text.secondary;

const CHARTS = { bar: Bar, line: Line };

const ChartCard = ({ title, type, data, size = { xs: 12, md: 6 } }) => {
  const Chart = CHARTS[type];
  const { labels, datasets } = data;
  const summary = labels.map((label, i) => `${label}: ${datasets[0].data[i]}`).join(", ");
  return (
    <Grid size={size}>
      <Box component="section" sx={{ pt: 2, borderTop: 1, borderColor: "divider", height: "100%" }}>
        <Typography component="h3" variant="h6" gutterBottom>{title}</Typography>
        {labels.length > 0 ? (
          <Box sx={{ position: "relative", height: type === "bar" ? 48 + labels.length * 34 : 260 }}>
            <Chart data={data} options={chartOptions[type]} role="img" aria-label={`${title}. ${summary}`} />
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">No data to display.</Typography>
        )}
      </Box>
    </Grid>
  );
};

export default ChartCard;
