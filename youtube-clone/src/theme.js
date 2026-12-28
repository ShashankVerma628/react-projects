import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1d4f9c" },
    error: { main: "#cc1f1a" },
    text: { primary: "#17191c", secondary: "#5a6169" },
    background: { default: "#ffffff" },
  },
  shape: { borderRadius: 3 },
  typography: {
    fontFamily: '"Libre Franklin", "Helvetica Neue", Arial, sans-serif',
    button: { textTransform: "none", fontWeight: 600, fontSize: "0.9375rem" },
  },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiSkeleton: {
      defaultProps: { variant: "rectangular" },
      styleOverrides: { root: { backgroundColor: "#e8ebee" } },
    },
  },
});

export default theme;
