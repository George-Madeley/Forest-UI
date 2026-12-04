import Grid from "@mui/material/Grid";
import { Route } from "next";

import TileButton from "~/components/TileButton";
import { NavigationItemExt } from "~/types/global";

import { geoMapGuideItems } from "../../../item";
import { geoMapInstallationNavItem } from "../../Installation/item";

const tiles: NavigationItemExt<Route>[] = [
  geoMapInstallationNavItem,
  ...geoMapGuideItems,
];

export default function GuideTiles() {
  return (
    <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
      {tiles.map((tile) => (
        <Grid key={tile.href} size={4}>
          <TileButton href={tile.href} item={tile} sx={{ height: "100%" }} />
        </Grid>
      ))}
    </Grid>
  );
}
