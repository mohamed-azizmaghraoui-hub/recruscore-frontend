import React from 'react';
import { Container, Stack, Button } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';

const CandidateDashboardLayout = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Stack direction="row" spacing={2} mb={4}>
        <Button variant="contained" onClick={() => navigate('/candidate/offers')}>
          View Offers
        </Button>
        <Button variant="outlined" onClick={() => navigate('/candidate/analytics')}>
          View Analytics
        </Button>
      </Stack>
      <Outlet />
    </Container>
  );
};

export default CandidateDashboardLayout;
