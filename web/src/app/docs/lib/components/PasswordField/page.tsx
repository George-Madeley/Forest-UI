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
import getPageId from "~/utils/getPageId";

import StrengthExample from "./_examples/PasswordField-strength";
import strengthExample from "./_examples/PasswordField-strength?raw";
import UsageExample from "./_examples/PasswordField-usage";
import usageExample from "./_examples/PasswordField-usage?raw";
import ValidationExample from "./_examples/PasswordField-validation";
import validationExample from "./_examples/PasswordField-validation?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root container of the <Code>PasswordField</Code> component,
          wrapping the input, strength segments, and helper text.
        </>
      ),
    },
    {
      name: "input",
      description: (
        <>
          The themed <Code>TextField</Code> input element
        </>
      ),
    },
    {
      name: "strength",
      description: (
        <>The container that wraps the password strength segments.</>
      ),
    },
    {
      name: "segment",
      description: <>An individual password strength segment bar.</>,
    },
    {
      name: "helperText",
      description: (
        <>The helper text element rendered underneath the strength segments.</>
      ),
    },
    {
      name: "colorError",
      description: (
        <>Applied to the helper text when the field is in an error state.</>
      ),
    },
    {
      name: "colorError_",
      description: (
        <>
          Applied to a strength segment when the score is <Code>1</Code>{" "}
          (weakest).
        </>
      ),
    },
    {
      name: "colorWarning",
      description: (
        <>
          Applied to a strength segment when the score is <Code>2</Code>.
        </>
      ),
    },
    {
      name: "colorSuccess",
      description: (
        <>
          Applied to a strength segment when the score is <Code>3</Code>.
        </>
      ),
    },
    {
      name: "colorSuccess_",
      description: (
        <>
          Applied to a strength segment when the score is <Code>4</Code>{" "}
          (strongest).
        </>
      ),
    },
    {
      name: "disabled",
      description: (
        <>
          Applied to the root of the <Code>PasswordField</Code> component if the{" "}
          <Code>disabled</Code>
          prop is set.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="PasswordField"
        overridePath="/components/PasswordField/passwordFieldOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>PasswordField</Code> is an expansion upon the Material UI{" "}
          <Code>TextField</Code>. <Code>PasswordField</Code> extends all of the{" "}
          <Code>TextField</Code> props but adds the ability to toggle the
          visibility of the password and show the strength of the entered
          password.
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
            Rendering the <Code>PasswordField</Code> shows a{" "}
            <Code>TextField</Code> component with an <Code>IconButton</Code> as
            its end adornment. Clicking this button toggles the visibility of
            the user input. If you do not want to show this end adornment, use
            the <Code>TextField</Code> component instead.
          </Typography>
          <Typography>
            It should be noted that if the browser has an password management
            extension installed (i.e., KeePass), a secondary password visibility
            toggle may be visible. This will not interfere with the{" "}
            <Code>PasswordFields</Code>&apos;s <Code>IconButton</Code>.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-strength`} level={1}>
            Show Strength
          </SectionHeading>
          <Typography>
            The <Code>PasswordField</Code> contains a a{" "}
            <Code>showStrength</Code> prop which when set, the component will
            render a password strength measurement. This is calculated using{" "}
            <Code>zxcvbn</Code> library.
          </Typography>
          <CodePreview code={strengthExample} language="tsx">
            <StrengthExample />
          </CodePreview>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-validation`} level={1}>
            Validate Strength
          </SectionHeading>
          <Typography>
            <Code>zxcvbn</Code> provides a function that can be used to check
            the strength of the entered password. This can be combined with a
            form validation library such as <Code>react-hook-form</Code> to
            ensure a user enters a password of s given strength.
          </Typography>
          <CodePreview code={validationExample} language="tsx">
            <ValidationExample />
          </CodePreview>
        </Stack>
      </Stack>
      <Divider flexItem />
      <CssClassesTable
        componentName="ForestPasswordField"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/PasswordField/index.ts" />
      </Stack>
    </Stack>
  );
}
