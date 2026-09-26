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
  href: string;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function Link(props, ref) {
    const { children, href, onClick, history, ...rest } = props;
    const routerContext = useRouter();

    const handleLinkClick = useMemo(() => {
      if (!routerContext) {
        return onClick;
      }
      return (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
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
