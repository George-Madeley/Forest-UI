import Grid from "@mui/material/Grid";

import Section from "~/components/layout/Section";
import TileButton from "~/components/TileButton";

import { modulesNavItem } from "./item";

export default function Page() {
  return (
    <Section id="modules" title="Modules">
      <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
        {modulesNavItem.children
          ?.map((item, index) => {
            if (item.kind === "page" || item.kind === undefined) {
              return (
                <Grid key={index} size={4}>
                  <TileButton
                    href={`/forest-ui/${modulesNavItem.segment}/${item.segment}`}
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
