import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/useWindowSize-usage";
import usageExample from "./_examples/useWindowSize-usage?raw";
import { useWindowSizeNavItem } from "./item";

export const metadata = pageMetadata(useWindowSizeNavItem);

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
            The hook returns the width and height of the browser window, read
            from <Code>window.innerWidth</Code> and{" "}
            <Code>window.innerHeight</Code>, and updates them whenever the
            window is resized.
          </Typography>
          <Typography>
            It is safe to use in server-rendered pages. There is no window on
            the server, so the width and height are <Code>0</Code> during server
            rendering and while the page hydrates, and the real size follows
            immediately after.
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
      <SeeMore href="/docs/forest-ui/hooks/useWindowSize" />
    </Stack>
  );
}
