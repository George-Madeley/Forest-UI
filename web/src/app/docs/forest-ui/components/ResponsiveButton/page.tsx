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

import UsageExample from "./_examples/ResponsiveButton-usage";
import usageExample from "./_examples/ResponsiveButton-usage?raw";
import { responsiveButtonNavItem } from "./item";

export const metadata = pageMetadata(responsiveButtonNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="ResponsiveButton"
        overridePath="/components/ResponsiveButton/responsiveButtonOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>ResponsiveButton</Code> is a button that adapts between a
          Material UI <Code>Button</Code> and a <Code>IconButton</Code> based on
          the window size.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            usage
          </SectionHeading>
          <Typography>
            The <Code>ResponsiveButton</Code> extends the the common props
            between Material UI&apos;s <Code>Button</Code> and{" "}
            <Code>IconButton</Code> components. <Code>ResponsiveButton</Code>{" "}
            requires the developer to provide the following props:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>Icon</Code> the icon to use for both buttons. As{" "}
                <Code>ResponsiveButton</Code> adapts into an{" "}
                <Code>IconButton</Code>, and Icon is required. Note that when{" "}
                <Code>ResponsiveButton</Code> is in the <Code>BUtton</Code>{" "}
                form, the <Code>Icon</Code> is rendered at the start.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>breakpoint</Code> is the size to switch from{" "}
                <Code>Button</Code> to <Code>IconButton</Code> and vice versa.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>children</Code> The child for the Button and the title for
                the tooltip for the IconButton
              </Typography>
            </BulletListItem>
          </List>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>
            <Code>ResponsiveButton</Code> also exposes a{" "}
            <Code>slotProps.tooltip</Code> prop which allows the developer to
            pass props to the <Code>Tooltip</Code> component. The icon-only
            button is named after <Code>title</Code> for screen readers.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/ResponsiveButton" />
    </Stack>
  );
}
