import React from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import BarChartIcon from "@mui/icons-material/BarChart";
import GroupIcon from "@mui/icons-material/Group";
import WorkIcon from "@mui/icons-material/Work";
import DashboardLayout from "../layouts/DashboardLayout";
import AddOfferForm from "./AddOfferForm";
import AddUserForm from "./AddUserForm";
import OfferAnalytics from "./OfferAnalytics";
import OfferList from "./OfferList";
import UserAnalytics from "./UserAnalytics";
import UserList from "./UserList";

const SECTIONS = [
  {
    title: "User Management",
    items: [
      { label: "View Users", icon: GroupIcon, component: UserList },
      { label: "Add User", icon: AddCircleIcon, component: AddUserForm },
      { label: "User Analytics", icon: BarChartIcon, component: UserAnalytics },
    ],
  },
  {
    title: "Offer Management",
    items: [
      { label: "View Offers", icon: WorkIcon, component: OfferList },
      { label: "Add Offer", icon: AddCircleIcon, component: AddOfferForm },
      { label: "Offer Analytics", icon: BarChartIcon, component: OfferAnalytics },
    ],
  },
];

const AdminDashboard = () => (
  <DashboardLayout title="Admin Dashboard" sections={SECTIONS} />
);

export default AdminDashboard;
