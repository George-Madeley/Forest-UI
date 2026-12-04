"use client";

import NextLink from "next/link.js";
import { useRouter } from "next/router.js";
import { forwardRef, useCallback, useMemo } from "react";

import { LinkProps } from "../../../components/Link";
import { Navigate, Router as AppRouter } from "../../../types/router"; // <-- your type
import AppProvider, { AppProviderProps } from "../AppProvider";

/**
 * `Link` adapter for the {@link AppRouter}; maps the `history` option to
 * Next.js's `replace` prop.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
    /**
     * `history` is not a valid anchor attribute, so it is split off before spreading.
     */
    const { href, history, ...rest } = props;
    return (
      <NextLink
        href={href}
        ref={ref}
        replace={history === "replace"}
        {...rest}
      />
    );
  }
);

/**
 * Normalises a Next.js query value, which is a string or an array of strings
 * for repeated keys.
 *
 * @param maybeArray - A single value or an array of values.
 * @returns `maybeArray` if it is an array, otherwise a one-element array.
 */
function asArray<T>(maybeArray: T | T[]): T[] {
  return Array.isArray(maybeArray) ? maybeArray : [maybeArray];
}

/**
 * {@link AppProvider} adapter for the Next.js pages router.
 *
 * @ignore - internal component.
 * @param props - {@link AppProviderProps}
 * @returns The app wrapped in an {@link AppProvider} wired to the Next.js pages router.
 */
export default function NextAppProviderPages(props: AppProviderProps) {
  /** Current Next.js pages router state and navigation methods. */
  const { push, replace, asPath, query } = useRouter();

  /** Query string rebuilt from the router's parsed `query` object. */
  const search = useMemo(() => {
    /** Accumulates every query value, repeating keys for array values. */
    const params = new URLSearchParams();
    Object.entries(query ?? {}).forEach(([key, value]) => {
      asArray(value ?? []).forEach((v) => params.append(key, String(v)));
    });
    return params.toString();
  }, [query]);

  /** Current search parameters. */
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);

  /** {@link Navigate} implementation that maps the `history` option to a push or replace. */
  const navigate = useCallback<Navigate>(
    (url, { history = "auto" } = {}) => {
      if (history === "auto" || history === "push") return push(String(url));
      if (history === "replace") return replace(String(url));
      throw new Error(`Invalid history option: ${history}`);
    },
    [push, replace]
  );

  /** {@link AppRouter} passed to {@link AppProvider}. */
  const routerImpl = useMemo<AppRouter>(
    () => ({
      pathname: asPath.split("?")[0],
      searchParams,
      navigate,
      Link,
    }),
    [asPath, navigate, searchParams]
  );

  return <AppProvider {...props} router={routerImpl} />;
}
