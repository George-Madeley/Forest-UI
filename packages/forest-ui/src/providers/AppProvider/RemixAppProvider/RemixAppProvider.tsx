"use client";

import { useCallback, useMemo } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import Link from "../../../components/Link";
import { Navigate, Router } from "../../../types/router";
import AppProvider, { AppProviderProps } from "../AppProvider";

/**
 * {@link AppProvider} for React Router framework (Remix) apps, which reads
 * and changes the URL through React Router.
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
   * Navigate implementation for the library's `Navigate` interface.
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
   * Router implementation for the library's `Router` interface.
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
