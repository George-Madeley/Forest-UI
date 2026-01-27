import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useTimeout-basic?raw";

import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import BulletListItem from "~/components/BulletListItem";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#use-timeout-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useTimeout</Code> is a hook that allows a component to set
          and clear a timeout.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-timeout-basic">
        <Typography variant="h5">Usage</Typography>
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
          The hook returns an object with two properties: <Code>reset</Code> and{" "}
          <Code>clear</Code>, functions that can be used to reset or clear the
          timeout.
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
          remove it on unmount. The <Code>reset</Code> function is a combination
          of <Code>clear</Code> and <Code>set</Code> functions. Finally, the{" "}
          <Code>useEffect</Code> hook ensures that the functions are only
          recreated when their dependencies change.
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
