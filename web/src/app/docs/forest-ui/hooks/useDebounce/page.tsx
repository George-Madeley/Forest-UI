import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/useDebounce-usage";
import usageExample from "./_examples/useDebounce-usage?raw";
import { useDebounceNavItem } from "./item";

export const metadata = pageMetadata(useDebounceNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useDebounce</Code> is a hook that allows a component to
          delay the execution of a callback function for a specified amount of
          time.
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
            The hook uses a built-in <Code>useEffect</Code> hook and the{" "}
            <Code>useTimeout</Code> hook. <Code>useDebounce</Code> takes in
            three arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> is the function that should be debounced,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>delay</Code> is the time in milliseconds that should pass
                before the callback is invoked.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>dependencies</Code> is an array of values that the hook
                should listen to for changes and re-run the callback if any of
                the dependencies change.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>useDebounce</Code> hook uses the <Code>useTimeout</Code> hook
            to create a timeout that will invoke callback function after the
            specified delay. A <Code>useEffect</Code> resets the timeout
            whenever any dependency changes, and <Code>useTimeout</Code> clears
            it when the component unmounts, so a pending call never fires after
            unmount.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useDebounce" />
    </Stack>
  );
}
