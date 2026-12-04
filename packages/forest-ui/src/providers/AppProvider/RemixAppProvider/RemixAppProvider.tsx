"use client";

import { useCallback, useMemo } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import Link from "../../../components/Link";
import { Navigate, Router } from "../../../types/router";
import AppProvider, { AppProviderProps } from "../AppProvider";

/**
 * A custom MUI toolpad/core App Provider for the React Router Framework application.
 * This should not be confused with the React Router Data Provider that MUI
 * toolpad/core provides.
 * @extends AppProvider
 */
export default function RemixAppProvider(props: AppProviderProps) {
  /** Current pathname. */
  const { pathname } = useLocation();
  /** Current search parameters. */
  const [searchParams] = useSearchParams();
  /** React Router's navigate function. */
  const navigate = useNavigate();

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

  return <AppProvider {...props} router={routerImpl} />;
}
