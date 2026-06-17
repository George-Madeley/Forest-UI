import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/useTimeout-usage?raw";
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
          The <Code>useTimeout</Code> is a hook that allows a component to set
          and clear a timeout.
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
            <Code>useTimeout</Code> takes two arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> that is called after the specified delay,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>delay</Code> is the time in milliseconds that should pass
                before the callback is invoked.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            The hook returns an object with two properties: <Code>reset</Code>{" "}
            and <Code>clear</Code>, functions that can be used to reset or clear
            the timeout.
          </Typography>
          <Typography>
            The hook uses the <Code>useRef</Code> hook to create two references:{" "}
            <Code>callbackRef</Code>
            and <Code>timeoutRef</Code>. The <Code>callbackRef</Code> holds the
            callback function as a mutable value, and <Code>timeoutRef</Code>{" "}
            contains the timeout id returned by
            <Code>setTimeout()</Code> function.
          </Typography>
          <Typography>
            The <Code>useEffect</Code> hook is used to ensure that the{" "}
            <Code>callbackRef.current</Code> always has the latest callback
            passed.
          </Typography>
          <Typography>
            The <Code>set</Code> function creates a new timeout using{" "}
            <Code>setTimeout</Code>, invoking the callback function after the
            specified delay. The <Code>clear</Code> function clears the timeout
            using <Code>clearTimeout</Code>. Then there is an another{" "}
            <Code>useEffect</Code> hook is used to set the timeout on mount and
            remove it on unmount. The <Code>reset</Code> function is a
            combination of <Code>clear</Code> and <Code>set</Code> functions.
            Finally, the <Code>useEffect</Code> hook ensures that the functions
            are only recreated when their dependencies change.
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
        <DependencyTable file="hooks/useTimeout.ts" />
      </Stack>
    </Stack>
  );
}
