import { createTheme } from "@mui/material/styles";

const getTheme = (mode = "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "dark" ? "#3B82F6" : "#2563EB",
        light: mode === "dark" ? "#60A5FA" : "#60A5FA",
        dark: mode === "dark" ? "#1D4ED8" : "#1D4ED8",
        contrastText: "#FFFFFF",
      },
      secondary: {
        main: mode === "dark" ? "#8B5CF6" : "#64748B",
      },
      background: {
        default: mode === "dark" ? "#0F172A" : "#E5E7EB",
        paper: mode === "dark" ? "#1E293B" : "#FFFFFF",
      },
      text: {
        primary: mode === "dark" ? "#F8FAFC" : "#0F172A",
        secondary: mode === "dark" ? "#CBD5E1" : "#475569",
      },
      divider: mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(15, 23, 42, 0.12)",
    },
    typography: {
      fontFamily: "'Space Grotesk', sans-serif",
      h1: {
        fontWeight: 700,
      },
      h2: {
        fontWeight: 700,
      },
      h4: {
        fontWeight: 600,
      },
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          contained: {
            textTransform: "none",
          },
          outlined: {
            textTransform: "none",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: mode === "dark" ? "#1E293B" : "#FFFFFF",
            ...(mode === "light" && {
              border: "1px solid rgba(15, 23, 42, 0.14)",
              boxShadow: "0 14px 30px rgba(15, 23, 42, 0.08)",
            }),
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: mode === "dark" ? "#1E293B" : "#FFFFFF",
            ...(mode === "light" && {
              border: "1px solid rgba(15, 23, 42, 0.14)",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.08)",
            }),
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            color: mode === "dark" ? "#F8FAFC" : "#0F172A",
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: mode === "dark" ? "rgba(15, 23, 42, 0.5)" : "#F8FAFC",
          },
        },
      },
    },
  });

export default getTheme;