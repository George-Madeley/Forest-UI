"use client";

import type {} from "@forest/ui/components/PageContainer/pageContainerOverrides";
import alertVariants from "@forest/ui/styles/alertVariants";
import { alertClasses } from "@mui/material/Alert";
import { ColorSystemOptions, createTheme } from "@mui/material/styles";
import { typographyClasses } from "@mui/material/Typography";

import NextLink from "~/components/NextLink";

const lightTheme: ColorSystemOptions = {
  palette: {
    primary: {
      // Dark enough for 4.5:1 with white text and against the backgrounds.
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
      // White on this green is only 2.1:1; near-black is 8.7:1.
      contrastText: "rgba(0, 0, 0, 0.87)",
    },
    secondary: {
      main: "#8fbfa9",
    },
  },
};

const initialTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-forest-color-scheme",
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
      variants: alertVariants,
      defaultProps: {
        variant: "standardOutlined",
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
    ForestPageContainer: {
      defaultProps: {
        hideTitleIcon: true,
        hideIcons: true,
      },
    },
  },
});

export default theme;
