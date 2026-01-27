import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/ToggleForm-basic?raw";
import nonBooleanSample from "~/examples/ToggleForm-nonBoolean?raw";

import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
    zxcvbn: "latest",
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#toggle-form-basic", label: "Basic" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>ToggleForm</Code> is a collapsible stack of components that
          can be controlled via the <Code>open</Code> prop.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="toggle-form-basic">
        <Typography variant="h5">Basic</Typography>
        <Typography>
          <Code>ToggleForm</Code> extends Material UI&apos;s <Code>Stack</Code>{" "}
          props whilst allowing developers to hide the children components based
          on the value of the <Code>open</Code> prop. The component provides a{" "}
          <Code>header</Code> prop to pass in a <Code>ReactNode</Code> to act as
          the means to toggle the open and close state of the component. Used
          for when the developer wants to hide related form items to a toggle
          on/off input element.
        </Typography>
        <CodePreview
          showPreview
          showCode
          previewProps={{
            style: {
              height: "300px",
            },
          }}
          files={{
            "/App.tsx": basicSample,
          }}
          customSetup={{
            dependencies,
          }}
        />
        <Typography>
          The <Code>header</Code> component does need to be exclusively a
          boolean input; you can use any time of input as long as the entered
          value cna be process into a boolean value to then toggle the open
          state of the <Code>ToggleForm</Code> component.
        </Typography>
        <CodePreview
          showPreview
          showCode
          previewProps={{
            style: {
              height: "200px",
            },
          }}
          files={{
            "/App.tsx": nonBooleanSample,
          }}
          customSetup={{
            dependencies,
          }}
        />
      </Stack>
    </Stack>
  );
}
