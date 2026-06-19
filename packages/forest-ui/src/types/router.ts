import { ComponentType } from "react";

import { LinkProps } from "../components/Link";

export interface NavigateOptions {
  history?: "auto" | "push" | "replace";
}

export type Navigate = (url: string | URL, options?: NavigateOptions) => void;

/**
 * Abstract router used by Toolpad components.
 */
export interface Router {
  pathname: string;
  searchParams: URLSearchParams;
  navigate: Navigate;
  Link?: ComponentType<LinkProps>;
}
