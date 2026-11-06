import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import { pageMetadata } from "~/utils/docsLibrary";

import viteConfig from "./_examples/viteConfig-install?raw";
import { installationNavItem } from "./item";

export const metadata = pageMetadata(installationNavItem);

export default function Page() {
  return (
    <Stack spacing={4}>
      <Typography variant="subtitle1">
        Install Forest-UI into your web app projects!
      </Typography>
      <Alert severity="info">
        <AlertTitle>No NPM Installation</AlertTitle>
        At the time of writing, Forest-UI does not support installing the
        library as a node package via <Code>npm</Code>, <Code>yarn</Code>, or
        the package manager of your choosing.
      </Alert>
      <Stack spacing={2}>
        <SectionHeading id="submodules">Submodules</SectionHeading>
        <Stack spacing={1}>
          <Typography>
            To add Forest-UI as a submodule, run the following command in the
            root of you repo:
          </Typography>
          <CodeBlock language="bash">
            git submodule add https://github.com/George-Madeley/Forest-UI.git
            /path/to/imports/forest-ui
          </CodeBlock>
        </Stack>
        <Stack spacing={1}>
          <Typography>
            You now need to link Forest-UI to you application to TypeScript by
            adding the following fields to your <Code>tsconfig.json</Code>:
          </Typography>
          <CodeBlock language="json">
            {JSON.stringify(
              {
                compilerOptions: {
                  paths: {
                    "@forest/ui/*": [
                      "/path/to/imports/forest-ui/packages/forest-ui/src/*",
                    ],
                  },
                },
                exclude: ["/path/to/imports/forest-ui/packages/forest-ui/**/*"],
              },
              null,
              2
            )}
          </CodeBlock>
        </Stack>
        <Stack spacing={1}>
          <Typography>In your Vite config, add the following:</Typography>
          <Alert severity="warning">
            <AlertTitle>Not using Vite</AlertTitle>
            If you are not using Vite and are instead using webpack, I advise
            you to switch to Vite as webpack is deprecated and no longer the
            recommended approach to build CSR SPA in React.
          </Alert>
          <CodeBlock language="typescript">{viteConfig}</CodeBlock>
        </Stack>
        <Typography>
          You can now use components a functions from Forest-UI, with the{" "}
          <Code>@forest/ui</Code> alias, within your project.
        </Typography>
        <Typography>
          If you have any linters or formatters, its recommended to ignore the
          forest-ui submodule o prevent any unwanted changes.
        </Typography>
      </Stack>
    </Stack>
  );
}
