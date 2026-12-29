import { alpha, createTheme } from "@mui/material/styles";

export const INK = "#231a26";
export const BRAND = "#8a1c4f";
const LINE = "#ddd8e0";

const theme = createTheme({
  palette: {
    primary: { main: BRAND, dark: "#66123a", light: "#b14a7c" },
    text: { primary: INK, secondary: "#665d6b" },
    background: { default: "#f6f4f7", paper: "#ffffff" },
    divider: LINE,
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Schibsted Grotesk", "Segoe UI", system-ui, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.03em" },
    h5: { fontWeight: 750, letterSpacing: "-0.015em" },
    h6: { fontWeight: 700, letterSpacing: "-0.01em" },
    button: { fontWeight: 650, textTransform: "none" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 6 } },
    },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 6, backgroundColor: "#fff" } } },
    MuiPaper: {
      // Page panels are flat; only menus and dialogs float above the page.
      styleOverrides: { elevation3: { boxShadow: "none", border: `1px solid ${LINE}` } },
    },
    MuiTableHead: {
      styleOverrides: { root: { "& .MuiTableRow-root": { backgroundColor: "transparent" } } },
    },
    MuiTableCell: {
      styleOverrides: { head: { fontWeight: 700, borderBottom: `2px solid ${INK}` } },
    },
    MuiCardActionArea: {
      styleOverrides: { root: { "&:hover": { backgroundColor: alpha(BRAND, 0.05) } } },
    },
    MuiToggleButton: { styleOverrides: { root: { paddingInline: 20 } } },
    MuiAlert: { styleOverrides: { root: { alignItems: "center" } } },
  },
});

export default theme;
