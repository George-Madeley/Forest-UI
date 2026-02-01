import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import Section from "~/components/layout/Section";
import usageSample from "~/examples/usePrevious-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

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
          The <Code>usePrevious</Code> is a hook that allows a component to keep
          track of the previous value of a variable.
        </Typography>
      </Stack>
      <Divider />
      <Section id={`${pageId}-api`} title="API">
        <Section id={`${pageId}-usage`} level={1} title="Usage">
          <Typography>
            <Code>useEventListener</Code> takes in an argument{" "}
            <Code>value</Code>, which is the current value of the variable.
            Then, it creates two refs, one called <Code>currentRef</Code>, which
            holds the present value of the variable, and another called{" "}
            <Code>previousRef</Code>, which has the previous value of the
            variable. The hook compares the current value with the previous
            value. If it&apos;s different, it updates the{" "}
            <Code>previousRef</Code> with the current value and the{" "}
            <Code>currentRef</Code> with the new value. Then, it returns the{" "}
            <Code>previousRef.current</Code>.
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
      </Section>
      <Section id={`${pageId}-dependencies`} title="Dependencies">
        <DependencyTable file="hooks/usePrevious.ts" />
      </Section>
    </Stack>
  );
}
