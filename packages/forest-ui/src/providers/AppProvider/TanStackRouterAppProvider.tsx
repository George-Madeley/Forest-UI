"use client";

import {
  Link as TanStackRouterLink,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { forwardRef, useCallback, useMemo } from "react";

import { LinkProps } from "../../components/Link";
import { Navigate, Router } from "../../types/router";
import { mapProperties } from "../../utils/collections";
import AppProvider, { AppProviderProps } from "./AppProvider";

/**
 * `Link` adapter for the {@link Router}; maps the `history` option to
 * TanStack Router's `replace` prop.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
    /**
     * `history` is not a valid anchor attribute, so it is split off before spreading.
     */
    const { href, history, ...rest } = props;
    return (
      <TanStackRouterLink
        ref={ref}
        replace={history === "replace"}
        to={href}
        {...rest}
      />
    );
  }
);

/**
 * {@link AppProvider} adapter for TanStack Router.
 *
 * @param props - {@link AppProviderProps}
 * @returns The app wrapped in an {@link AppProvider} wired to TanStack Router.
 */
export default function TanStackRouterAppProvider(props: AppProviderProps) {
  /** Current pathname and parsed search object. */
  const { pathname, search } = useLocation();

  // TansStack Router's search automatically parses stringified values, which is incompatible with our standard implementation.
  /** Current search parameters, with each value re-serialised as JSON. */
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

  /** TanStack Router's navigate function. */
  const navigate = useNavigate();

  /** {@link Navigate} implementation that maps the `history` option to a push or replace. */
  const navigateImpl = useCallback<Navigate>(
    (url, { history = "auto" } = {}) => {
      if (history === "auto" || history === "push") {
        return navigate({ to: url as string });
      }
      if (history === "replace") {
        return navigate({ to: url as string, replace: true });
      }
      throw new Error(`Invalid history option: ${history}`);
    },
    [navigate]
  );

  /** {@link Router} passed to {@link AppProvider}. */
  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate: navigateImpl,
      Link,
    }),
    [navigateImpl, pathname, searchParams]
  );

  return <AppProvider router={routerImpl} {...props} />;
}
