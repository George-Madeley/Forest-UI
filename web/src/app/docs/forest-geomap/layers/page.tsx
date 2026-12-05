import Alert from "@mui/material/Alert";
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

import { ServicesExample, UsageExample, VectorExample } from "./_examples";
import servicesExample from "./_examples/GeoMapLayers-services?raw";
import usageExample from "./_examples/GeoMapLayers-usage?raw";
import vectorExample from "./_examples/GeoMapLayers-vector?raw";
import { geoMapLayersNavItem } from "./item";

export const metadata = pageMetadata(geoMapLayersNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMapLayerControl"
        overridePath="/components/GeoMapLayerControl/geoMapLayerControlOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        Layers draw the map itself. Render them inside a <Code>GeoMap</Code>.
        One base layer is shown at a time, and overlays are drawn on top of it.
        Switching layers never removes devices or shapes.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Give every layer a unique <Code>name</Code> and a <Code>title</Code>{" "}
            for the layer control. A second layer with the same name replaces
            the first and logs a warning. The first base layer is shown until
            the user (or <Code>setBaseLayer</Code>) picks another. Set{" "}
            <Code>base=&#123;false&#125;</Code> to make an overlay, which the
            layer control can show and hide. Screen readers announce the
            control&apos;s base layers as radio items and its overlays as
            checkbox items, each with whether it is selected.{" "}
            <Code>GeoMapLoadingIndicator</Code> shows a progress bar while tiles
            load, named &quot;Loading map tiles&quot; for screen readers unless
            you pass an <Code>aria-label</Code>.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>Every layer accepts:</Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>attribution</Code>, <Code>minZoom</Code>,{" "}
                <Code>maxZoom</Code>, <Code>opacity</Code>, and{" "}
                <Code>zIndex</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>visible</Code>, <Code>defaultVisible</Code>, and{" "}
                <Code>onVisibleChange</Code> for overlays.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>offline</Code> to load tiles saved for offline use. See
                Offline Maps.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>GeoMapRasterLayer</Code> loads XYZ image tiles. Its{" "}
            <Code>url</Code> supports <Code>{"{s}"}</Code>, <Code>{"{z}"}</Code>
            , <Code>{"{x}"}</Code>, and <Code>{"{y}"}</Code>, with{" "}
            <Code>subdomains</Code>, <Code>maxNativeZoom</Code>,{" "}
            <Code>tileSize</Code>, and <Code>tms</Code>. Offline downloads build
            the same URLs Leaflet does, including <Code>{"{r}"}</Code>,{" "}
            <Code>{"{-y}"}</Code>, <Code>zoomOffset</Code>,{" "}
            <Code>zoomReverse</Code>, and <Code>detectRetina</Code>.
          </Typography>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-services`} level={1}>
            WMS and WMTS
          </SectionHeading>
          <Typography>
            <Code>GeoMapWmsLayer</Code> requests images from a Web Map Service
            with <Code>layers</Code>, <Code>styles</Code>, <Code>format</Code>,{" "}
            <Code>transparent</Code>, <Code>version</Code>, and extra{" "}
            <Code>params</Code>. Requests use the map&apos;s projection
            (EPSG:3857); for servers that only support EPSG:4326 pass{" "}
            <Code>crs=&#123;CRS.EPSG4326&#125;</Code> from Leaflet.
          </Typography>
          <Typography>
            <Code>GeoMapWmtsLayer</Code> requests tiles from a Web Map Tile
            Service with <Code>layer</Code>, <Code>tileMatrixSet</Code>,{" "}
            <Code>style</Code>, and <Code>format</Code>. Use{" "}
            <Code>requestEncoding=&quot;REST&quot;</Code> with the{" "}
            <Code>ResourceURL</Code> template from the capabilities document,
            and <Code>tileMatrix</Code> when tile matrix identifiers are not
            plain zoom numbers. The tile matrix set must use the Web Mercator
            grid.
          </Typography>
          <CodePreview code={servicesExample} language="tsx">
            <ServicesExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-vector`} level={1}>
            Vector
          </SectionHeading>
          <Typography>
            <Code>GeoMapVectorLayer</Code> draws vector tiles with
            protomaps-leaflet, from a PMTiles archive or a{" "}
            <Code>{"{z}/{x}/{y}"}</Code> URL using the Protomaps basemap schema.
            It switches between the light and dark <Code>flavor</Code> with the
            MUI colour scheme. Set <Code>flavor</Code> to{" "}
            <Code>&quot;white&quot;</Code>, <Code>&quot;grayscale&quot;</Code>,
            or <Code>&quot;black&quot;</Code>, or style it yourself with{" "}
            <Code>paintRules</Code> and <Code>labelRules</Code>.
          </Typography>
          <CodePreview code={vectorExample} language="tsx">
            <VectorExample />
          </CodePreview>
          <Alert severity="info">
            <Code>paintRules</Code>, <Code>labelRules</Code>, and WMTS{" "}
            <Code>tileMatrix</Code> recreate the layer when they change, so
            memoise them.
          </Alert>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-custom`} level={1}>
            Custom layers
          </SectionHeading>
          <Typography>
            Register any Leaflet layer with <Code>useGeoMapLayer</Code> to
            include it in the layer control:
          </Typography>
          <CodeBlock language="tsx">
            {`function HeatLayer(props: GeoMapLayerProps) {
  const layer = useMemo(() => createMyLeafletLayer(), []);
  useGeoMapLayer(layer, "raster", { base: false, ...props });
  return null;
}`}
          </CodeBlock>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/layers" />
    </Stack>
  );
}
