import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import disabledSample from "~/examples/IconStatus-disabled?raw";
import iconPositionSample from "~/examples/IconStatus-iconPosition?raw";
import iconSizeSample from "~/examples/IconStatus-iconSize?raw";
import sizeSample from "~/examples/IconStatus-size?raw";
import usageSample from "~/examples/IconStatus-usage?raw";
import getPageId from "~/utils/getPageId";

interface CssClasses {
  name: string;
  description: ReactNode;
}

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };

  const cssClasses: CssClasses[] = [
    {
      name: "root",
      description: "Styles applied to the root component.",
    },
    {
      name: "icon",
      description: "Styles applied to the icon container.",
    },
    {
      name: "content",
      description: (
        <>
          Styles applied to the content container that wraps the heading,
          caption, and icon (when <Code>iconPosition</Code> prop is set to{" "}
          <Code>&quot;center&quot;</Code>).
        </>
      ),
    },
    {
      name: "heading",
      description: "Styles applied to the heading container.",
    },
    {
      name: "caption",
      description: "Styles applied to the caption container.",
    },
    {
      name: "disabled",
      description: (
        <>
          Styles applied to the root component when <Code>disabled</Code> prop
          flag is set.
        </>
      ),
    },
    {
      name: "small",
      description: (
        <>
          Styles applied to the root component when <Code>size</Code> prop is
          set to <Code>&quot;small&quot;</Code> or when <Code>size</Code> prop
          is undefined and the component as changed to its small layout.
        </>
      ),
    },
    {
      name: "medium",
      description: (
        <>
          Styles applied to the root component when <Code>size</Code> prop is
          set to <Code>&quot;medium&quot;</Code> or when <Code>size</Code> prop
          is undefined and the component as changed to its medium layout.
        </>
      ),
    },
  ];

  return (
    <Stack gap={4}>
      <MuiEnhancedChip
        componentName="IconStatus"
        overridePath="/components/IconStatus/iconStatusOverrides"
      />
      <Typography variant="subtitle1">
        <Code>IconStatus</Code> is a responsive component that renders takes in
        a heading, caption, icon, and color. The component styles the icon to
        match the given color and organises the layout of the component.
      </Typography>
      <Divider />
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            The usage way to use <Code>IconStatus</Code> is to provide the four
            required props:
          </Typography>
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
            <Code>IconStatus</Code> takes in one of four colors:
          </Typography>
          <List>
            <BulletListItem>
              <Code>&quot;success&quot;</Code> for active or successful
              operations.
            </BulletListItem>
            <BulletListItem>
              <Code>&quot;warning&quot;</Code> for processes that are about to
              begin.
            </BulletListItem>
            <BulletListItem>
              <Code>&quot;error&quot;</Code> for processes that have failed or
              where an error has occurred.
            </BulletListItem>
            <BulletListItem>
              <Code>&quot;disabled&quot;</Code> for inactive process
            </BulletListItem>
          </List>
          <Typography>
            All of these colors are already apart of the MUI theme.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>
              Be aware of <Code>&quot;disabled&quot;</Code>
            </AlertTitle>
            The <Code>&quot;disabled&quot;</Code> options where a process or
            operation is inactive. If you want to disable the whole{" "}
            <Code>IconStatus</Code> to inform the user that this
            process/operation is currently not supported, use the{" "}
            <Code>disabled</Code> prop.
          </Alert>
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-disabled`} level={2}>
            Disabled
          </SectionHeading>
          <Typography>
            You can pass in a <Code>disabled</Code> flag which will style not
            just the icon but the text to show that the <Code>IconStatus</Code>{" "}
            is disabled.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": disabledSample,
            }}
            showCode
            showPreview
          />
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-size`} level={2}>
            Size
          </SectionHeading>
          <Typography>
            As the screen size changes, so does the layout of the{" "}
            <Code>IconStatus</Code>. However, the size can be fixed with the{" "}
            <Code>size</Code> prop.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": sizeSample,
            }}
            showCode
            showPreview
          />
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-position`} level={2}>
            Icon Position and Size
          </SectionHeading>
          <Typography>
            You can also change the position of the icon. By default, it is
            positioned at the start but it can be position in the center or at
            the end.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>
              Center when <Code>size</Code> is <Code>&quot;small&quot;</Code>
            </AlertTitle>
            The icon cannot be rendered in the center whilst <Code>size</Code>{" "}
            is <Code>&quot;small&quot;</Code> (implicitly or explicitly
            defined), instead, the icon is positioned at the start. To resolve
            this, ensure you set <Code>size</Code> to{" "}
            <Code>&quot;medium&quot;</Code>.
          </Alert>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": iconPositionSample,
            }}
            showCode
            showPreview
          />
          <Typography>
            You can also modify the amount of space that is taken up by the icon
            by using the <Code>iconSize</Code> prop.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": iconSizeSample,
            }}
            showCode
            showPreview
          />
        </Stack>
      </Stack>
      <Divider flexItem />
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-css-classes`}>
          CSS Classes
        </SectionHeading>
        <TableContainer>
          <TableHead>
            <TableRow>
              <TableCell>Class name</TableCell>
              <TableCell>Rule name</TableCell>
              <TableCell>Description</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cssClasses.map((cssClass) => (
              <TableRow key={cssClass.name}>
                <TableCell
                  sx={{
                    fontWeight: 700,
                    color: "var(--mui-palette-primary-light)",
                  }}
                >
                  <Code>.ForestIconStatus-{cssClass.name}</Code>
                </TableCell>
                <TableCell>
                  <Code>{cssClass.name}</Code>
                </TableCell>
                <TableCell>{cssClass.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Stack>
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/IconStatus/index.ts" />
      </Stack>
    </Stack>
  );
}
