import type {} from "@forest/ui/components/ThemeSwitcher/themeSwitcherOverrides";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-forest-color-scheme" },
  colorSchemes: { light: true, dark: true },
  components: {
    ForestThemeSwitcher: {
      defaultProps: { color: "inherit", size: "small" },
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${(theme.vars ?? theme).palette.divider}`,
        }),
      },
    },
  },
});
