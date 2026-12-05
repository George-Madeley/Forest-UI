"use client";

import {
  AnchorHTMLAttributes,
  forwardRef,
  MouseEvent,
  useContext,
  useMemo,
} from "react";

import routerContext from "../../contexts/routerContext";

/**
 * Props of {@link Link}.
 */
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * "replace" will replace the history stack with the URL being navigated to
   * "push" will push the URL being navigated to as a new entry onto the history stack
   * "auto" is the default and the mimics the "push" behaviour
   */
  history?: "auto" | "push" | "replace";
  /**
   * The URL to link to. When a router is provided, same-origin URLs are
   * navigated client-side, keeping their query string and hash.
   */
  href: string;
}

/**
 * Anchor element that navigates through the app's router when one is
 * provided, falling back to a native link otherwise.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function Link(props, ref) {
    /** Link-specific props; `rest` is forwarded to the `<a>` element. */
    const { children, href, onClick, history, ...rest } = props;
    /** Router adapter from `RouterProvider`, or falsy when no router is provided. */
    const router = useContext(routerContext);

    /**
     * Click handler that routes client-side when a router is present, otherwise
     * the caller's `onClick` so the browser navigates natively. Cross-origin
     * links, modified clicks, and new-tab or download targets are left to the
     * browser. The caller's `onClick` runs first and can cancel the navigation
     * with `event.preventDefault()`.
     */
    const handleLinkClick = useMemo(() => {
      if (!router) {
        return onClick;
      }
      return (event: MouseEvent<HTMLAnchorElement>) => {
        /** Absolute URL resolved by the browser from the anchor's `href`. */
        const url = new URL(event.currentTarget.href);
        if (
          url.origin !== window.location.origin ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          (event.currentTarget.target &&
            event.currentTarget.target !== "_self") ||
          event.currentTarget.hasAttribute("download")
        ) {
          onClick?.(event);
          return;
        }
        onClick?.(event);
        // As with a native link, the caller's onClick can cancel navigation.
        if (event.defaultPrevented) return;
        event.preventDefault();
        router.navigate(url.pathname + url.search + url.hash, { history });
      };
    }, [router, onClick, history]);

    return (
      <a href={href} ref={ref} {...rest} onClick={handleLinkClick}>
        {children}
      </a>
    );
  }
);

export default Link;
