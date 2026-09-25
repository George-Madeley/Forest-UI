import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import CssClassesTable, {
  CssClassDescriptor,
} from "~/components/CssClassesTable";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import usageSample from "~/examples/ResponsiveButton-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>Button</Code> element, applied in both the expanded and
          collapsed (icon-only) states.
        </>
      ),
    },
    {
      name: "tooltip",
      description: (
        <>
          The <Code>Tooltip</Code> wrapping the collapsed icon-only button.
        </>
      ),
    },
    {
      name: "icon",
      description: (
        <>
          Applied to the root <Code>Button</Code> element only when it is
          collapsed into an icon-only button.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="InfoLabel"
        overridePath="/components/InfoLabel/infoLabelOverrides"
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
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            showCode
            showPreview
          />
          <Typography>
            <Code>ResponsiveButton</Code> also exposes a{" "}
            <Code>tooltipProps</Code> prop which allows the developer to pass
            props to the <Code>Tooltip</Code> component.
          </Typography>
        </Stack>
      </Stack>
      <Divider flexItem />
      <CssClassesTable
        componentName="ForestResponsiveButton"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/ResponsiveButton/index.ts" />
      </Stack>
    </Stack>
  );
}
