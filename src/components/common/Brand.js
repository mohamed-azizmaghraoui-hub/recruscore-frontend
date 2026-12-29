import React from "react";
import { Box } from "@mui/material";

// Three rising bars: the offers a person compares before choosing.
const Brand = ({ size = 22 }) => (
  <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25, fontSize: size, fontWeight: 800, letterSpacing: "-0.02em" }}>
    <svg width={size * 1.15} height={size * 1.15} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="1" y="14" width="6" height="9" rx="1.5" opacity="0.55" />
      <rect x="9" y="8" width="6" height="15" rx="1.5" opacity="0.8" />
      <rect x="17" y="1" width="6" height="22" rx="1.5" />
    </svg>
    RecruScore
  </Box>
);

export default Brand;
