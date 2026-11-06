import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import { CustomExample, UsageExample } from "./_examples";
import customExample from "./_examples/GeoMapControls-custom?raw";
import usageExample from "./_examples/GeoMapControls-usage?raw";
import { geoMapControlsNavItem } from "./item";

export const metadata = pageMetadata(geoMapControlsNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMapZoomControl"
        overridePath="/components/GeoMapZoomControl/geoMapZoomControlOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        Controls are MUI components placed on the map. Add only the ones you
        need, wherever you need them.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Every control takes a <Code>position</Code>: a corner (
            <Code>&quot;topleft&quot;</Code>, <Code>&quot;topright&quot;</Code>,{" "}
            <Code>&quot;bottomleft&quot;</Code>,{" "}
            <Code>&quot;bottomright&quot;</Code>), the middle of an edge (
            <Code>&quot;topcenter&quot;</Code>,{" "}
            <Code>&quot;bottomcenter&quot;</Code>,{" "}
            <Code>&quot;middleleft&quot;</Code>,{" "}
            <Code>&quot;middleright&quot;</Code>), or{" "}
            <Code>&quot;none&quot;</Code> to render it in place, outside the
            map, inside the same <Code>GeoMapProvider</Code>. Controls with
            several buttons also take <Code>orientation</Code>.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>GeoMapZoomControl</Code>: zoom buttons, disabled at the
                map&apos;s zoom limits.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>GeoMapScaleControl</Code>: a scale bar in{" "}
                <Code>&quot;metric&quot;</Code>,{" "}
                <Code>&quot;imperial&quot;</Code>, or{" "}
                <Code>&quot;both&quot;</Code> units. It updates when the map
                stops moving or zooming, as Leaflet&apos;s scale control does.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>GeoMapCoordinates</Code>: the position of the map centre
                or, with <Code>source=&quot;cursor&quot;</Code>, the pointer, in{" "}
                <Code>&quot;decimal&quot;</Code>, <Code>&quot;DDM&quot;</Code>,
                or <Code>&quot;DMS&quot;</Code> format. Use{" "}
                <Code>formatter</Code> for other formats such as MGRS. The
                readout updates at most once per animation frame.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>GeoMapLayerControl</Code> and{" "}
                <Code>GeoMapLoadingIndicator</Code> (Layers),{" "}
                <Code>GeoMapFocusControl</Code> (Devices),{" "}
                <Code>GeoMapDrawControl</Code> and{" "}
                <Code>GeoMapFitBoundsControl</Code> (Shapes &amp; Drawing), and{" "}
                <Code>GeoMapDownloadControl</Code> (Offline Maps) are covered on
                their own pages.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-custom`} level={1}>
            Custom controls
          </SectionHeading>
          <Typography>
            Wrap your own UI in <Code>GeoMapControl</Code> to place it on the
            map. Clicks and scrolls inside it don&apos;t reach the map. Read and
            change the map with <Code>useGeoMap()</Code>.
          </Typography>
          <CodePreview code={customExample} language="tsx">
            <CustomExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/controls" />
    </Stack>
  );
}
