import { NavigationItem } from "@forest/ui/types/navigation";
import Grid from "@mui/material/Grid";
import { ComponentType } from "react";

import ContentsTile from "~/components/contents/ContentsTile";
import { NavigationItemExt } from "~/types/global";

interface ContentsGridProps<TRoute extends string> {
  /**
   * The pages to link to; headers and dividers among them are skipped.
   */
  items: NavigationItem<TRoute>[];
  /**
   * Illustration of pages without their own.
   */
  fallbackIllustration?: ComponentType;
}

/**
 * A responsive grid of cards linking to docs pages.
 */
export default function ContentsGrid<TRoute extends string>({
  items,
  fallbackIllustration,
}: ContentsGridProps<TRoute>) {
  return (
    <Grid component="ul" container spacing={2} sx={{ m: 0, p: 0 }}>
      {items
        .filter(
          (item): item is NavigationItemExt<TRoute> =>
            item.kind !== "header" && item.kind !== "divider"
        )
        .map((item) => (
          <Grid
            component="li"
            key={item.href}
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{ listStyle: "none" }}
          >
            <ContentsTile
              fallbackIllustration={fallbackIllustration}
              item={item}
            />
          </Grid>
        ))}
    </Grid>
  );
}
