"use client";

import { useCallback, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import {
  AppProvider,
  AppProviderProps,
  Navigate,
  Router,
} from "@toolpad/core/AppProvider";
import { mapProperties } from "@toolpad/utils/collections";

import Link from "../components/Link";
import forestAppContext from "../contexts/forestAppContext";

/**
 * A custom MUI toolpad/core App Provider for the React Router Framework application.
 * This should not be confused with the React Router Data Provider that MUI
 * toolpad/core provides.
 * @extends AppProvider
 */
export default function ForestAppProvider({
  theme,
  navigation,
  ...appProviderProps
}: AppProviderProps) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const [themeState, setThemeState] =
    useState<AppProviderProps["theme"]>(theme);
  const [navigationState, setNavigationState] =
    useState<AppProviderProps["navigation"]>(navigation);

  /**
   * Url search params for the custom router
   *
   * TansStack Router's search automatically parses stringified values, which is
   * incompatible with our standard implementation.
   */
  const searchParams = useMemo(
    () =>
      new URLSearchParams(
        mapProperties(search, ([key, value]: [key: string, value: unknown]) => [
          key,
          JSON.stringify(value),
        ])
      ),
    [search]
  );

  /**
   * Navigate implementation for the toolpad/cire `Navigate` interface
   */
  const navigateImpl = useCallback<Navigate>(
    (url, { history = "auto" } = {}) => {
      if (history === "auto" || history === "push") {
        return navigate(url);
      }
      if (history === "replace") {
        return navigate(url, { replace: true });
      }
      throw new Error(`Invalid history option: ${history}`);
    },
    [navigate]
  );

  /**
   * Router implementation for the toolpad/core `Router` interface
   */
  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate: navigateImpl,
      Link,
    }),
    [navigateImpl, pathname, searchParams]
  );

  return (
    <forestAppContext.Provider
      value={{ setTheme: setThemeState, setNavigation: setNavigationState }}
    >
      <AppProvider
        router={routerImpl}
        {...appProviderProps}
        navigation={navigationState}
        theme={themeState}
      />
    </forestAppContext.Provider>
  );
}
