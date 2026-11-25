import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/Placeholder-usage";
import usageExample from "./_examples/Placeholder-usage?raw";
import { placeholderNavItem } from "./item";

export const metadata = pageMetadata(placeholderNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="Placeholder"
        overridePath="/components/Placeholder/placeholderOverrides"
      />
      <Typography variant="subtitle1">
        <Code>Placeholder</Code> __description__
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-props`} level={2}>
            Props
          </SectionHeading>
          <List>
            <BulletListItem>
              <Code>children</Code>: the content of the component.
            </BulletListItem>
          </List>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/Placeholder" />
    </Stack>
  );
}
