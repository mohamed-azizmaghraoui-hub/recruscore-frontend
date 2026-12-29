// src/components/layouts/Sidebar.js
import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';

const Sidebar = () => {
  return (
    <Drawer variant="permanent" sx={{
      width: 240,
      flexShrink: 0,
      [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box', backgroundColor: '#283046', color: 'white' },
    }}>
      <Toolbar />
      <List>
        <ListItemButton onClick={() => window.location.href = '/admin/users'}>
          <ListItemIcon><PeopleIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="User Management" />
        </ListItemButton>
        <ListItemButton onClick={() => window.location.href = '/admin/offers'}>
          <ListItemIcon><WorkIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Offer Management" />
        </ListItemButton>
      </List>
    </Drawer>
  );
};

export default Sidebar;
