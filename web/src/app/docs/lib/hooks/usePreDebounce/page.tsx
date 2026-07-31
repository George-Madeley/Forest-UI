import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/usePreDebounce-usage?raw";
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
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>usePreDebounce</Code> is a hook that allows a component to
          call a function and then prevent any subsequent calls for a given
          amount of time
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
            The hook uses a built-in <Code>useEffect</Code> hook,{" "}
            <Code>useRef</Code> hook, and the <Code>useTimeout</Code> hook.{" "}
            <Code>usePreDebounce</Code> takes in three arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> is the function that should be debounced,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>delay</Code> is the time in milliseconds that should pass
                before the callback is invoked.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>dependencies</Code> is an array of values that the hook
                should listen to for changes and re-run the callback if any of
                the dependencies change.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>usePreDebounce</Code> hook uses the <Code>useTimeout</Code>{" "}
            hook to create a timeout that will start once the function has been
            called. The timeout will invoke a reset function after the specified
            delay which reset an <Code>active</Code> allowing the returned
            function to be called again. If the returned function is called
            whilst the <Code>active</Code> flag is set, the function immediately
            returns. A <Code>useEffect</Code> hook is used to call the clear
            function when the component unmounts.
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
            <Code>usePreDebounce</Code> has the exact same call signature as the
            parsed in callback function meaning you can parse in the same
            arguments and expect the same return type.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>
              <Code>usePreDebounce</Code> throws an Error!
            </AlertTitle>
            The callback returned by the <Code>usePreDebounce</Code> hook does
            throw an error if the function was called at least twice within the
            given time period. Therefore, the function must be wrapped in a{" "}
            <Code>try...catch</Code> block. Why throw an error? This is so the
            return function has the exact same return type as the parsed in
            callback. The error message produced is exported and therefore can
            be used to make a comparison in your <Code>catch</Code> block and
            discard if needed.
          </Alert>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/usePreDebounce.ts" />
      </Stack>
    </Stack>
  );
}
