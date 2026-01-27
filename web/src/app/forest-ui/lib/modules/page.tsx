import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { modulesNavItem } from "./item";
import TileButton from "~/components/TileButton";

export default function Page() {
  return (
    <Stack>
      <Grid container columns={{ xs: 4, sm: 8, md: 12 }} spacing={2}>
        {modulesNavItem.children
          ?.map((item, index) => {
            if (item.kind === "page" || item.kind === undefined) {
              return (
                <Grid key={index} size={4}>
                  <TileButton
                    item={item}
                    href={`/forest-ui/${modulesNavItem.segment}/${item.segment}`}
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
