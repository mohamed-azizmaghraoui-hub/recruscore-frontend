import React from "react";
import BarChartIcon from "@mui/icons-material/BarChart";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import CandidateOfferAnalytics from "../candidate/CandidateOfferAnalytics";
import CandidateOfferList from "../candidate/CandidateOfferList";
import ScrappingNewJobsCandidate from "../candidate/ScrappingNewJobsCandidate";
import DashboardLayout from "../layouts/DashboardLayout";
import { getUser } from "../../services/session";

const SECTIONS = [
  {
    title: "Job Offers",
    items: [
      { label: "View Offers", icon: ListAltIcon, component: CandidateOfferList },
      { label: "Offers Analytics", icon: BarChartIcon, component: CandidateOfferAnalytics },
      { label: "Discover Offers", icon: ShuffleIcon, component: ScrappingNewJobsCandidate },
    ],
  },
];

const CandidateDashboard = () => (
  <DashboardLayout
    title={getUser()?.role === "expert" ? "Expert Dashboard" : "Candidate Dashboard"}
    sections={SECTIONS}
  />
);

export default CandidateDashboard;
