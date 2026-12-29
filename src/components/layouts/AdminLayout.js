// src/components/layouts/AdminLayout.js
import React from 'react';
import Sidebar from './Sidebar';
import { Box } from '@mui/material';

const AdminLayout = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#f4f7fe' }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
};

export default AdminLayout;
