import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/useWindowSize-usage";
import usageExample from "./_examples/useWindowSize-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useWindowSize</Code> is a hook that allows a component to
          keep track of the current size of the browser window.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            The hook creates an object called <Code>windowSize</Code> that
            contains the width and height of the browser window and sets the
            initial state using the
            <Code>window.innerWidth</Code> and <Code>window.innerHeight</Code>{" "}
            properties.
          </Typography>
          <Typography>
            It uses the <Code>useEventListener</Code> hook to add a resize event
            listener to the window object and updates the state with the new
            width and height of the window when the event occurs.
          </Typography>
          <Typography>
            It returns the <Code>windowSize</Code> object, which contains the
            current width and height of the browser window.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>
            This hook can be helpful in situations where you want to make a
            responsive design and adapt the layout or behavior of a component
            based on the size of the browser window.
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/useWindowSize.ts" />
      </Stack>
    </Stack>
  );
}
