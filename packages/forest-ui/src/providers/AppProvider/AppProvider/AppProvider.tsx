"use client";

import { Theme } from "@mui/material/styles";
import { PropsWithChildren } from "react";

import authenticationContext, {
  Authentication,
} from "../../../contexts/authenticationContext";
import sessionContext, { Session } from "../../../contexts/sessionContext";
import windowContext from "../../../contexts/windowContext";
import { Router } from "../../../types/router";
import AppThemeProvider from "../../AppThemeProvider";
import RouterProvider from "../../RouterProvider";

/**
 * Props for {@link AppProvider} and the router-specific adapters built on it.
 */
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
  /**
   * Storage key used to persist the selected color scheme.
   *
   * @defaultValue "data-toolpad-color-scheme"
   */
  colorSchemeStorageKey?: string;
  /**
   * Storage key used to persist the light/dark mode.
   *
   * @defaultValue "toolpad-mode"
   */
  modeStorageKey?: string;
  /**
   * The current session, read with `useSession` and shown by `Account`. Pass
   * `null` while signed out.
   */
  session?: Session | null;
  /**
   * Sign-in and sign-out actions, used by `Account` and `useAuthentication`.
   */
  authentication?: Authentication;
}

/**
 * Root provider that supplies the app window, router and theme to `@forest/ui` components.
 * Use a router-specific adapter instead to have `router` built for you.
 *
 * @param props - {@link AppProviderProps}
 * @returns The children wrapped in the window, session, router and theme
 * providers.
 */
export default function AppProvider(props: AppProviderProps) {
  /** Color scheme storage key, falling back to the default. */
  const colorSchemeStorageKey =
    props.colorSchemeStorageKey ?? "data-toolpad-color-scheme";
  /** Mode storage key, falling back to the default. */
  const modeStorageKey = props.modeStorageKey ?? "toolpad-mode";

  return (
    <windowContext.Provider value={props.appWindow}>
      <authenticationContext.Provider value={props.authentication ?? null}>
        <sessionContext.Provider value={props.session ?? null}>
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
        </sessionContext.Provider>
      </authenticationContext.Provider>
    </windowContext.Provider>
  );
}
