import NextLink from "next/link.js";
import { usePathname, useRouter, useSearchParams } from "next/navigation.js";
import { forwardRef, useCallback, useMemo } from "react";

import { LinkProps } from "../../components/Link";
import { Navigate, Router } from "../../types/router";
import AppProvider, { AppProviderProps } from "./AppProvider";

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function LinkRef(props, ref) {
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
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { push, replace } = useRouter();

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

  const routerImpl = useMemo<Router>(
    () => ({
      pathname,
      searchParams,
      navigate,
      Link,
    }),
    [pathname, navigate, searchParams]
  );

  return <AppProvider router={routerImpl} {...props} />;
}
