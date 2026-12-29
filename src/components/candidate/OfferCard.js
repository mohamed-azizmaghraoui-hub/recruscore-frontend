import React from 'react';
import { Card, CardContent, Typography, Stack } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';

const OfferCard = ({ offer }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent>
      <Typography variant="h6" fontWeight="bold">
        {offer.job_title}
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {offer.company_name}
      </Typography>

      <Stack direction="row" spacing={2} alignItems="center">
        <LocationOnIcon fontSize="small" color="success" />
        <Typography variant="body2">{offer.location}</Typography>

        <AccessTimeIcon fontSize="small" color="success" />
        <Typography variant="body2">{offer.contract_type}</Typography>

        <MonetizationOnIcon fontSize="small" color="success" />
        <Typography variant="body2">
          {offer.salary_min || '-'} - {offer.salary_max || '-'}
        </Typography>
      </Stack>
    </CardContent>
  </Card>
);

export default OfferCard;
