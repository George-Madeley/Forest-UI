import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/usePostDebounce-usage";
import usageExample from "./_examples/usePostDebounce-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>usePostDebounce</Code> is a hook that allows a component to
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
            <Code>useTimeout</Code> hook. <Code>usePostDebounce</Code> takes in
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
            <Code>usePostDebounce</Code> hook uses the <Code>useTimeout</Code>{" "}
            hook to create a timeout that will invoke callback function after
            the specified delay. The <Code>useEffect</Code> hook is used to set
            the timeout on mount and clear it on unmount. The first{" "}
            <Code>useEffect</Code> will call the reset function when any
            dependencies change, and the second <Code>useEffect</Code> call the
            clear function when the component unmounts.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/usePostDebounce.ts" />
      </Stack>
    </Stack>
  );
}
