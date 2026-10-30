import NextLink from "next/link.js";
import { usePathname, useRouter, useSearchParams } from "next/navigation.js";
import { forwardRef, useCallback, useMemo } from "react";

import { LinkProps } from "../../components/Link";
import { Navigate, Router } from "../../types/router";
import AppProvider, { AppProviderProps } from "./AppProvider";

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
 * @ignore - internal component.
 */
export default function NextAppProviderApp(props: AppProviderProps) {
  /** Current pathname. */
  const pathname = usePathname();
  /** Current search parameters. */
  const searchParams = useSearchParams();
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

  return <AppProvider {...props} router={routerImpl} />;
}
