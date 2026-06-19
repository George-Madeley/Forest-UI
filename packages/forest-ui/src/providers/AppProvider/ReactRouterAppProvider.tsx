"use client";

import { forwardRef, useCallback, useMemo } from "react";
import {
  Link as ReactRouterLink,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

import { LinkProps } from "../../components/Link";
import { Navigate, Router } from "../../types/router";
import AppProvider, { type AppProviderProps } from "./AppProvider";

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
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

export default function ReactRouterAppProvider(props: AppProviderProps) {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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

  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate: navigateImpl,
      Link,
    }),
    [pathname, searchParams, navigateImpl]
  );

  return <AppProvider router={routerImpl} {...props} />;
}

export { ReactRouterAppProvider };
