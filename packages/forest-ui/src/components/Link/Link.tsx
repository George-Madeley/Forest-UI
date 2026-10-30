import { AnchorHTMLAttributes, forwardRef, MouseEvent, useMemo } from "react";

import useRouter from "../../hooks/useRouter";

/**
 * @ignore - internal component.
 */
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * "replace" will replace the history stack with the URL being navigated to
   * "push" will push the URL being navigated to as a new entry onto the history stack
   * "auto" is the default and the mimics the "push" behaviour
   */
  history?: "auto" | "push" | "replace";
  /**
   * The URL to link to. When a router is provided, only its pathname is used
   * for client-side navigation.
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
    const routerContext = useRouter();

    /**
     * Click handler that routes client-side when a router is present, otherwise
     * the caller's `onClick` so the browser navigates natively.
     */
    const handleLinkClick = useMemo(() => {
      if (!routerContext) {
        return onClick;
      }
      return (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        /** Absolute URL resolved by the browser from the anchor's `href`. */
        const url = new URL(event.currentTarget.href);
        routerContext.navigate(url.pathname, { history });
        onClick?.(event);
      };
    }, [routerContext, onClick, history]);

    return (
      <a href={href} ref={ref} {...rest} onClick={handleLinkClick}>
        {children}
      </a>
    );
  }
);

export default Link;
