import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import CssClassesTable, {
  CssClassDescriptor,
} from "~/components/CssClassesTable";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import PropsTable from "~/components/PropsTable";
import getPageId from "~/utils/getPageId";

import ColorExample from "./_examples/PlateButton-color";
import colorExample from "./_examples/PlateButton-color?raw";
import StatesExample from "./_examples/PlateButton-states";
import statesExample from "./_examples/PlateButton-states?raw";
import UsageExample from "./_examples/PlateButton-usage";
import usageExample from "./_examples/PlateButton-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>Button</Code> element of the <Code>PlateButton</Code>{" "}
          component.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="PlateButton"
        overridePath="/components/PlateButton/plateButtonOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>PlateButton</Code> is an enlarged button with a mesh
          background and icon suitable when displaying a series of options to a
          user in a thumbnail-esq fashion.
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
            The <Code>PlateButton</Code> extends the <Code>CardActionArea</Code>{" "}
            props but requires the developer to provide an <Code>Icon</Code>{" "}
            prop. This can be set to any icon from the Material UI library.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-colors`} level={1}>
            Colors
          </SectionHeading>
          <Typography>
            The <Code>PlateButton</Code> provides a <Code>color</Code> prop
            allowing the developer to change the background color. This limited
            to the colors defined within the Material UI&apos;s theme color
            palette.
          </Typography>
          <CodePreview code={colorExample} language="tsx">
            <ColorExample />
          </CodePreview>
          <Typography>
            The color placement is randomized causing differences each mount. To
            ensure the colors remain in a fixed location after each mount, the{" "}
            <Code>PlateButton</Code> provides a <Code>seed</Code> prop. The
            color placement of the colors is dependent on this <Code>seed</Code>
            , therefore changing it changes the color placement.
          </Typography>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-states`} level={1}>
            States
          </SectionHeading>
          <Typography>
            The <Code>PlateButton</Code> still supports the pre-existing button
            states such as <Code>loading</Code> and <Code>disabled</Code>.
          </Typography>
          <CodePreview code={statesExample} language="tsx">
            <StatesExample />
          </CodePreview>
          <Typography>
            The color placement is randomized causing differences each mount. To
            ensure the colors remain in a fixed location after each mount, the{" "}
            <Code>PlateButton</Code> provides a <Code>seed</Code> prop. The
            color placement of the colors is dependent on this <Code>seed</Code>
            , therefore changing it changes the color placement.
          </Typography>
        </Stack>
      </Stack>

      <Divider flexItem />

      <PropsTable component="PlateButton" id={`${pageId}-props`} />
      <CssClassesTable
        componentName="ForestPlateButton"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/PlateButton/index.ts" />
      </Stack>
    </Stack>
  );
}
