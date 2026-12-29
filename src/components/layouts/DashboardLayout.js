import React, { useEffect, useState } from "react";
import {
  AppBar, Box, Button, Drawer, IconButton, List,
  ListItemButton, ListItemIcon, ListItemText, ListSubheader, Toolbar, Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import Brand from "../common/Brand";
import { INK } from "../../theme";
import { clearSession, getUser } from "../../services/session";

const DRAWER_WIDTH = 260;
const drawerPaper = {
  width: DRAWER_WIDTH,
  boxSizing: "border-box",
  backgroundColor: INK,
  color: "#fff",
  border: 0,
};

// sections: [{ title, items: [{ label, icon, component }] }]
const DashboardLayout = ({ title, sections }) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(sections[0].items[0]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const Page = selected.component;

  useEffect(() => {
    document.title = `${title} | RecruScore`;
  }, [title]);

  const handleLogout = () => {
    clearSession();
    navigate("/");
  };

  const menu = (
    <>
      <Toolbar>
        <Brand size={20} />
      </Toolbar>
      {sections.map((section) => (
        <List
          key={section.title}
          component="nav"
          aria-label={section.title}
          subheader={
            <ListSubheader sx={{ bgcolor: "transparent", color: "#bfb2c4", fontSize: 14 }}>
              {section.title}
            </ListSubheader>
          }
        >
          {section.items.map((item) => (
            <ListItemButton
              key={item.label}
              selected={item.label === selected.label}
              onClick={() => {
                setSelected(item);
                setMobileOpen(false);
              }}
              sx={{
                mx: 1.5,
                mb: 0.5,
                borderRadius: 1.5,
                "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
                "&.Mui-selected, &.Mui-selected:hover": { bgcolor: "primary.main" },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                <item.icon />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      ))}
    </>
  );

  return (
    <Box sx={{ display: "flex", bgcolor: "background.default", minHeight: "100vh" }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="Open menu"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ mr: 2, display: { xs: "none", sm: "block" } }}>
            {getUser()?.name}
          </Typography>
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
            Log out
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: 0 }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{ display: { md: "none" }, "& .MuiDrawer-paper": drawerPaper }}
        >
          {menu}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{ display: { xs: "none", md: "block" }, "& .MuiDrawer-paper": drawerPaper }}
        >
          {menu}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, md: 4 } }}>
        <Toolbar />
        <Page />
      </Box>
    </Box>
  );
};

export default DashboardLayout;
