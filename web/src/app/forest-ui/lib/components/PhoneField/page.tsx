import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import Section from "~/components/layout/Section";
import usageSample from "~/examples/PhoneField-usage?raw";
import validateSample from "~/examples/PhoneField-validation?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    "react-international-phone": "latest",
  };
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>PhoneField</Code> is an expansion upon the Material UI{" "}
          <Code>TextField</Code>. <Code>PhoneField</Code> extends all of the{" "}
          <Code>TextField</Code> props but adds the ability to show a dropdown
          to select the country area code.
        </Typography>
        <Alert severity="info">
          <AlertTitle>Requirements</AlertTitle>
          <Code>PhoneField</Code> relies on the{" "}
          <Code>react-international-phone</Code> library. To install this
          library with yarn, please use the following code:
          <pre>
            <code>yarn add react-international-phone</code>
          </pre>
          In addition, you will need to add{" "}
          <Code>&quot;react-international-phone/style.css&quot;</Code> to you
          imports:
          <pre>
            <code>import &quot;react-international-phone/style.css&quot;;</code>
          </pre>
          or to the <Code>&lt;link&gt;</Code> in you HTML file:
          <pre>
            <code>
              &lt;link rel=&quot;stylesheet&quot;
              href=&quot;react-international-phone/style.css&quot; /&gt;
            </code>
          </pre>
        </Alert>
      </Stack>
      <Divider />
      <Section id={`${pageId}-api`} title="API">
        <Section id={`${pageId}-usage`} level={1} title="Usage">
          <Typography>
            Rendering the <Code>PhoneField</Code> shows a <Code>TextField</Code>{" "}
            component with a <Code>Select</Code> as its start adornment.
            Clicking this <Code>Select</Code> allows the user to select the area
            code for their phone number. This <Code>Select</Code> renders the
            countries in alphabetical order and is searchable using the
            keyboard.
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
        </Section>
        <Section
          id={`${pageId}-validation`}
          level={1}
          title="Validate PhoneField"
        >
          <Typography>
            The <Code>react-international-phone</Code> library recommends using
            the <Code>google-libphonenumber</Code> library to validate the
            entered phone number. This can be integrated into a for management
            library such as <Code>react-hook-form</Code>:
          </Typography>
          <CodePreview
            customSetup={{
              dependencies: {
                ...dependencies,
                "react-hook-form": "latest",
                "google-libphonenumber": "latest",
              },
            }}
            files={{
              "/App.tsx": validateSample,
            }}
            showCode
            showPreview
          />
        </Section>
      </Section>
      <Section id={`${pageId}-dependencies`} title="Dependencies">
        <DependencyTable file="components/PhoneField.tsx" />
      </Section>
    </Stack>
  );
}
