import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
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
import nonBooleanSample from "~/examples/ToggleForm-nonBoolean?raw";
import usageSample from "~/examples/ToggleForm-usage?raw";
import variantSample from "~/examples/ToggleForm-variant?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
    dompurify: "latest",
    zxcvbn: "latest",
  };

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>Stack</Code> component.
        </>
      ),
    },
    {
      name: "collapse",
      description: (
        <>
          The <Code>Collapse</Code> element wrapping the content.
        </>
      ),
    },
    {
      name: "content",
      description: (
        <>
          The <Code>Stack</Code> wrapping the children inside the collapse
          area..
        </>
      ),
    },
    {
      name: "standard",
      description: (
        <>
          The root element when <Code>variant</Code> is{" "}
          <Code>&quot;standard&quot;</Code>.
        </>
      ),
    },
    {
      name: "outlined",
      description: (
        <>
          The root element when <Code>variant</Code> is{" "}
          <Code>&quot;outlined&quot;</Code>.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="ToggleForm"
        overridePath="/components/ToggleForm/toggleFormOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>ToggleForm</Code> is a collapsible stack of components that
          can be controlled via the <Code>open</Code> prop.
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
            <Code>ToggleForm</Code> extends Material UI&apos;s{" "}
            <Code>Stack</Code> props whilst allowing developers to hide the
            children components based on the value of the <Code>open</Code>{" "}
            prop. The component provides a <Code>header</Code> prop to pass in a{" "}
            <Code>ReactNode</Code> to act as the means to toggle the open and
            close state of the component. Used for when the developer wants to
            hide related form items behind a toggle on/off input element.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            previewProps={{
              style: {
                height: "300px",
              },
            }}
            showCode
            showPreview
          />

          <Typography>
            The <Code>header</Code> component does not need to be exclusively a
            boolean input; you can use any type of input as long as the entered
            value can be processed into a boolean value to then toggle the open
            state of the <Code>ToggleForm</Code> component.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": nonBooleanSample,
            }}
            previewProps={{
              style: {
                height: "200px",
              },
            }}
            showCode
            showPreview
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-variants`} level={1}>
            Variants
          </SectionHeading>

          <Typography>
            <Code>ToggleForm</Code> supports two variants via the{" "}
            <Code>variant</Code> prop:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <Code>&quot;standard&quot;</Code> (default) — no border is
                rendered around the component.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>&quot;outlined&quot;</Code> — the component is wrapped in
                a border. The border is only visible while the form is{" "}
                <Code>open</Code>.
              </Typography>
            </BulletListItem>
          </List>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": variantSample,
            }}
            previewProps={{
              style: {
                height: "300px",
              },
            }}
            showCode
            showPreview
          />

          <Typography>
            Additional custom variants can be registered through the theme using
            MUI&apos;s standard{" "}
            <Code>components.ForestToggleForm.variants</Code> API.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-slots`} level={1}>
            Slots
          </SectionHeading>

          <Typography>
            <Code>ToggleForm</Code> exposes a <Code>collapse</Code> slot,
            allowing the underlying <Code>Collapse</Code> component to be
            replaced or customized via the <Code>slots</Code> and{" "}
            <Code>slotProps</Code> props.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Slot</TableCell>
                  <TableCell>Default component</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>collapse</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Collapse</Code>
                  </TableCell>
                  <TableCell>
                    The component used to render the collapsible content area.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Typography>
            For example, <Code>slotProps.collapse</Code> can be used to pass
            additional <Code>Collapse</Code> props, such as <Code>timeout</Code>{" "}
            or <Code>easing</Code>, without needing a dedicated top-level prop
            for each option.
          </Typography>
        </Stack>
      </Stack>
      <Divider flexItem />
      <CssClassesTable
        componentName="ForestToggleForm"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/ToggleForm/index.ts" />
      </Stack>
    </Stack>
  );
}
