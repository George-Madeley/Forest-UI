import NextLink from "next/link.js";
import { useRouter } from "next/router.js";
import { forwardRef, useCallback, useMemo } from "react";

import { LinkProps } from "../../components/Link";
import { Navigate, Router as AppRouter } from "../../types/router"; // <-- your type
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

function asArray<T>(maybeArray: T | T[]): T[] {
  return Array.isArray(maybeArray) ? maybeArray : [maybeArray];
}

export default function NextAppProviderPages(props: AppProviderProps) {
  const { push, replace, asPath, query } = useRouter();

  const search = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(query ?? {}).forEach(([key, value]) => {
      asArray(value ?? []).forEach((v) => params.append(key, String(v)));
    });
    return params.toString();
  }, [query]);

  const searchParams = useMemo(() => new URLSearchParams(search), [search]);

  const navigate = useCallback<Navigate>(
    (url, { history = "auto" } = {}) => {
      if (history === "auto" || history === "push") return push(String(url));
      if (history === "replace") return replace(String(url));
      throw new Error(`Invalid history option: ${history}`);
    },
    [push, replace]
  );

  const routerImpl = useMemo<AppRouter>(
    () => ({
      pathname: asPath.split("?")[0],
      searchParams,
      navigate,
      Link,
    }),
    [asPath, navigate, searchParams]
  );

  return <AppProvider router={routerImpl} {...props} />;
}
