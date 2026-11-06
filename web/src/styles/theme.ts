"use client";

import { alertClasses } from "@mui/material/Alert";
import { ColorSystemOptions, createTheme } from "@mui/material/styles";
import { typographyClasses } from "@mui/material/Typography";

import NextLink from "~/components/NextLink";

const lightTheme: ColorSystemOptions = {
  palette: {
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
    primary: {
      main: "#8fbfa9",
    },
    secondary: {
      main: "#8fbfa9",
    },
  },
};

const initialTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-toolpad-color-scheme",
  },
  colorSchemes: {
    dark: darkTheme,
    light: lightTheme,
  },
  palette: lightTheme.palette,
});

const theme = createTheme(initialTheme, {
  components: {
    MuiAccordion: {
      defaultProps: {
        sx: {
          ["&::before"]: {
            display: "none",
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: "body1" },
              style: {
                color: initialTheme.vars?.palette.text.secondary,
              },
            },
            {
              props: { variant: "body2" },
              style: {
                color: initialTheme.vars?.palette.text.secondary,
              },
            },
          ],
        },
      },
    },
    MuiAlert: {
      defaultProps: {
        variant: "outlined",
        sx: {
          [`& .${alertClasses.message}`]: {
            color: "inherit",
            [`& .${typographyClasses.root}`]: {
              color: "inherit",
            },
          },
        },
      },
    },
    MuiAlertTitle: {
      defaultProps: {
        sx: {
          fontWeight: 700,
          color: "inherit",
        },
      },
    },
    MuiCode: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiLink: {
      defaultProps: {
        component: NextLink,
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: "unset",
        },
      },
    },
  },
});

export default theme;
