"use client";

import { forwardRef, useCallback, useMemo } from "react";
import {
  Link as ReactRouterLink,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

import { LinkProps } from "../../../components/Link";
import { Navigate, Router } from "../../../types/router";
import AppProvider, { type AppProviderProps } from "../AppProvider";

/**
 * `Link` adapter for the {@link Router}; maps the `history` option to
 * React Router's `replace` prop.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
    /**
     * `history` is not a valid anchor attribute, so it is split off before spreading.
     */
    const { href, history, ...rest } = props;
    return (
      <ReactRouterLink
        ref={ref}
        replace={history === "replace"}
        to={href}
        {...rest}
      />
    );
  }
);

/**
 * {@link AppProvider} adapter for React Router.
 *
 * @param props - {@link AppProviderProps}
 * @returns The app wrapped in an {@link AppProvider} wired to React Router.
 */
export default function ReactRouterAppProvider(props: AppProviderProps) {
  /** Current pathname. */
  const { pathname } = useLocation();
  /** Current search parameters. */
  const [searchParams] = useSearchParams();
  /** React Router's navigate function. */
  const navigate = useNavigate();

  /** {@link Navigate} implementation that maps the `history` option to a push or replace. */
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

  /** {@link Router} passed to {@link AppProvider}. */
  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate: navigateImpl,
      Link,
    }),
    [pathname, searchParams, navigateImpl]
  );

  return <AppProvider {...props} router={routerImpl} />;
}

export { ReactRouterAppProvider };
