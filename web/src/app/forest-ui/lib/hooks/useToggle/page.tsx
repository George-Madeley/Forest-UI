import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Section from "~/components/layout/Section";
import basicSample from "~/examples/useToggle-basic?raw";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useToggle</Code> is a hook that allows a component to toggle
          a value between true and false.
        </Typography>
      </Stack>
      <Divider />
      <Section id="use-timeout-basic" title="Usage">
        <Typography>
          <Code>useToggle</Code> takes in a <Code>defaultValue</Code> argument
          to initialize the value state. Then, it return an array with two
          elements: the current value and a function called{" "}
          <Code>toggleValue</Code> that toggles the value between true and
          false. The function accepts one parameter. It sets the value to the
          parameter If the parameter is boolean. Otherwise, it toggles the
          current value.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": basicSample,
          }}
          showCode
          showPreview
        />
      </Section>
    </Stack>
  );
}
