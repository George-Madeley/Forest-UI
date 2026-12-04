import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import Link from "~/components/NextLink";
import { pageMetadata } from "~/utils/docsLibrary";

import viteConfig from "./_examples/viteConfig-install?raw";
import { geoMapInstallationNavItem } from "./item";

export const metadata = pageMetadata(geoMapInstallationNavItem);

export default function Page() {
  return (
    <Stack spacing={4}>
      <Typography variant="subtitle1">
        Add Forest GeoMap to a web app that already uses Forest UI.
      </Typography>
      <Alert severity="info">
        <AlertTitle>Forest UI comes first</AlertTitle>
        Forest GeoMap is built on Forest UI and lives in the same repository.
        Follow the{" "}
        <Link href="/docs/forest-ui/getting-started/Installation">
          Forest UI installation
        </Link>{" "}
        first; the submodule it adds already contains GeoMap.
      </Alert>
      <Stack spacing={2}>
        <SectionHeading id="dependencies">Dependencies</SectionHeading>
        <Typography>
          GeoMap draws maps with Leaflet. Install it and its React bindings:
        </Typography>
        <CodeBlock language="bash">
          {"yarn add leaflet react-leaflet\nyarn add -D @types/leaflet"}
        </CodeBlock>
        <Typography>
          Vector layers also need protomaps-leaflet. Skip it if you only use
          raster, WMS, or WMTS layers:
        </Typography>
        <CodeBlock language="bash">yarn add protomaps-leaflet</CodeBlock>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="paths">Paths</SectionHeading>
        <Typography>
          Point the <Code>@forest/geomap</Code> alias at the submodule, next to{" "}
          <Code>@forest/ui</Code>, in your <Code>tsconfig.json</Code>:
        </Typography>
        <CodeBlock language="json">
          {JSON.stringify(
            {
              compilerOptions: {
                paths: {
                  "@forest/ui/*": [
                    "/path/to/imports/forest-ui/packages/forest-ui/src/*",
                  ],
                  "@forest/geomap/*": [
                    "/path/to/imports/forest-ui/packages/forest-geomap/src/*",
                  ],
                },
              },
              exclude: ["/path/to/imports/forest-ui/packages/**/*"],
            },
            null,
            2
          )}
        </CodeBlock>
        <Typography>and in your Vite config:</Typography>
        <CodeBlock language="typescript">{viteConfig}</CodeBlock>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="stylesheet">Stylesheet</SectionHeading>
        <Typography>
          Import Leaflet&apos;s stylesheet once, for example in your root layout
          or entry file:
        </Typography>
        <CodeBlock language="tsx">
          {'import "leaflet/dist/leaflet.css";'}
        </CodeBlock>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="theme">Theme</SectionHeading>
        <Typography>
          GeoMap components can be given default props and style overrides in
          your MUI theme. To type them, add this import to the file that creates
          your theme:
        </Typography>
        <CodeBlock language="typescript">
          {'import type {} from "@forest/geomap/themeCssVarsAugmentation";'}
        </CodeBlock>
        <Typography>
          To type a single component instead, import its overrides, for example:
        </Typography>
        <CodeBlock language="typescript">
          {
            'import type {} from "@forest/geomap/components/GeoMap/geoMapOverrides";'
          }
        </CodeBlock>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="ssr">Server-side rendering</SectionHeading>
        <Typography>
          Leaflet reads <Code>window</Code> as soon as it is imported, so maps
          must only render in the browser. Single-page apps need nothing extra.
          With Next.js, or React Router with server rendering, load the
          component containing your map on the client only:
        </Typography>
        <CodeBlock language="tsx">
          {`"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./Map"), { ssr: false });`}
        </CodeBlock>
        <Typography>
          These modules don&apos;t import Leaflet, so they can be imported on
          the server, e.g. to convert shapes or count tiles in a route handler.
          Import them by their own path, not from <Code>@forest/geomap</Code>:
        </Typography>
        <CodeBlock language="typescript">
          {`import { fromGeoJSON, toGeoJSON } from "@forest/geomap/utils/geoMap";
import { countOfflineTiles, latLngToTile } from "@forest/geomap/utils/geoMapTiles";
import { tileKey } from "@forest/geomap/utils/geoMapTileStore";`}
        </CodeBlock>
        <Typography>
          The tile store&apos;s functions use IndexedDB, so call them in the
          browser; importing the module on the server is safe.
        </Typography>
      </Stack>
      <Typography>
        You can now import GeoMap components with the{" "}
        <Code>@forest/geomap</Code> alias. Start with the{" "}
        <Link href="/docs/forest-geomap/map">Map guide</Link>.
      </Typography>
      <Typography>
        The package has no side effects, so bundlers drop the components you
        don&apos;t use, even when importing from <Code>@forest/geomap</Code>{" "}
        itself.
      </Typography>
      <Typography>
        Hooks, utilities, contexts and providers can be imported one at a time
        from their folder, e.g. <Code>@forest/geomap/hooks/useGeoMap</Code>, or
        as a whole category from <Code>@forest/geomap/hooks</Code>,{" "}
        <Code>@forest/geomap/utils</Code>, <Code>@forest/geomap/contexts</Code>{" "}
        or <Code>@forest/geomap/providers</Code>.{" "}
        <Code>@forest/geomap/utils</Code> includes <Code>geoMapOffline</Code>,
        which imports Leaflet, so use the single-module paths above on the
        server.
      </Typography>
      <Typography>
        With Claude Code, the{" "}
        <Link href="/docs/forest-ui/getting-started/ClaudePlugin">
          Claude plugin
        </Link>{" "}
        covers GeoMap too: <Code>/forest-ui:setup geomap</Code> does the steps
        above.
      </Typography>
    </Stack>
  );
}
