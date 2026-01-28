import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useDebounce-basic?raw";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#use-debounce-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useDebounce</Code> is a hook that allows a component to
          delay the execution of a callback function for a specified amount of
          time.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-debounce-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          The hook uses a built-in <Code>useEffect</Code> hook and the{" "}
          <Code>useTimeout</Code> hook. <Code>useDebounce</Code> takes in three
          arguments:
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
              should listen to for changes and re-run the callback if any of the
              dependencies change.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          <Code>useDebounce</Code> hook uses the <Code>useTimeout</Code> hook to
          create a timeout that will invoke callback function after the
          specified delay. The <Code>useEffect</Code> hook is used to set the
          timeout on mount and clear it on unmount. The first{" "}
          <Code>useEffect</Code> will call the reset function when any
          dependencies change, and the second <Code>useEffect</Code> call the
          clear function when the component unmounts.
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
      </Stack>
    </Stack>
  );
}
