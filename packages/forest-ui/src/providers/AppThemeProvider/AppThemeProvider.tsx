"use client";

import createCache, { EmotionCache } from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import {
  ThemeProvider,
  ThemeProviderProps,
  useColorScheme,
} from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { PropsWithChildren, useMemo } from "react";

import appThemeContext, {
  AppThemeContext,
} from "../../contexts/appThemeContext";

/**
 * Props for {@link CssVarsAppThemeProvider}.
 */
interface CssVarsAppThemeProviderProps extends PropsWithChildren {
  /**
   * The window the app is rendered into. Used for media query evaluation.
   * Defaults to the global `window`.
   */
  appWindow?: Window;
}

/**
 * Bridges MUI's `useColorScheme` API to the app's own theme context.
 *
 * Must be rendered inside a MUI `ThemeProvider`.
 *
 * @param props - {@link CssVarsAppThemeProviderProps}
 * @returns The app theme context provider wrapping `props.children`.
 */
function CssVarsAppThemeProvider(props: CssVarsAppThemeProviderProps) {
  /** Whether the OS/browser currently prefers a dark colour scheme. */
  const prefersDarkMode = useMediaQuery(
    "(prefers-color-scheme: dark)",
    props.appWindow && {
      matchMedia: props.appWindow.matchMedia,
    }
  );

  /** The concrete mode implied by the system preference. */
  const preferredMode = prefersDarkMode ? "dark" : "light";

  /**
   * MUI colour scheme state. `mode` is `undefined` until resolved on the client.
   */
  const { mode, setMode, allColorSchemes } = useColorScheme();

  /**
   * Memoised context value. "system" (or unset) mode is resolved to the
   * concrete preferred mode.
   */
  const appThemeContextValue = useMemo<AppThemeContext>(
    () => ({
      themeMode: !mode || mode === "system" ? preferredMode : mode,
      /**
       * Forwards to MUI's `setMode`; a `null` value resets the mode to `"system"`.
       */
      setThemeMode: (value) => {
        /**
         * Requested mode, with function updaters applied to the stored mode.
         */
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

/**
 * Props for {@link AppThemeProvider}.
 */
interface AppThemeProviderProps extends PropsWithChildren {
  /**
   * The MUI theme to apply. With CSS variables and a `class` or `data-*`
   * `colorSchemeSelector`, the stored colour scheme is applied with that
   * selector before hydration, so server-rendered pages don't flash.
   */
  theme: ThemeProviderProps["theme"];
  /**
   * The window the app is rendered into. Its document is used for colour
   * scheme attributes and as the Emotion style container.
   */
  appWindow?: Window;
  /**
   * The CSP nonce applied to the inline colour scheme script and to every
   * `<style>` tag injected by Emotion.
   */
  nonce?: string;
  /** Storage key used to persist the selected colour scheme. */
  colorSchemeStorageKey: string;
  /** Storage key used to persist the selected mode (light/dark/system). */
  modeStorageKey: string;
}

/**
 * Provides the MUI theme, CSP-compliant Emotion styling, colour scheme
 * handling, CSS baseline and the app theme context.
 *
 * @param props - {@link AppThemeProviderProps}
 * @returns The fully themed component tree.
 */
export default function AppThemeProvider(props: AppThemeProviderProps) {
  /** Target window, if not the global one, and the CSP nonce. */
  const { appWindow, nonce } = props;
  /**
   * How the theme's CSS variables switch colour scheme. The init script must
   * set it the way `ThemeProvider` does, or a server-rendered page shows the
   * default scheme until hydration. `media` needs no script.
   */
  const colorSchemeSelector =
    typeof props.theme === "object" &&
    "colorSchemeSelector" in props.theme &&
    typeof props.theme.colorSchemeSelector === "string"
      ? props.theme.colorSchemeSelector
      : undefined;

  /**
   * Emotion cache that stamps the nonce on every injected `<style>` tag.
   * Recreated only when the nonce or target document changes.
   */
  const emotionCache = useMemo<EmotionCache>(
    () =>
      createCache({
        key: "css",
        nonce,
        // Insert styles into the target window's head when provided.
        container: appWindow?.document.head,
      }),
    [nonce, appWindow]
  );

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider
        colorSchemeNode={appWindow?.document.documentElement}
        colorSchemeStorageKey={props.colorSchemeStorageKey}
        disableNestedContext
        documentNode={appWindow?.document}
        modeStorageKey={props.modeStorageKey}
        theme={props.theme}
      >
        {colorSchemeSelector && colorSchemeSelector !== "media" && (
          <InitColorSchemeScript
            attribute={colorSchemeSelector}
            colorSchemeStorageKey={props.colorSchemeStorageKey}
            modeStorageKey={props.modeStorageKey}
            nonce={nonce}
          />
        )}
        <CssVarsAppThemeProvider appWindow={appWindow}>
          <CssBaseline enableColorScheme />
          {props.children}
        </CssVarsAppThemeProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}
