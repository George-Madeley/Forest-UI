"use client";

import NextLink from "next/link.js";
import { usePathname, useRouter, useSearchParams } from "next/navigation.js";
import {
  forwardRef,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { LinkProps } from "../../../components/Link";
import { Navigate, Router } from "../../../types/router";
import AppProvider, { AppProviderProps } from "../AppProvider";

/**
 * `Link` adapter for the {@link Router}; maps the `history` option to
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
 * Reports the current search parameters.
 *
 * `useSearchParams` makes Next.js render the nearest `Suspense` boundary on the
 * client only when a route is prerendered, so it is kept in this component and
 * its own boundary instead of opting the whole app out of server rendering.
 *
 * @param props - Receives the search parameters whenever they change.
 * @param props.onChange - Called with a copy of the search parameters.
 * @returns Nothing.
 */
function SearchParamsReader(props: {
  onChange: (searchParams: URLSearchParams) => void;
}) {
  /** Current search parameters. */
  const searchParams = useSearchParams();
  /** Change callback, destructured for the effect's dependencies. */
  const { onChange } = props;

  useEffect(() => {
    onChange(new URLSearchParams(searchParams.toString()));
  }, [searchParams, onChange]);

  return null;
}

/**
 * @ignore - internal component.
 */
export default function NextAppProviderApp(props: AppProviderProps) {
  /** Current pathname. */
  const pathname = usePathname();
  /**
   * Current search parameters. Empty during server rendering and hydration,
   * then kept in sync by {@link SearchParamsReader}.
   */
  const [searchParams, setSearchParams] = useState(() => new URLSearchParams());
  /** Next.js app router navigation methods. */
  const { push, replace } = useRouter();

  /**
   * {@link Navigate} implementation that maps the `history` option to a push or replace.
   */
  const navigate = useCallback<Navigate>(
    (url, { history = "auto" } = {}) => {
      if (history === "auto" || history === "push") {
        return push(String(url));
      }
      if (history === "replace") {
        return replace(String(url));
      }
      throw new Error(`Invalid history option: ${history}`);
    },
    [push, replace]
  );

  /** {@link Router} passed to {@link AppProvider}. */
  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate,
      Link,
    }),
    [pathname, navigate, searchParams]
  );

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsReader onChange={setSearchParams} />
      </Suspense>
      <AppProvider {...props} router={routerImpl} />
    </>
  );
}
