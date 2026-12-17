import { ComponentType } from "react";

import { LinkProps } from "../components/Link";

/**
 * Options for {@link Navigate}.
 */
export interface NavigateOptions {
  /**
   * How the navigation updates the history stack. `"auto"` and `"push"` add an entry, `"replace"` replaces the current one.
   *
   * @defaultValue "auto"
   */
  history?: "auto" | "push" | "replace";
}

/**
 * Navigates to the given URL.
 *
 * @param url - The destination URL.
 * @param options - Navigation options.
 */
export type Navigate = (url: string | URL, options?: NavigateOptions) => void;

/**
 * Abstract router used by the library's components, so they work with any
 * routing library.
 */
export interface Router {
  /**
   * The current URL path, without the query string.
   */
  pathname: string;
  /**
   * The current URL query parameters.
   */
  searchParams: URLSearchParams;
  /**
   * Navigates to a URL.
   */
  navigate: Navigate;
  /**
   * Router-specific link component used for navigation links.
   */
  Link?: ComponentType<LinkProps>;
}
