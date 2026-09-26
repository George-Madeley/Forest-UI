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

import ResetExample from "./_examples/useOnMount-reset";
import resetExample from "./_examples/useOnMount-reset?raw";
import UsageExample from "./_examples/useOnMount-usage";
import usageExample from "./_examples/useOnMount-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useOnMount</Code> is a hook that allows a component to run a
          callback function on mount and never again unless reset.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>The hook takes in two arguments:</Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> is the function that should be called on
                mount
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>dependencies</Code> is an array of values that the hook
                should listen to for changes.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            The hook uses the <Code>useRef</Code> hook to create a reference{" "}
            <Code>firstRenderRef</Code>
            with the initial value as true. This reference will be used to track
            the first render of the component.
          </Typography>
          <Typography>
            The <Code>useEffect</Code> hook is used to call the callback on
            mount. Inside the <Code>useEffect</Code> function, it checks whether
            this is the first render of the component by checking the{" "}
            <Code>firstRenderRef</Code> value. If yes, it calls the callback
            code and sets the reference to false. Else, it continues without
            calling the callback.
          </Typography>
          <Typography>
            In the following examples, the <Code>useOnMount</Code> hook relies
            on the <Code>count</Code> variable but it only runs on start up,
            showing the notification. It never runs again despite how many times{" "}
            <Code>count</Code> changes.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>
            The <Code>useOnMount</Code> hook returns a reset function which,
            when called, resets the value of the <Code>firstRenderRef</Code> to
            true so that the next time one of the dependencies change, the
            callback gets run again.
          </Typography>
          <Typography>
            In the following example, once <Code>reset</Code> has been called,
            the next time <Code>count</Code> change, the callback runs again.
          </Typography>
          <CodePreview code={resetExample} language="tsx">
            <ResetExample />
          </CodePreview>
          <Typography>
            This hook can be helpful in situations where you want to run some
            logic only on mount and never again unless explicitly given
            permission to do so.
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/useOnMount.ts" />
      </Stack>
    </Stack>
  );
}
