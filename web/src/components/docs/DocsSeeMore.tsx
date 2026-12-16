import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";

import ReferenceLinks from "~/components/reference/ReferenceLinks";
import TocHeading from "~/components/toc/TocHeading";
import { allApiModules } from "~/utils/api";

interface DocsSeeMoreProps {
  /**
   * Route of the guide page; lists the API pages of the exports it covers
   */
  href: Route;
}

/**
 * "See more" section closing a guide page, linking to the API pages of the
 * values and types the guide covers.
 */
export default function DocsSeeMore(props: DocsSeeMoreProps) {
  const modules = allApiModules.filter((module) =>
    module.symbols.some((symbol) => symbol.guideHref === props.href)
  );
  if (!modules.length) return null;

  return (
    <Stack spacing={2}>
      <TocHeading id="see-more">See more</TocHeading>
      <Typography>
        The API reference documents the props, signatures, CSS classes, and
        dependencies of each value and type used on this page.
      </Typography>
      <ReferenceLinks modules={modules} />
    </Stack>
  );
}
