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

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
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

export default function TanStackRouterAppProvider(props: AppProviderProps) {
  const { pathname, search } = useLocation();

  // TansStack Router's search automatically parses stringified values, which is incompatible with our standard implementation.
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

  const navigate = useNavigate();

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
