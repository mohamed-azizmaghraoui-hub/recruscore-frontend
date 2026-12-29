import React from 'react';
import { Stack, TextField, Button } from '@mui/material';

const FilterBar = ({
  filterCompany,
  setFilterCompany,
  filterDate,
  setFilterDate,
  handleFilter
}) => (
  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={3}>
    <TextField
      label="Company"
      size="small"
      value={filterCompany}
      onChange={(e) => setFilterCompany(e.target.value)}
    />
    <TextField
      label="Date"
      type="date"
      size="small"
      InputLabelProps={{ shrink: true }}
      value={filterDate}
      onChange={(e) => setFilterDate(e.target.value)}
    />
    <Button variant="outlined" onClick={handleFilter}>
      Apply Filter
    </Button>
  </Stack>
);

export default FilterBar;
