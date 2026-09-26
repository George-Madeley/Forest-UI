"use client";

import { Theme } from "@mui/material/styles";
import { PropsWithChildren } from "react";

import windowContext from "../../contexts/windowContext";
import { Router } from "../../types/router";
import AppThemeProvider from "../AppThemeProvider";
import RouterProvider from "../RouterProvider";

export interface AppProviderProps extends PropsWithChildren {
  /**
   * [Theme or themes](https://mui.com/toolpad/core/react-app-provider/#theming) to be used by the app in light/dark mode. A [CSS variables theme](https://mui.com/material-ui/customization/css-theme-variables/overview/) is recommended.
   * @default createDefaultTheme()
   */
  theme: Theme;
  /**
   * Router implementation used inside Toolpad components.
   * @default null
   */
  router?: Router;
  /**
   * The window where the application is rendered.
   * This is needed when rendering the app inside an iframe, for example.
   * @default window
   */
  appWindow?: Window;
  /**
   * The nonce to be used for inline scripts.
   */
  nonce?: string;
  colorSchemeStorageKey?: string;
  modeStorageKey?: string;
}

export default function AppProvider(props: AppProviderProps) {
  const colorSchemeStorageKey =
    props.colorSchemeStorageKey ?? "data-toolpad-color-scheme";
  const modeStorageKey = props.modeStorageKey ?? "toolpad-mode";

  return (
    <windowContext.Provider value={props.appWindow}>
      <RouterProvider router={props.router}>
        <AppThemeProvider
          appWindow={props.appWindow}
          colorSchemeStorageKey={colorSchemeStorageKey}
          modeStorageKey={modeStorageKey}
          nonce={props.nonce}
          theme={props.theme}
        >
          {props.children}
        </AppThemeProvider>
      </RouterProvider>
    </windowContext.Provider>
  );
}
