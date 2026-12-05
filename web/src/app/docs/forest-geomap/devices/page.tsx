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

import { FollowExample, UsageExample } from "./_examples";
import followExample from "./_examples/GeoMapDevices-follow?raw";
import usageExample from "./_examples/GeoMapDevices-usage?raw";
import { geoMapDevicesNavItem } from "./item";

export const metadata = pageMetadata(geoMapDevicesNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="GeoMapDevice"
        overridePath="/components/GeoMapDevice/geoMapDeviceOverrides"
        packageName="@forest/geomap"
      />
      <Typography variant="subtitle1">
        <Code>GeoMapDevice</Code> marks the location of a device. Each device
        can have its own icon, colour, popup, tooltip, accuracy circle, and
        trail, and the map can follow it as it moves.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Give each device a unique <Code>id</Code> and a{" "}
            <Code>position</Code> as <Code>[latitude, longitude]</Code>. When{" "}
            <Code>position</Code> is <Code>null</Code>, for example without a
            GNSS fix, nothing is drawn.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>variant</Code> picks the marker:{" "}
                <Code>&quot;pin&quot;</Code> (default),{" "}
                <Code>&quot;puck&quot;</Code> (default when <Code>heading</Code>{" "}
                is set, with an arrow), or <Code>&quot;none&quot;</Code> for the
                icon alone, rotated by <Code>heading</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>icon</Code> takes any React node, such as an MUI icon.{" "}
                <Code>iconUrl</Code> takes an image, and <Code>tintIcon</Code>{" "}
                recolours a single-colour image to match the device.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>color</Code> takes a palette key or any CSS colour. Icons
                in pins and pucks use a contrasting colour unless{" "}
                <Code>iconColor</Code> is set.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>popup</Code> opens on click, <Code>tooltip</Code> shows on
                hover (or always, with <Code>tooltipPermanent</Code>), and{" "}
                <Code>onClick</Code> reports clicks. The marker is a button
                named by <Code>title</Code>, or by the tooltip when it is text,
                or by the <Code>id</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>accuracy</Code> draws a dashed circle with that radius in
                metres.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-follow`} level={1}>
            Following a device
          </SectionHeading>
          <Typography>
            Calling <Code>setFocus(id)</Code> from <Code>useGeoMap()</Code>, or
            pressing <Code>GeoMapFocusControl</Code>, makes the map follow a
            device. The map zooms in to at least <Code>focusZoom</Code> (16 by
            default) and then pans with each new position. Dragging the map
            stops following. With <Code>autoFocus</Code>, a device is followed
            whenever it gets a position after having none. <Code>trail</Code>{" "}
            draws the previous positions, and <Code>trailLength</Code> limits
            how many.
          </Typography>
          <CodePreview code={followExample} language="tsx">
            <FollowExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-geomap/devices" />
    </Stack>
  );
}
