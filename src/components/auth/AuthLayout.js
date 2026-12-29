import React from "react";
import { Alert, Box, Link as MuiLink, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Brand from "../common/Brand";

const AuthLayout = ({ title, error, success, children }) => (
  <Box sx={{ display: "grid", gridTemplateColumns: { md: "2fr 3fr" }, gridTemplateRows: { xs: "auto 1fr", md: "auto" }, minHeight: "100vh" }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        bgcolor: "primary.main",
        color: "#fff",
        px: { xs: 3, md: 6 },
        py: { xs: 2.5, md: 5 },
      }}
    >
      <MuiLink component={Link} to="/" color="inherit" underline="none" aria-label="RecruScore, back to home">
        <Brand />
      </MuiLink>
      <Typography
        sx={{ display: { xs: "none", md: "block" }, fontSize: 34, fontWeight: 750, lineHeight: 1.12, letterSpacing: "-0.02em", maxWidth: "14ch" }}
      >
        Read the job market before you decide
      </Typography>
    </Box>
    <Box component="main" sx={{ display: "grid", alignItems: { md: "center" }, justifyItems: "center", px: 3, py: { xs: 4, md: 6 } }}>
      <Box sx={{ width: "100%", maxWidth: 440 }}>
        <Typography component="h1" sx={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15, mb: 3 }}>
          {title}
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        {children}
      </Box>
    </Box>
  </Box>
);

export default AuthLayout;
