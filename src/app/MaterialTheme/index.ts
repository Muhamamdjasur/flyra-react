import { createTheme } from "@mui/material/styles";

/** primary: dark text buttons, secondary: blue accent buttons **/
const theme = createTheme({
  palette: {
    background: {
      default: "#eef0f4",
      paper: "#ffffff",
    },
    primary: {
      main: "#15171c",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#4a5cf7",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#15171c",
      secondary: "#6b7280",
    },
  },
  typography: {
    fontFamily: ["Urbanist", "Inter", "Arial", "sans-serif"].join(","),
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, boxShadow: "none", paddingLeft: 20, paddingRight: 20 },
      },
    },
  },
});

export default theme;
