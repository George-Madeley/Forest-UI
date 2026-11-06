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

import UsageExample from "./_examples/useUpdateEffect-usage";
import usageExample from "./_examples/useUpdateEffect-usage?raw";
import { useUpdateEffectNavItem } from "./item";

export const metadata = pageMetadata(useUpdateEffectNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useUpdateEffect</Code> is a hook that allows a component to
          run a callback function when a specific dependencies change.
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
                <Code>callback</Code> is the function that should be called when
                the dependencies change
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
            The <Code>useEffect</Code> hook is used to listen for changes in the
            dependencies array and call the callback function. Inside the{" "}
            <Code>useEffect</Code> function, it checks whether this is the first
            render of the component by checking the <Code>firstRenderRef</Code>{" "}
            value. If yes, it sets it to false and returns. If not, it means
            this is an update, so it will call the callback function and return
            the callback function.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>
            This hook can be helpful in situations where you want to run some
            logic only when specific values change and not on the initial
            render. For example, when you want to fetch data from an API after
            the user has selected a particular option from a drop-down menu or
            when you want to update the position of an element on the screen
            after the size of the window changes.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useUpdateEffect" />
    </Stack>
  );
}
