import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/usePrevious-basic?raw";

import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#use-previous-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>usePrevious</Code> is a hook that allows a component to keep
          track of the previous value of a variable.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-previous-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          <Code>useEventListener</Code> takes in an argument <Code>value</Code>,
          which is the current value of the variable. Then, it creates two refs,
          one called <Code>currentRef</Code>, which holds the present value of
          the variable, and another called <Code>previousRef</Code>, which has
          the previous value of the variable. The hook compares the current
          value with the previous value. If it&apos;s different, it updates the{" "}
          <Code>previousRef</Code> with the current value and the{" "}
          <Code>currentRef</Code> with the new value. Then, it returns the{" "}
          <Code>previousRef.current</Code>.
        </Typography>
        <CodePreview
          showPreview
          showCode
          files={{
            "/App.tsx": basicSample,
          }}
          customSetup={{
            dependencies,
          }}
        />
      </Stack>
    </Stack>
  );
}
