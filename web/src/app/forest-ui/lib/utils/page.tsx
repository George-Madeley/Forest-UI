import Grid from "@mui/material/Grid";

import Section from "~/components/layout/Section";
import TileButton from "~/components/TileButton";
import getPageId from "~/utils/getPageId";

import { utilsNavItem } from "./item";

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Section id={pageId} title="Utilities">
      <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
        {utilsNavItem.children
          ?.map((item, index) => {
            if (item.kind === "page" || item.kind === undefined) {
              return (
                <Grid key={index} size={4}>
                  <TileButton
                    href={`/forest-ui/${utilsNavItem.segment}/${item.segment}`}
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
    </Section>
  );
}
