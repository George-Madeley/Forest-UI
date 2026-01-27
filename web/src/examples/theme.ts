"use client";

import { grey } from "@mui/material/colors";
import { ColorSystemOptions, createTheme } from "@mui/material/styles";

const lightTheme: ColorSystemOptions = {
  palette: {
    primary: {
      main: "#27732c",
    },
    secondary: {
      main: "#8fbfa9",
    },
    background: {
      default: "#eef6f1",
      paper: "#f5faf7",
    },
    action: {
      disabled: grey[500],
    },
  },
};

const darkTheme: ColorSystemOptions = {
  palette: {
    primary: {
      main: "#8fbfa9",
    },
    secondary: {
      main: "#8fbfa9",
    },
    action: {
      disabled: grey[500],
    },
  },
};

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-toolpad-color-scheme",
  },
  colorSchemes: {
    dark: darkTheme,
    light: lightTheme,
  },
  palette: lightTheme.palette,
  components: {
    MuiAlert: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiButton: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default theme;
