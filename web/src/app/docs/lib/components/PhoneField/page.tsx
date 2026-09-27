import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import CodePreview from "~/components/code/CodePreview";
import CssClassesTable, {
  CssClassDescriptor,
} from "~/components/CssClassesTable";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/PhoneField-usage";
import usageExample from "./_examples/PhoneField-usage?raw";
import ValidateExample from "./_examples/PhoneField-validation";
import validateExample from "./_examples/PhoneField-validation?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>The root `TextField` element of the `PhoneField` component.</>
      ),
    },
    {
      name: "adornment",
      description: (
        <>
          The <Code>InputAdornment</Code> wrapping the country dial-code
          selector.
        </>
      ),
    },
    {
      name: "countrySelect",
      description: (
        <>
          The country dial-code <Code>Select</Code> element.
        </>
      ),
    },
    {
      name: "countryOption",
      description: (
        <>
          A single country option within the country dial-code selector&apos;s
          dropdown.
        </>
      ),
    },
    {
      name: "disabled",
      description: (
        <>
          Applied to the root of the <Code>PhoneField</Code> component if the{" "}
          <Code>disabled</Code> prop is set.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="PhoneField"
        overridePath="/components/PhoneField/phoneFieldOverrides"
      />

      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>PhoneField</Code> is an expansion upon the Material UI{" "}
          <Code>TextField</Code>. <Code>PhoneField</Code> extends all of the{" "}
          <Code>TextField</Code> props but adds the ability to show a dropdown
          to select the country area code.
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
            Rendering the <Code>PhoneField</Code> shows a <Code>TextField</Code>{" "}
            component with a <Code>Select</Code> as its start adornment.
            Clicking this <Code>Select</Code> allows the user to select the area
            code for their phone number. This <Code>Select</Code> renders the
            countries in alphabetical order and is searchable using the
            keyboard.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
          <Alert severity="info">
            <AlertTitle>Requirements</AlertTitle>
            To render the component correctly, you will need to add{" "}
            <Code>&quot;react-international-phone/style.css&quot;</Code> to you
            imports, which comes from the <Code>react-international-phone</Code>{" "}
            library:
            <CodeBlock language="tsx">
              {'import "react-international-phone/style.css";'}
            </CodeBlock>
            or to the <Code>&lt;link&gt;</Code> in you HTML file:
            <CodeBlock language="tsx">
              {
                '<link rel="stylesheet" href="react-international-phone/style.css" />'
              }
            </CodeBlock>
          </Alert>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-validation`} level={1}>
            Validate PhoneField
          </SectionHeading>
          <Typography>
            The <Code>react-international-phone</Code> library recommends using
            the <Code>google-libphonenumber</Code> library to validate the
            entered phone number. This can be integrated into a for management
            library such as <Code>react-hook-form</Code>:
          </Typography>
          <CodePreview code={validateExample} language="tsx">
            <ValidateExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-serve-locally`} level={1}>
            Serve Maps Locally
          </SectionHeading>
          <Typography>
            The <Code>react-international-phone</Code> library fetches the maps
            from an external API. This can cause issues when the web app is
            hosted behind a reverse proxy. To remediate this issue,{" "}
            <Code>PhoneField</Code> provides a <Code>src</Code> prop to specify
            an alternative URL source to fetch the flags from. This can be set
            to the <Code>%PUBLIC%</Code> folder URL relative to your project.
          </Typography>
          <Typography>
            To serve the maps from the <Code>%PUBLIC%</Code> folder, you will
            need to download all the maps first. <Code>Forest-UI</Code> provides
            a script in the <Code>./scripts</Code> directory called{" "}
            <Code>downloadFlags.ts</Code> which, when run, will download all the
            required flags to a specified output directory:
          </Typography>
          <CodeBlock language="bash">
            ts-node downloadFlags.ts -o %PUBLIC%/images
          </CodeBlock>
          <Typography>
            In the example above, the svg maps are then downloaded to the{" "}
            <Code>%PUBLIC%/images</Code> directory. In this case, you would set
            the <Code>src</Code> prop to <Code>/images</Code>.
          </Typography>
        </Stack>
      </Stack>

      <Divider flexItem />

      <CssClassesTable
        componentName="ForestPhoneField"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/PhoneField/index.ts" />
      </Stack>
    </Stack>
  );
}
