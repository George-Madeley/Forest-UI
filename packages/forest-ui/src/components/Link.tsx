import { forwardRef } from "react";
import { Link as ReactRouterLink } from "react-router";

import { LinkProps } from "@mui/material/Link";

/**
 * Combination of the Mui '<Link />` component and the react-router link.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  function Link(props, ref) {
    const { href, ...rest } = props;
    return <ReactRouterLink ref={ref} to={href ?? ""} {...rest} />;
  }
);

export default Link;
