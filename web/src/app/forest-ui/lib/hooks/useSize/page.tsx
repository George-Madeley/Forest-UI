import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import Section from "~/components/layout/Section";
import usageSample from "~/examples/useSize-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useSize</Code> is a hook that allows a component to track
          the size of an element, passed as a reference.
        </Typography>
      </Stack>
      <Divider />
      <Section id={`${pageId}-api`} title="API">
        <Section id={`${pageId}-usage`} level={1} title="Usage">
          <Typography>
            <Code>useSize</Code> takes one argument, <Code>ref</Code>, which
            refers to the element you want to track its size.
          </Typography>
          <Typography>
            The <Code>useState</Code> hook initializes an empty object as the
            size state. The
            <Code>useEffect</Code> hook is used to observe the element&apos;s
            size passed by reference. First, it creates a new instance of{" "}
            <Code>ResizeObserver</Code>, a built-in browser API that allows
            tracking the size of an element. Then, it invokes the callback
            function passed to it, which updates the size state with the{" "}
            <Code>contentRect</Code> property of the entry passed to it.
          </Typography>
          <Typography>
            It returns an object containing the element&apos;s size with
            properties: <Code>width</Code>, <Code>height</Code>, <Code>x</Code>,{" "}
            <Code>y</Code>, etc.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            previewProps={{
              style: {
                height: "500px",
              },
            }}
            showCode
            showPreview
          />
        </Section>
      </Section>
      <Section id={`${pageId}-dependencies`} title="Dependencies">
        <DependencyTable file="hooks/useSize.ts" />
      </Section>
    </Stack>
  );
}
