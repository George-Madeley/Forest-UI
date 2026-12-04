/* eslint-disable react/jsx-no-comment-textnodes */
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import SectionHeading from "~/components/layout/SectionHeading";
import { pageMetadata } from "~/utils/docsLibrary";

import { usageNavItem } from "./item";

/** Modules left out of `@forest/ui` because they need an optional peer. */
const deepImportOnly: [path: string, needs: string][] = [
  [
    "@forest/ui/components/AwesomeIcon",
    "@fortawesome/fontawesome-svg-core, @fortawesome/react-fontawesome",
  ],
  ["@forest/ui/components/InfoLabel", "notistack"],
  ["@forest/ui/components/NotiAlert", "notistack"],
  ["@forest/ui/components/PasswordField", "zxcvbn"],
  ["@forest/ui/components/PhoneField", "react-international-phone"],
  ["@forest/ui/contexts/blockerContext", "react-router"],
  ["@forest/ui/contexts/notiContext", "notistack"],
  ["@forest/ui/hooks/useBlocker", "react-router"],
  ["@forest/ui/hooks/useNoti", "notistack"],
  [
    "@forest/ui/modules/grpc",
    "nice-grpc-web, nice-grpc-common, @tanstack/react-query",
  ],
  ["@forest/ui/providers/BlockerProvider", "react-router"],
  ["@forest/ui/providers/DownloadProvider", "react-router"],
  ["@forest/ui/providers/NotiProvider", "notistack"],
];

export const metadata = pageMetadata(usageNavItem);

export default function Page() {
  return (
    <Stack spacing={4}>
      <Typography variant="subtitle1">
        Learn how to use Forest-UI library within your web apps and how to
        optimize your usage to minimize your bundle size.
      </Typography>
      <Stack spacing={2}>
        <SectionHeading id="quickstart">Quickstart</SectionHeading>
        <Typography>
          After installation, you can import any Forest-UI component and start
          playing around. For example, you can try importing the{" "}
          <Code>InfoLabel</Code> component to display and info button and label
          around a given child.
        </Typography>
        <Typography>
          Please ensure you are using the <Code>@forest/ui</Code> alias when
          importing components and functions into your project.
        </Typography>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="optimizations">Optimizations</SectionHeading>
        <Typography variant="h5">Optimizations</Typography>
        <Typography>
          Importing from <Code>@forest/ui</Code> itself, i.e.{" "}
          <Code>
            import &#123; IconStatus &#125; from &quot;@forest/ui&quot;;
          </Code>
          , works without any optional peer dependencies installed, and bundlers
          drop everything you don&apos;t use. It also works from React Server
          Components: components, hooks, and contexts are client modules.
        </Typography>
        <Typography>
          Some modules add helpers to built-in objects, such as{" "}
          <Code>String.prototype.toTitleCase</Code>,{" "}
          <Code>Number.prototype.clamp</Code> and <Code>Object.merge</Code>.
          These are non-enumerable, so they don&apos;t show up in{" "}
          <Code>for...in</Code> loops or <Code>Object.keys</Code>.
        </Typography>
        <Typography>
          Modules that need an optional peer dependency are not exported from{" "}
          <Code>@forest/ui</Code>. Import them from their own path, and install
          the package they need:
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Import from</TableCell>
                <TableCell>Needs</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deepImportOnly.map(([path, needs]) => (
                <TableRow key={path}>
                  <TableCell>
                    <Code>{path}</Code>
                  </TableCell>
                  <TableCell>
                    <Code>{needs}</Code>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography>
          Direct imports are recommended for everything else too, i.e.:
        </Typography>
        <Code>
          import InfoLabel from &quot;@forest/ui/components/InfoLabel&quot;;
        </Code>
        <Typography>
          Hooks, utilities, styles, contexts and providers work the same way:
          import one module from its folder, e.g.{" "}
          <Code>@forest/ui/hooks/useToggle</Code>,{" "}
          <Code>@forest/ui/utils/coordinates</Code> or{" "}
          <Code>@forest/ui/providers/DialogsProvider</Code>, or a whole category
          from <Code>@forest/ui/hooks</Code>, <Code>@forest/ui/utils</Code>,{" "}
          <Code>@forest/ui/styles</Code>, <Code>@forest/ui/contexts</Code> or{" "}
          <Code>@forest/ui/providers</Code>. Providers and contexts that need an
          optional peer, such as <Code>NotiProvider</Code>, are only available
          from their folder.
        </Typography>
        <Typography>
          As this will only grab the component your want, with no side-effects,
          and reduce your build bundle size. In fact, Material UI recommends
          this as well:{" "}
          <Link href="https://mui.com/material-ui/guides/minimizing-bundle-size/">
            Minimizing bundle size
          </Link>
          .
        </Typography>
        <Stack spacing={2}>
          <SectionHeading id="auto-import" level={1}>
            Configure Auto Import
          </SectionHeading>
          <Typography>
            This can cause issues with TypeScript auto imports as they will
            attempt to use the global import rather than the default import.
            However, you can configure TypeScript to use direct imports instead.
            To do this, add the following line to your VSCode settings.json
            file:
          </Typography>
          <code>
            <pre>
              // .vscode/settings.json
              <br />
              {JSON.stringify(
                {
                  "typescript.preferences.autoImportSpecifierExcludeRegexes": [
                    "^@forest/ui/[^/]+$",
                  ],
                },
                null,
                2
              )}
            </pre>
          </code>
          <Typography>
            If you are using ESLint to lint your web app, it is recommended to
            add the following line to restrict imports:
          </Typography>
          <code>
            <pre>
              // .eslintrc <br />
              {JSON.stringify(
                {
                  rules: {
                    "no-restricted-imports": [
                      "error",
                      {
                        patterns: [{ regex: "^@forest/ui/[^/]+$" }],
                      },
                    ],
                  },
                },
                null,
                2
              )}
            </pre>
          </code>
          <Typography>
            Then, by running <Code>yarn lint</Code>, you cna find all instances
            in your code base that does not use direct default imports.
          </Typography>
          <Alert severity="info">
            <AlertTitle color="inherit">
              Optimizations for other libraries
            </AlertTitle>
            It is recommended that you do the same for other libraries such as
            MUI and toolpad/core if you have not already.
          </Alert>
        </Stack>
      </Stack>
    </Stack>
  );
}
