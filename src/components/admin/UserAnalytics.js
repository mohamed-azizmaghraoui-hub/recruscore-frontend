import React, { useState } from "react";
import { Grid, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import ChartCard from "../common/ChartCard";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import RoleFilter from "../common/RoleFilter";
import useFetch from "../../hooks/useFetch";
import { getUsers } from "../../services/userService";
import { categoryData, countTop, normalize, timelineData } from "../../utils/charts";
import { isInRange } from "../../utils/dates";

const UserAnalytics = () => {
  const { data: users, loading, error, reload } = useFetch(getUsers);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");

  const countries = [...new Set(users.map((u) => normalize(u.country)))]
    .filter(Boolean)
    .sort();
  const filtered = users.filter(
    (u) =>
      (!role || u.role === role) &&
      (!country || normalize(u.country) === country) &&
      isInRange(u.createdAt, start, end)
  );

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        User Analytics
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={4}>
        <DateField label="Start Date" value={start} onChange={setStart} />
        <DateField label="End Date" value={end} onChange={setEnd} />
        <RoleFilter value={role} onChange={setRole} />
        <TextField
          select
          size="small"
          label="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          {countries.map((c) => (
            <MenuItem key={c} value={c}>{c}</MenuItem>
          ))}
        </TextField>
      </Stack>
      <DataState loading={loading} error={error} onRetry={reload}>
        <Grid container spacing={2}>
          <ChartCard
            title="Distribution by Role"
            type="bar"
            size={{ xs: 12, md: 6 }}
            data={categoryData(countTop(filtered, (u) => u.role), "Users")}
          />
          <ChartCard
            title="Distribution by Country"
            type="bar"
            size={{ xs: 12, md: 6 }}
            data={categoryData(countTop(filtered, (u) => u.country), "Users")}
          />
          <ChartCard
            title="Signups Over Time"
            type="line"
            size={12}
            data={timelineData(filtered, (u) => u.createdAt, "Signups")}
          />
        </Grid>
      </DataState>
    </Paper>
  );
};

export default UserAnalytics;
