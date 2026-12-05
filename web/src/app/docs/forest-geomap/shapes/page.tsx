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

import { DrawingExample, EditingExample, UsageExample } from "./_examples";
import drawingExample from "./_examples/GeoMapShapes-drawing?raw";
import editingExample from "./_examples/GeoMapShapes-editing?raw";
import usageExample from "./_examples/GeoMapShapes-usage?raw";
import { geoMapShapesNavItem } from "./item";

export const metadata = pageMetadata(geoMapShapesNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMapDrawControl"
        overridePath="/components/GeoMapDrawControl/geoMapDrawControlOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        <Code>GeoMapCircle</Code>, <Code>GeoMapPolygon</Code>,{" "}
        <Code>GeoMapPolyline</Code>, and <Code>GeoMapRectangle</Code> draw
        shapes such as geozones. Users can edit them with drag handles and draw
        new ones with <Code>GeoMapDraw</Code>.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Positions are <Code>[latitude, longitude]</Code> pairs and circle
            radii are in metres. Every shape takes its own <Code>color</Code> (a
            palette key or any CSS colour, primary by default),{" "}
            <Code>dashed</Code>, <Code>weight</Code>, <Code>fillOpacity</Code>,{" "}
            <Code>popup</Code>, <Code>tooltip</Code>, <Code>hidden</Code>, and{" "}
            <Code>onClick</Code>. To change the default for every shape of a
            type, set its <Code>defaultProps</Code> in the theme.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-editing`} level={1}>
            Editing
          </SectionHeading>
          <Typography>
            With <Code>editable</Code>, shapes show drag handles and report
            changes through <Code>onChange</Code> when a handle is dropped.
            Coordinates are not rounded. The shape follows its props, so if{" "}
            <Code>onChange</Code> doesn&apos;t update them, the edit is rejected
            and the handle snaps back.
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                Circles: drag the centre to move the circle and the east handle
                to resize it.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Polygons and lines: drag a vertex to move it, drag the faded
                handle between two vertices to add one, and right-click a vertex
                to delete it. You can also click a vertex to select it, then
                press Delete or use the draw control&apos;s delete button.
                Adding or deleting a vertex clears that shape&apos;s selection.{" "}
                <Code>minVertices</Code> and <Code>maxVertices</Code> limit the
                vertex count.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>Rectangles: drag a corner to resize.</Typography>
            </BulletListItem>
          </List>
          <Typography>
            Handles also work from the keyboard. Tab moves between them, the
            arrow keys move the focused handle by 10 pixels (1 with Shift), and
            Enter or Space selects a vertex, ready for Delete. Each handle has a
            name for screen readers, such as &quot;Vertex 2 of 5&quot; or
            &quot;Insert vertex&quot;.
          </Typography>
          <CodePreview code={editingExample} language="tsx">
            <EditingExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-drawing`} level={1}>
            Drawing
          </SectionHeading>
          <Typography>
            <Code>GeoMapDrawControl</Code> chooses a drawing tool and{" "}
            <Code>GeoMapDraw</Code> lets the user draw it. Finished shapes are
            passed to <Code>onCreate</Code>; store them and render them
            yourself. <Code>modes</Code> limits the tools on offer.
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                Circles and rectangles take two clicks: the centre or a corner,
                then the edge or opposite corner.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Polygons and lines take a click per vertex. Finish by clicking
                the first vertex (polygons) or the last point (lines), or by
                pressing Enter.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Right-click or Backspace removes the last point. Escape cancels
                the shape, and a second Escape stops drawing.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                From the keyboard: choosing a tool in{" "}
                <Code>GeoMapDrawControl</Code> moves focus to the map. Pan with
                the arrow keys and press Space to add a point at the centre of
                the map.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>GeoMapFitBoundsControl</Code> (or{" "}
            <Code>useGeoMap().fitFeatures()</Code>) zooms to the shapes and/or
            devices on the map; like the other controls, its button shows its
            label in a tooltip. <Code>toGeoJSON</Code> and{" "}
            <Code>fromGeoJSON</Code> from{" "}
            <Code>@forest/geomap/utils/geoMap</Code> convert shapes; a circle
            becomes a <Code>Point</Code> with a <Code>radius</Code> property.
            Shapes have no holes, so <Code>fromGeoJSON</Code> keeps only a
            polygon&apos;s outer ring. Shapes that cross the antimeridian (180°
            longitude) are not split, so their longitudes can fall outside -180
            to 180.
          </Typography>
          <CodePreview code={drawingExample} language="tsx">
            <DrawingExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-custom`} level={1}>
            Custom shapes
          </SectionHeading>
          <Typography>
            <Code>GeoMapHandle</Code>, <Code>GeoMapVertexHandles</Code>, and{" "}
            <Code>useGeoMapShape</Code> provide the handles, styling, and
            registration the built-in shapes use, for building your own editable
            shapes.
          </Typography>
          <CodeBlock language="tsx">
            {`<GeoMapHandle
  color="#1976d2"
  position={[51.5, -0.09]}
  onDragEnd={(position) => setPoint(position)}
/>`}
          </CodeBlock>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/shapes" />
    </Stack>
  );
}
