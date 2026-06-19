"use client";

import { ColorSystemOptions, createTheme } from "@mui/material/styles";
import type {} from "@forest/ui/themeCssVarsAugmentation";

const lightTheme: ColorSystemOptions = {
  palette: {
    mode: "light",
    primary: {
      main: "#27732c",
    },
    secondary: {
      main: "#8fbfa9",
    },
    background: {
      default: "hsl(140, 30%, 99%)",
      paper: "hsl(140, 30%, 99%)",
    },
  },
};

const darkTheme: ColorSystemOptions = {
  palette: {
    mode: "dark",
    primary: {
      main: "#8fbfa9",
    },
    secondary: {
      main: "#8fbfa9",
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
});

export default theme;
