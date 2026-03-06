import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0f2438",
    },
    secondary: {
      main: "#c8a96a",
    },
    background: {
      default: "#f5f5f7",
      paper: "#ffffff",
    },
    text: {
      primary: "#111827",
      secondary: "#4b5563",
    },
  },
  typography: {
    fontFamily: [
      "system-ui",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      "sans-serif",
    ].join(", "),
    h1: {
      fontWeight: 600,
      fontSize: "2.75rem",
      letterSpacing: "-0.04em",
    },
    h2: {
      fontWeight: 600,
      fontSize: "2.1rem",
      letterSpacing: "-0.03em",
    },
    h3: {
      fontWeight: 500,
      fontSize: "1.4rem",
      letterSpacing: "-0.01em",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "0.95rem",
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 8,
  },
});
