import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import {
  ThemeProvider,
  ThemeProviderProps,
  useColorScheme,
} from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { PropsWithChildren, useMemo } from "react";

import appThemeContext, { AppThemeContext } from "../contexts/appThemeContext";

interface CssVarsAppThemeProviderProps extends PropsWithChildren {
  appWindow?: Window;
}

function CssVarsAppThemeProvider(props: CssVarsAppThemeProviderProps) {
  const prefersDarkMode = useMediaQuery(
    "(prefers-color-scheme: dark)",
    props.appWindow && {
      matchMedia: props.appWindow.matchMedia,
    }
  );
  const preferredMode = prefersDarkMode ? "dark" : "light";

  const { mode, setMode, allColorSchemes } = useColorScheme();

  // The v6 API, based on `useColorScheme`
  const appThemeContextValue = useMemo<AppThemeContext>(
    () => ({
      themeMode: !mode || mode === "system" ? preferredMode : mode,
      setThemeMode: (value) => {
        const next =
          typeof value === "function" ? value(mode ?? "system") : value;
        setMode(next ?? "system");
      },
      isDualTheme: allColorSchemes.length > 1,
    }),
    [allColorSchemes, mode, preferredMode, setMode]
  );

  return (
    <appThemeContext.Provider value={appThemeContextValue}>
      {props.children}
    </appThemeContext.Provider>
  );
}

interface AppThemeProviderProps extends PropsWithChildren {
  theme: ThemeProviderProps["theme"];
  appWindow?: Window;
  nonce?: string;
  colorSchemeStorageKey: string;
  modeStorageKey: string;
}

export default function AppThemeProvider(props: AppThemeProviderProps) {
  return (
    <ThemeProvider
      colorSchemeNode={props.appWindow?.document.documentElement}
      colorSchemeStorageKey={props.colorSchemeStorageKey}
      disableNestedContext
      documentNode={props.appWindow?.document}
      modeStorageKey={props.modeStorageKey}
      theme={props.theme}
    >
      <InitColorSchemeScript
        colorSchemeStorageKey={props.colorSchemeStorageKey}
        modeStorageKey={props.modeStorageKey}
        nonce={props.nonce}
      />
      <CssVarsAppThemeProvider appWindow={props.appWindow}>
        <CssBaseline enableColorScheme />
        {props.children}
      </CssVarsAppThemeProvider>
    </ThemeProvider>
  );
}
