"use client";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import AppThemeProvider from "@forest/ui/providers/AppThemeProvider";
import { createTheme } from "@mui/material/styles";
import { PropsWithChildren } from "react";

const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-forest-color-scheme" },
  colorSchemes: { light: true, dark: true },
});

export default function ThemeRoot({ children }: PropsWithChildren) {
  return (
    <AppThemeProvider
      colorSchemeStorageKey="my-app-color-scheme"
      modeStorageKey="my-app-mode"
      theme={theme}
    >
      <ThemeSwitcher />
      {children}
    </AppThemeProvider>
  );
}
