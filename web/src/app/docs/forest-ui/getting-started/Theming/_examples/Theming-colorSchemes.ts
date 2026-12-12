import type {} from "@forest/ui/themeCssVarsAugmentation";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-forest-color-scheme" },
  colorSchemes: {
    light: { palette: { primary: { main: "#27732c" } } },
    dark: { palette: { primary: { main: "#8fbfa9" } } },
  },
  components: {
    ForestPageContainer: {
      styleOverrides: {
        header: ({ theme }) => ({
          backgroundColor: (theme.vars ?? theme).palette.background.paper,
          ...theme.applyStyles("dark", {
            backgroundColor: (theme.vars ?? theme).palette.background.default,
          }),
        }),
      },
    },
  },
});
