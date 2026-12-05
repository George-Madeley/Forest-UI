import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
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

import SizeExample from "./_examples/ButtonDropdown-size";
import sizeExample from "./_examples/ButtonDropdown-size?raw";
import UsageExample from "./_examples/ButtonDropdown-usage";
import usageExample from "./_examples/ButtonDropdown-usage?raw";
import VariantsExample from "./_examples/ButtonDropdown-variants";
import variantsExample from "./_examples/ButtonDropdown-variants?raw";
import { buttonDropdownNavItem } from "./item";

export const metadata = pageMetadata(buttonDropdownNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="ButtonDropdown"
        overridePath="/components/ButtonDropdown/buttonDropdownOverrides"
      />
      <Typography variant="subtitle1">
        <Code>ButtonDropdown</Code> is a button with a menu of actions. The
        button runs the action that was chosen last, and shows that
        action&apos;s icon, so the most used action is one click away. Use it
        where several actions belong together, such as adding different kinds of
        device.
      </Typography>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            Give the component a list of <Code>options</Code>. Each option has a{" "}
            <Code>label</Code>, an <Code>icon</Code> and an{" "}
            <Code>onSelect</Code> action. The first option is the one the button
            starts with.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Typography>Choosing an option:</Typography>
          <List>
            <BulletListItem>
              From the menu, which runs the option&apos;s <Code>onSelect</Code>{" "}
              and makes it the one the button starts with.
            </BulletListItem>
            <BulletListItem>
              By clicking the main button, which runs the current option again.
            </BulletListItem>
          </List>
          <Typography>
            The menu is as wide as the button, or as wide as its longest label,
            whichever is larger. It opens from the right edge of the button.
            Escape closes it and returns focus to the toggle, which reports
            whether the menu is open with <Code>aria-expanded</Code>.
          </Typography>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-variants`} level={2}>
            Variants
          </SectionHeading>
          <Typography>
            <Code>variant</Code> takes the same values as a Material UI{" "}
            <Code>Button</Code>: <Code>text</Code> (the default),{" "}
            <Code>outlined</Code> and <Code>contained</Code>. The{" "}
            <Code>color</Code>, <Code>disabled</Code> and <Code>fullWidth</Code>{" "}
            props work the same way too.
          </Typography>
          <CodePreview code={variantsExample} language="tsx">
            <VariantsExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-size`} level={2}>
            Size
          </SectionHeading>
          <Typography>
            With <Code>size=&quot;medium&quot;</Code>, the main button shows the
            icon and the label. With <Code>size=&quot;small&quot;</Code> it
            shows only the icon, and the label is shown in a tooltip. The menu
            always shows the labels.
          </Typography>
          <Typography>
            <Code>size</Code> also takes sizes keyed by breakpoint, such as{" "}
            <Code>{`{ xs: "small", sm: "medium" }`}</Code>. A size applies from
            its breakpoint up, until the next breakpoint that has one. This
            keeps the icon-only button on small screens, where the toolbar has
            less room.
          </Typography>
          <CodePreview code={sizeExample} language="tsx">
            <SizeExample />
          </CodePreview>
          <Alert severity="info">
            <AlertTitle>Icons are the only label on small screens</AlertTitle>
            Give every option a clear icon, because the icon is all that shows
            at the <Code>small</Code> size.
          </Alert>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-props`} level={2}>
            Props
          </SectionHeading>
          <List>
            <BulletListItem>
              <Code>options</Code>: the actions the menu offers.
            </BulletListItem>
            <BulletListItem>
              <Code>size</Code>: <Code>medium</Code> or <Code>small</Code>, or
              sizes keyed by breakpoint. Defaults to <Code>medium</Code>.
            </BulletListItem>
            <BulletListItem>
              <Code>defaultOption</Code>: the index of the option the button
              starts with. Defaults to <Code>0</Code>.
            </BulletListItem>
            <BulletListItem>
              <Code>variant</Code>, <Code>color</Code>, <Code>disabled</Code>{" "}
              and <Code>fullWidth</Code>: as for a Material UI button group.
            </BulletListItem>
            <BulletListItem>
              <Code>loading</Code>: shows a loading indicator on the main
              button.
            </BulletListItem>
          </List>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/ButtonDropdown" />
    </Stack>
  );
}
