import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import nonBooleanSample from "~/examples/ToggleForm-nonBoolean?raw";
import usageSample from "~/examples/ToggleForm-usage?raw";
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
  return (
    <Stack spacing={4}>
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
            hide related form items to a toggle on/off input element.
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
            The <Code>header</Code> component does need to be exclusively a
            boolean input; you can use any time of input as long as the entered
            value cna be process into a boolean value to then toggle the open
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
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/ToggleForm.tsx" />
      </Stack>
    </Stack>
  );
}
