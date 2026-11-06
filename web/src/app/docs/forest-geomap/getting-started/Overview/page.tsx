import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Route } from "next";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import TileButton from "~/components/TileButton";
import { NavigationItemExt } from "~/types/global";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import { geoMapGuideItems } from "../../item";
import { UsageExample } from "../../map/_examples";
import usageExample from "../../map/_examples/GeoMap-usage?raw";
import { geoMapInstallationNavItem } from "../Installation/item";
import { geoMapOverviewNavItem } from "./item";

export const metadata = pageMetadata(geoMapOverviewNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);
  const tiles: NavigationItemExt<Route>[] = [
    geoMapInstallationNavItem,
    ...geoMapGuideItems,
  ];

  return (
    <Stack spacing={4}>
      <Typography variant="subtitle1">
        Forest GeoMap is a map library for web apps. It is built on Leaflet and
        Forest UI and themed with MUI.
      </Typography>
      <Typography>
        A map is assembled from small components. Pick the layers, devices,
        shapes, and controls you need, and leave the rest out:
      </Typography>
      <CodePreview code={usageExample} language="tsx">
        <UsageExample />
      </CodePreview>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-features`}>Features</SectionHeading>
        <List dense>
          <BulletListItem>
            <Typography>
              Raster, vector, WMS, and WMTS map layers, with a layer switcher.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              Device markers with custom icons, popups, accuracy circles,
              trails, and a follow mode.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              Circles, polygons, lines, and rectangles that users can edit and
              draw.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              Zoom, scale, coordinate, and download controls that you can place
              anywhere on the map, or outside it.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              Maps saved in the browser for use without a network.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              Every component follows your MUI theme, including dark mode, and
              accepts theme default props.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          It replaces the map components that each app used to build separately.
          Import components from <Code>@forest/geomap</Code>.
        </Typography>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-next`}>Next steps</SectionHeading>
        <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
          {tiles.map((tile) => (
            <Grid key={tile.href} size={4}>
              <TileButton
                href={tile.href}
                item={tile}
                sx={{ height: "100%" }}
              />
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Stack>
  );
}
