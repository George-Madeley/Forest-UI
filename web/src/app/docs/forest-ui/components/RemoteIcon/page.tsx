import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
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

import CacheExample from "./_examples/RemoteIcon-cache";
import cacheExample from "./_examples/RemoteIcon-cache?raw";
import StatesExample from "./_examples/RemoteIcon-states";
import statesExample from "./_examples/RemoteIcon-states?raw";
import StylingExample from "./_examples/RemoteIcon-styling";
import stylingExample from "./_examples/RemoteIcon-styling?raw";
import UsageExample from "./_examples/RemoteIcon-usage";
import usageExample from "./_examples/RemoteIcon-usage?raw";
import { remoteIconNavItem } from "./item";

export const metadata = pageMetadata(remoteIconNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="RemoteIcon"
        overridePath="/components/RemoteIcon/remoteIconOverrides"
      />
      <Typography variant="subtitle1">
        <Code>RemoteIcon</Code> fetches an SVG from a URL and renders its{" "}
        <Code>&lt;path&gt;</Code> elements inside a Material UI{" "}
        <Code>SvgIcon</Code>. Use it for icons that are only known at runtime,
        such as icons served by a backend or a plugin, so they still follow the
        theme&apos;s icon colors and sizes.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Pass the location of the SVG with the <Code>url</Code> prop and a{" "}
            <Code>cache</Code> to share fetched icons between components.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>The SVG should:</Typography>
          <List>
            <BulletListItem>
              Use a <Code>0 0 24 24</Code> view box, like Material icons.
            </BulletListItem>
            <BulletListItem>
              Draw the icon with <Code>&lt;path&gt;</Code> elements only. Other
              shapes, such as <Code>&lt;circle&gt;</Code>, are ignored.
            </BulletListItem>
          </List>
          <Alert severity="info">
            <AlertTitle>Only path geometry is kept</AlertTitle>
            Only the <Code>d</Code> and <Code>fill-rule</Code> attributes of
            each path are rendered. Styles, colors and event handlers in the SVG
            are dropped, so the icon takes its color from the theme and a remote
            SVG cannot run scripts.
          </Alert>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-styling`} level={2}>
            Color and Size
          </SectionHeading>
          <Typography>
            <Code>RemoteIcon</Code> accepts every <Code>SvgIcon</Code> prop, so{" "}
            <Code>color</Code>, <Code>fontSize</Code> and <Code>sx</Code> work
            the same as on any Material UI icon.
          </Typography>
          <CodePreview code={stylingExample} language="tsx">
            <StylingExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-states`} level={2}>
            Loading and Fallback
          </SectionHeading>
          <Typography>
            <Code>loading</Code> is rendered while the SVG is being fetched and{" "}
            <Code>fallback</Code> when the request fails or the SVG has no
            paths. Both render nothing by default.
          </Typography>
          <CodePreview code={statesExample} language="tsx">
            <StatesExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-cache`} level={2}>
            Cache
          </SectionHeading>
          <Typography>
            The <Code>cache</Code> prop takes any object with <Code>get</Code>{" "}
            and <Code>set</Code> methods matching <Code>RemoteIconCache</Code>,
            so a plain <Code>Map</Code> works. Every <Code>RemoteIcon</Code>{" "}
            given the same cache fetches each URL only once. Without a cache,
            the icon is fetched every time the component mounts or its{" "}
            <Code>url</Code> changes.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>Keep the cache stable</AlertTitle>
            Create the cache once, at module level or with <Code>
              useMemo
            </Code>{" "}
            / <Code>useRef</Code>. A cache created during render is new on every
            render, so the icon is fetched again each time.
          </Alert>
          <Typography>
            Failed requests are not cached, so they are retried the next time
            the icon mounts.
          </Typography>
          <CodePreview code={cacheExample} language="tsx">
            <CacheExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/RemoteIcon" />
    </Stack>
  );
}
