import React, { useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Brand from "../common/Brand";
import { INK } from "../../theme";

const ENTRANCES = [
  {
    role: "candidate",
    title: "I am looking for a job",
    text: "Search offers collected from several job boards, and see which sectors, countries and companies are hiring.",
    colors: { bgcolor: "primary.main", color: "#fff" },
  },
  {
    role: "company",
    title: "I am hiring",
    text: "Publish your offers, keep them up to date, and follow them over time and by sector.",
    colors: { bgcolor: INK, color: "#fff" },
  },
];

const Entrance = ({ role, title, text, colors }) => (
  <Box
    component="section"
    sx={{
      ...colors,
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      px: { xs: 3, sm: 6, lg: 8 },
      py: { xs: 5, md: 6 },
    }}
  >
    <Typography component="h2" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 750, letterSpacing: "-0.02em", mb: 1 }}>
      {title}
    </Typography>
    <Typography sx={{ maxWidth: "46ch", mb: 3, opacity: 0.9 }}>{text}</Typography>
    <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap">
      <Button
        component={Link}
        to={`/login/${role}`}
        size="large"
        variant="contained"
        sx={{ bgcolor: "#fff", color: INK, "&:hover": { bgcolor: "#f1e6ec" } }}
      >
        Log in
      </Button>
      <Button
        component={Link}
        to={`/signup/${role}`}
        size="large"
        variant="outlined"
        sx={{ color: "#fff", borderColor: "#ffffff99", "&:hover": { borderColor: "#fff", bgcolor: "#ffffff1a" } }}
      >
        Create an account
      </Button>
    </Stack>
  </Box>
);

const Home = () => {
  useEffect(() => {
    document.title = "RecruScore";
  }, []);

  return (
    <Box component="main" sx={{ display: "grid", gridTemplateColumns: { md: "1fr 1fr" }, minHeight: "100vh" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: { xs: 5, md: 8 },
          px: { xs: 3, sm: 6, lg: 8 },
          py: { xs: 3, md: 5 },
          color: "text.primary",
        }}
      >
        <Box sx={{ color: "primary.main" }}><Brand /></Box>
        <Box>
          <Typography variant="h1" sx={{ fontSize: "clamp(2.6rem, 5.4vw, 4.75rem)", lineHeight: 1.02, mb: 3, textWrap: "balance" }}>
            Read the job market before you decide
          </Typography>
          <Typography sx={{ fontSize: 19, maxWidth: "44ch" }} color="text.secondary">
            RecruScore brings job offers together and turns them into clear charts, for people who apply and
            companies that recruit.
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
          © {new Date().getFullYear()} RecruScore
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {ENTRANCES.map((entrance) => <Entrance key={entrance.role} {...entrance} />)}
      </Box>
    </Box>
  );
};

export default Home;
