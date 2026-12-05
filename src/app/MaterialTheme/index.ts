import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#f4f8fc",
      paper: "#ffffff",
    },
    primary: {
      main: "#0b2a4a",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#1c7ed6",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#10243e",
      secondary: "#5b6b82",
    },
  },
  typography: {
    fontFamily: ["Poppins", "Inter", "Arial", "sans-serif"].join(","),
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
    },
  },
});

export default theme;
