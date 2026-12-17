"use client";

import CircularProgress from "@mui/material/CircularProgress";
import { styled, useThemeProps } from "@mui/material/styles";
import { ReactNode, useEffect } from "react";

import useRouter from "../../hooks/useRouter";
import { mergeClasses } from "../../utils/classes";
import authGuardClasses, {
  AuthGuardClasses,
  AuthGuardClassKey,
  authGuardName,
} from "./authGuardClasses";

/**
 * AuthGuard props.
 */
export interface AuthGuardProps {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<AuthGuardClasses>;
  /**
   * Whether the user is signed in; `undefined` while that is still being
   * checked, e.g. while a stored token is validated.
   */
  isAuthenticated: boolean | undefined;
  /**
   * Where to send a user who isn't signed in.
   * @default "/login"
   */
  redirectTo?: string;
  /**
   * The query parameter of `redirectTo` that holds the page to come back to,
   * or `null` to leave it out. Read it back with `getAuthReturnPath`.
   * @default "redirect"
   */
  returnParam?: string | null;
  /**
   * Shown while signing in is checked and while redirecting; `null` shows
   * nothing.
   * @default a full-height spinner
   */
  fallback?: ReactNode;
  /**
   * The protected content, rendered only once the user is signed in.
   */
  children?: ReactNode;
}

/**
 * The default fallback
 */
const AuthGuardFallback = styled("div", {
  name: authGuardName,
  slot: "fallback" satisfies AuthGuardClassKey,
})({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100dvh",
});

/**
 * The default fallback's spinner
 */
const AuthGuardProgress = styled(CircularProgress, {
  name: authGuardName,
  slot: "progress" satisfies AuthGuardClassKey,
})({});

/**
 * Builds the URL that sends a signed-out user to `redirectTo`, remembering
 * the page they were on.
 *
 * @param redirectTo - The sign-in page.
 * @param returnParam - The query parameter for the page, or `null` for none.
 * @param returnPath - The page to come back to.
 * @returns The URL.
 */
export function getAuthRedirect(
  redirectTo: string,
  returnParam: string | null,
  returnPath: string
): string {
  if (returnParam === null) return redirectTo;
  /** `redirectTo` before and after its `#`, so the query goes before it. */
  const [url, hash] = redirectTo.split(/(?=#)/);
  /** Joins the parameter to any query `redirectTo` already has. */
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${encodeURIComponent(returnParam)}=${encodeURIComponent(returnPath)}${hash ?? ""}`;
}

/**
 * Options of {@link getAuthReturnPath}.
 */
export interface AuthReturnPathOptions {
  /**
   * The query parameter `AuthGuard` put the page in.
   * @default "redirect"
   */
  returnParam?: string;
  /**
   * Where to go when there is no usable page to return to.
   * @default "/"
   */
  fallback?: string;
}

/**
 * Reads the page to return to after signing in, which `AuthGuard` put in
 * the sign-in page's query. Only paths on the same site are returned, so a
 * crafted link can't send the user elsewhere after signing in.
 *
 * @param searchParams - The sign-in page's query, e.g. `useRouter().searchParams`.
 * @param options - The parameter to read and the fallback.
 * @returns The path to navigate to.
 */
export function getAuthReturnPath(
  searchParams: URLSearchParams,
  options: AuthReturnPathOptions = {}
): string {
  /** The options, with defaults. */
  const { returnParam = "redirect", fallback = "/" } = options;
  /** The page in the query, if any. */
  const path = searchParams.get(returnParam);
  /** Whether it is a path on this site, not `//host` or `/\host`. */
  const isLocal =
    path !== null && path.startsWith("/") && !/^\/[/\\]/.test(path);
  return isLocal ? path : fallback;
}

/**
 * Renders its children only for a signed-in user. While `isAuthenticated`
 * is `undefined` it shows `fallback`; once it is `false` it replaces the
 * current page with `redirectTo`, adding the current page (path and query)
 * as `returnParam`. Works with any router through `RouterProvider` or an
 * `AppProvider`. The theme's `ForestAuthGuard` entry can default its props and
 * style its default fallback.
 *
 * @param inProps - The component props.
 * @returns The children, or the fallback.
 */
export default function AuthGuard(inProps: AuthGuardProps) {
  /** Props merged with the theme's default props. */
  const themedProps: AuthGuardProps = useThemeProps({
    props: inProps,
    name: authGuardName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(authGuardClasses, themedProps.classes);
  /** The props, with defaults. */
  const {
    isAuthenticated,
    redirectTo = "/login",
    returnParam = "redirect",
    fallback = (
      <AuthGuardFallback className={classes.fallback}>
        <AuthGuardProgress
          aria-label="Checking sign-in"
          className={classes.progress}
        />
      </AuthGuardFallback>
    ),
    children,
  } = themedProps;
  /** The current page and the navigation to the sign-in page. */
  const { pathname, searchParams, navigate } = useRouter();
  /** The current page's query, without its `?`. */
  const query = searchParams.toString();
  /** Where to send a signed-out user. */
  const target = getAuthRedirect(
    redirectTo,
    returnParam,
    query ? `${pathname}?${query}` : pathname
  );

  useEffect(() => {
    if (isAuthenticated === false) navigate(target, { history: "replace" });
  }, [isAuthenticated, navigate, target]);

  return isAuthenticated ? children : fallback;
}
