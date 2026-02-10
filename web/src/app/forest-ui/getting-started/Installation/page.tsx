import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import SectionHeading from "~/components/layout/SectionHeading";
import viteConfig from "~/examples/viteConfig-install?raw";

export default function Page() {
  return (
    <Stack gap={4}>
      <Typography variant="subtitle1">
        Install Forest-UI into your web app projects!
      </Typography>
      <Alert severity="info">
        <AlertTitle>No NPM Installation</AlertTitle>
        At the time of writing, Forest-UI does not support installing the
        library as a node package via <Code>npm</Code>, <Code>yarn</Code>, or
        the package manager of your choosing.
      </Alert>
      <Stack gap={2}>
        <SectionHeading id="submodules">Submodules</SectionHeading>
        <Stack gap={1}>
          <Typography>
            To add Forest-UI as a submodule, run the following command in the
            root of you repo:
          </Typography>
          <Box
            sx={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <pre>
              <code>
                git submodule add
                https://github.com/George-Madeley/Forest-UI.git
                /path/to/imports/forest-ui
              </code>
            </pre>
          </Box>
        </Stack>
        <Stack gap={1}>
          <Typography>
            You now need to link Forest-UI to you application to TypeScript by
            adding the following fields to your <Code>tsconfig.json</Code>:
          </Typography>
          <Box
            sx={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <pre>
              <code>
                {JSON.stringify(
                  {
                    compilerOptions: {
                      paths: {
                        "@forest/ui/*": [
                          "/path/to/imports/forest-ui/packages/forest-ui/src/*",
                        ],
                      },
                    },
                    exclude: [
                      "/path/to/imports/forest-ui/packages/forest-ui/**/*",
                    ],
                  },
                  null,
                  2
                )}
              </code>
            </pre>
          </Box>
        </Stack>
        <Stack gap={1}>
          <Typography>In your Vite config, add the following:</Typography>
          <Alert severity="warning">
            <AlertTitle>Not using Vite</AlertTitle>
            If you are not using Vite and are instead using webpack, I advise
            you to switch to Vite as webpack is deprecated and no longer the
            recommended approach to build CSR SPA in React.
          </Alert>
          <Box
            sx={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <pre>
              <code>{viteConfig}</code>
            </pre>
          </Box>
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
