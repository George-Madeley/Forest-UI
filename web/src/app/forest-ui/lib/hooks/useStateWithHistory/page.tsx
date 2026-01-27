import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useStateWithHistory-basic?raw";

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
      <Contents
        links={[{ href: "#use-state-with-history-basic", label: "Usage" }]}
      />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useStateWithHistory</Code> is a hook that allows a component
          to keep track of a state&apos;s history.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-state-with-history-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          <Code>useStateWithHistory</Code> takes two arguments:
        </Typography>
        <List dense>
          <BulletListItem>
            <Typography>
              <Code>defaultValue</Code> is the initial value of the state
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>capacity</Code> is an optional argument that sets the
              maximum number of states that should be stored in history.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          The hook creates two refs, one called <Code>historyRef</Code> that
          holds an array of the state&apos;s history, and another called{" "}
          <Code>pointerRef</Code> that has the current pointer of the history.
          It also creates three callback functions: <Code>set</Code>,{" "}
          <Code>back</Code>, and <Code>forward</Code>. The <Code>set</Code>{" "}
          function is used to set the state, it works similarly to the built-in
          setState function, but it also keeps track of the state&apos;s history
          by adding the new value to the history array and updating the{" "}
          <Code>pointerRef</Code>. The function can take a value or a callback
          function that receives the current state as an argument. The function
          also ensures that the history array&apos;s capacity is not exceeded by
          removing the oldest element.
        </Typography>
        <Typography>
          The <Code>back</Code> function navigates the previous state in
          history. It decrements the <Code>pointerRef</Code> and updates the
          state with the earlier value of the history array.
        </Typography>
        <Typography>
          The <Code>forward</Code> function navigates the next state in history.
          It increments the pointerRef and updates the state with the next value
          in the history array.
        </Typography>
        <Typography>
          The <Code>go</Code> function navigates a specific state in history. It
          sets the pointerRef to the index passed as an argument and updates the
          state with the value at that index in the history array.
        </Typography>
        <Typography>The hook returns an array with two elements:</Typography>
        <List dense>
          <BulletListItem>
            <Typography>The current state value,</Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              An object that contains the history array, the pointer, and the
              functions <Code>set</Code>, <Code>back</Code>,{" "}
              <Code>forward</Code>, and <Code>go</Code>.
            </Typography>
          </BulletListItem>
        </List>
        <CodePreview
          showPreview
          showCode
          previewProps={{
            style: {
              height: "400px",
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
