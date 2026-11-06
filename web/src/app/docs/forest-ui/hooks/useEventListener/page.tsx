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

import UsageExample from "./_examples/useEventListener-usage";
import usageExample from "./_examples/useEventListener-usage?raw";
import { useEventListenerNavItem } from "./item";

export const metadata = pageMetadata(useEventListenerNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useEventListener</Code> is a hook that allows a component to
          add an event listener to a specific DOM element and execute a callback
          function when the event occurs.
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
            The hook uses a built-in <Code>useEffect</Code> hook.{" "}
            <Code>useEventListener</Code> takes in three arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>eventType</Code> is a string representing the type of
                event to listen for, such as <Code>&quot;click&quot;</Code> or{" "}
                <Code>&quot;keydown&quot;</Code>,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> is a function that represents the action
                to be taken when the event occurs.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>element</Code> is an optional DOM element to add the event
                listener to. The default value is <Code>window</Code>, meaning
                the event listener will be added to the global window object.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>useDebounce</Code> hook also creates a ref called{" "}
            <Code>callbackRef</Code> to store the current callback function. The{" "}
            <Code>useEffect</Code> hook is used to set up the event listener
            when the component mounts and to remove the event listener when the
            component unmounts. It also updates the callback ref when the
            callback function changes.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useEventListener" />
    </Stack>
  );
}
