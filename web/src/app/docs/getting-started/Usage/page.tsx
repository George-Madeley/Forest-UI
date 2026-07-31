/* eslint-disable react/jsx-no-comment-textnodes */
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import basicSample from "~/examples/InfoLabel-usage?raw";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
  };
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
          around a given child:
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": basicSample,
          }}
          showCode
          showPreview
        />
        <Typography>
          Please ensure you are using the <Code>@forest/ui</Code> alias when
          importing components and functions into your project.
        </Typography>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="optimizations">Optimizations</SectionHeading>
        <Typography variant="h5">Optimizations</Typography>
        <Typography>
          You may have noticed that you get dependency errors if you import
          directly from <Code>@forest/ui</Code> i.e.:{" "}
        </Typography>
        <Code>import &#123; InfoLabel &#125; from &quot;@forest/ui&quot;;</Code>
        <Typography>
          without installing all of the peer-dependencies that all the component
          require. This is because you are unintentionally importing every
          function Forest-UI provides into your app then selecting the one to
          use resulting in dependency issues.
        </Typography>
        <Typography>
          To solve this, you need to use the direct imports of the files i.e.:
        </Typography>
        <Code>
          import InfoLabel from &quot;@forest/ui/components/InfoLabel&quot;;
        </Code>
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
