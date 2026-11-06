import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/useToggle-usage";
import usageExample from "./_examples/useToggle-usage?raw";
import { useToggleNavItem } from "./item";

export const metadata = pageMetadata(useToggleNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useToggle</Code> is a hook that allows a component to toggle
          a value between true and false.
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
            <Code>useToggle</Code> takes in a <Code>defaultValue</Code> argument
            to initialize the value state. Then, it return an array with two
            elements: the current value and a function called{" "}
            <Code>toggleValue</Code> that toggles the value between true and
            false. The function accepts one parameter. It sets the value to the
            parameter If the parameter is boolean. Otherwise, it toggles the
            current value. <Code>toggleValue</Code> keeps the same identity
            across renders, so it is safe to use in dependency arrays.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useToggle" />
    </Stack>
  );
}
