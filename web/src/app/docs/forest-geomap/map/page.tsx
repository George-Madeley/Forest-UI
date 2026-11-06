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

import { ProviderExample, UsageExample } from "./_examples";
import providerExample from "./_examples/GeoMap-provider?raw";
import usageExample from "./_examples/GeoMap-usage?raw";
import { geoMapMapNavItem } from "./item";

export const metadata = pageMetadata(geoMapMapNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMap"
        overridePath="/components/GeoMap/geoMapOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        <Code>GeoMap</Code> renders the map. Add the layers, devices, shapes,
        and controls you need as its children, and share its state with the rest
        of your app through <Code>GeoMapProvider</Code>.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            A map needs at least one layer. <Code>center</Code> and{" "}
            <Code>zoom</Code> set the initial view only; move the map later
            through <Code>useGeoMap().map</Code>. With{" "}
            <Code>scrollWheelZoom=&quot;focus&quot;</Code>, the scroll wheel
            only zooms once the map has been clicked, so the page can scroll
            past it. Unlike <Code>center</Code> and <Code>zoom</Code>,{" "}
            <Code>scrollWheelZoom</Code> can be changed after the map is
            created.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>Other props:</Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>minZoom</Code> and <Code>maxZoom</Code> limit zooming
                (default 2 and 18), and <Code>maxBounds</Code> stops the user
                panning off the edge of the world. Pass <Code>false</Code> to
                remove it.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                The map is 400px tall by default. Change it with <Code>sx</Code>
                .
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>zoomControl</Code> shows Leaflet&apos;s own zoom buttons.
                Prefer <Code>GeoMapZoomControl</Code>, which follows the theme.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>attributionPrefix</Code> changes the text before the layer
                attributions, and <Code>mapOptions</Code> passes any other
                Leaflet map option.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-provider`} level={1}>
            Shared state
          </SectionHeading>
          <Typography>
            <Code>GeoMapProvider</Code> holds the map&apos;s state. Wrap a{" "}
            <Code>GeoMap</Code> and any of your own UI in one provider to
            control the map from outside it, and read the state with{" "}
            <Code>useGeoMap()</Code>. A <Code>GeoMap</Code> without a provider
            creates its own.
          </Typography>
          <CodePreview code={providerExample} language="tsx">
            <ProviderExample />
          </CodePreview>
          <Typography>
            <Code>useGeoMap()</Code> returns:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>map</Code>: the Leaflet map, or <Code>null</Code> until it
                has mounted.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>baseLayer</Code>, <Code>focus</Code>, and{" "}
                <Code>drawMode</Code> with their setters: the active base layer,
                the followed device, and the drawing tool. Each can be
                controlled from the provider, e.g. <Code>focus</Code> with{" "}
                <Code>onFocusChange</Code>. The setters keep the same identity
                across renders, even when the change callbacks are inline
                functions.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>layers</Code>: the registered layers.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>fitFeatures()</Code>: fits shapes and/or devices into
                view.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>selectedVertex</Code> and{" "}
                <Code>deleteSelectedVertex()</Code>: the vertex selected on an
                editable shape.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/map" />
    </Stack>
  );
}
