import { getItemTitle } from "@forest/ui/utils/navigation";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import ContentsGrid from "~/components/ContentsGrid";
import SectionHeading from "~/components/layout/SectionHeading";
import { NavigationItemExt } from "~/types/global";

interface ContentsSectionProps<TRoute extends string> {
  /**
   * The category: its pages become cards, and its illustration stands in for
   * pages without one.
   */
  section: NavigationItemExt<TRoute>;
}

/**
 * A docs category's heading, with how many pages it has, above cards linking
 * to each page.
 */
export default function ContentsSection<TRoute extends string>({
  section,
}: ContentsSectionProps<TRoute>) {
  const title = getItemTitle(section);
  const items = section.children ?? [];

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <SectionHeading id={title.toLowerCase()}>{title}</SectionHeading>
        <Chip label={items.length} size="small" />
      </Stack>
      <ContentsGrid fallbackIllustration={section.illustration} items={items} />
    </Stack>
  );
}
