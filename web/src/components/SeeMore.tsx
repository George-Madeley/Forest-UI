import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";

import ApiPageLinks from "~/components/api/ApiPageLinks";
import SectionHeading from "~/components/layout/SectionHeading";
import { allApiModules } from "~/utils/api";

interface SeeMoreProps {
  /**
   * Route of the guide page; lists the API pages of the exports it covers
   */
  href: Route;
}

/**
 * "See more" section closing a guide page, linking to the API pages of the
 * values and types the guide covers.
 */
export default function SeeMore(props: SeeMoreProps) {
  const modules = allApiModules.filter((module) =>
    module.symbols.some((symbol) => symbol.guideHref === props.href)
  );
  if (!modules.length) return null;

  return (
    <Stack spacing={2}>
      <SectionHeading id="see-more">See more</SectionHeading>
      <Typography>
        The API reference documents the props, signatures, CSS classes, and
        dependencies of each value and type used on this page.
      </Typography>
      <ApiPageLinks modules={modules} />
    </Stack>
  );
}
