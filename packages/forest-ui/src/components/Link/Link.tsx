"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import {
  AnchorHTMLAttributes,
  forwardRef,
  MouseEvent,
  useContext,
  useMemo,
} from "react";

import routerContext from "../../contexts/routerContext";
import { mergeClasses } from "../../utils/classes";
import linkClasses, { LinkClasses, linkName } from "./linkClasses";

/**
 * Props of {@link Link}.
 */
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<LinkClasses>;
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
 * The themed `<a>` element.
 */
const LinkRoot = styled("a", { name: linkName, slot: "root" })({});

/**
 * Anchor element that navigates through the app's router when one is
 * provided, falling back to a native link otherwise.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function Link(inProps, ref) {
    /** Props merged with the theme's default props for `ForestLink`. */
    const props = useThemeProps({ props: inProps, name: linkName });
    /** Link-specific props; `rest` is forwarded to the `<a>` element. */
    const {
      children,
      href,
      onClick,
      history,
      className,
      classes: classesProp,
      ...rest
    } = props;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(linkClasses, classesProp);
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
      <LinkRoot
        href={href}
        ref={ref}
        {...rest}
        className={[classes.root, className].filter(Boolean).join(" ")}
        onClick={handleLinkClick}
      >
        {children}
      </LinkRoot>
    );
  }
);

export default Link;
