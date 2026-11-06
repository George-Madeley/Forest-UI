import { NavigationItem } from "@forest/ui/types/navigation";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { Route } from "next";

import SectionHeading from "~/components/layout/SectionHeading";
import TileButton from "~/components/TileButton";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import { componentsNavItem } from "./item";

export const metadata = pageMetadata(componentsNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Stack spacing={2}>
      <SectionHeading id={pageId}>Components</SectionHeading>
      <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
        {componentsNavItem.children
          ?.map((item: NavigationItem<Route>, index: number) => {
            if (item.kind === "page" || item.kind === undefined) {
              return (
                <Grid key={index} size={4}>
                  <TileButton
                    href={item.href}
                    item={item}
                    sx={{
                      height: "100%",
                      aspectRatio: { xs: "unset", sm: 5 / 3 },
                      overflow: "hidden",
                    }}
                  />
                </Grid>
              );
            }
            return null;
          })
          .filter((item) => item !== null)}
      </Grid>
    </Stack>
  );
}
