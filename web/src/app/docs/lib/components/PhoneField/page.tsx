import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodeBlock from "~/components/CodeBlock";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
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
    <Stack spacing={4}>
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
          <Alert severity="info">
            <AlertTitle>Requirements</AlertTitle>
            To render the component correctly, you will need to add{" "}
            <Code>&quot;react-international-phone/style.css&quot;</Code> to you
            imports, which comes from the <Code>react-international-phone</Code>{" "}
            library:
            <pre>
              <code>
                import &quot;react-international-phone/style.css&quot;;
              </code>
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
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/PhoneField.tsx" />
      </Stack>
    </Stack>
  );
}
