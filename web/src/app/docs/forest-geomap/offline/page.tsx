import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import { UsageExample } from "./_examples";
import usageExample from "./_examples/GeoMapOffline-usage?raw";
import { geoMapOfflineNavItem } from "./item";

export const metadata = pageMetadata(geoMapOfflineNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMapDownloadControl"
        overridePath="/components/GeoMapDownloadControl/geoMapDownloadControlOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        Map tiles can be saved in the browser (IndexedDB) so maps can be viewed
        without a network connection. This works for raster, WMS, WMTS, and
        vector layers.
      </Typography>
      <Alert severity="warning">
        <AlertTitle>Check the tile server&apos;s usage policy</AlertTitle>
        Many public tile servers, including OpenStreetMap&apos;s, forbid bulk
        downloads. Save tiles from your own servers, and keep{" "}
        <Code>maxTiles</Code> low for public ones. Servers must also allow
        cross-origin requests (CORS).
      </Alert>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Set <Code>offline</Code> on a layer to load its saved tiles. Tiles
            are saved under the layer&apos;s <Code>name</Code>.
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>&quot;cache-first&quot;</Code> uses saved tiles and the
                network for the rest.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>&quot;network-first&quot;</Code> uses the network and
                falls back to saved tiles when it fails.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>GeoMapDownloadControl</Code> saves the current view of the
            active base layer between two zoom levels. It shows the number of
            tiles first, and refuses downloads over <Code>maxTiles</Code>. Its
            panel is a dialog for screen readers, which announce the tile count
            and progress as they change; the <Code>minZoom</Code> and{" "}
            <Code>maxZoom</Code> labels name the slider&apos;s thumbs.{" "}
            <Code>GeoMapOfflineList</Code> lists what is saved and how much
            storage it uses, refreshing at most every 2 seconds while tiles are
            being saved. Zoom in to a small area before downloading in this
            example.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Alert severity="info">
            Vector layers save their data tiles up to <Code>maxDataZoom</Code>{" "}
            (15 by default) and reuse them at higher zooms, so deep zoom levels
            cost nothing extra. Layers loading a PMTiles archive can&apos;t be
            saved.
          </Alert>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-hook`} level={1}>
            Your own download UI
          </SectionHeading>
          <Typography>
            <Code>useGeoMapOffline(layerName?)</Code> provides what the control
            uses: <Code>estimate</Code>, <Code>download</Code>,{" "}
            <Code>cancel</Code>, <Code>clear</Code>, <Code>progress</Code>, and{" "}
            <Code>savedCount</Code>. Without a <Code>layerName</Code> it uses
            the active base layer.
          </Typography>
          <CodeBlock language="tsx">
            {`const offline = useGeoMapOffline("osm");

offline.estimate(12, 14); // tiles needed for the current view
await offline.download({ minZoom: 12, maxZoom: 14 });`}
          </CodeBlock>
          <Typography>
            Outside React, <Code>downloadTiles</Code> from{" "}
            <Code>@forest/geomap/utils/geoMapOffline</Code> and the store
            functions in <Code>@forest/geomap/utils/geoMapTileStore</Code> do
            the same. <Code>@forest/geomap/utils/geoMapTiles</Code>, which
            counts and lists the tiles an area needs, and the tile store
            don&apos;t import Leaflet, so they can also be imported on the
            server. <Code>geoMapOffline</Code> imports Leaflet, so it only runs
            in the browser. Areas that cross the antimeridian, written with a
            west edge east of the east edge or with longitudes beyond ±180, are
            split in two (<Code>splitBounds</Code>), so the tiles on both sides
            are counted and saved.
          </Typography>
          <Typography>
            Downloaded tiles are saved in batches, one transaction each. If a
            batch can&apos;t be saved, for example because the browser&apos;s
            storage is full, its tiles count as <Code>failed</Code> rather than{" "}
            <Code>done</Code>, so <Code>done</Code> only counts tiles that are
            actually saved. To save tiles yourself, use <Code>putTiles</Code>{" "}
            for many tiles at once; it resolves once they are committed.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/offline" />
    </Stack>
  );
}
