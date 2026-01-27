import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useWindowSize-basic?raw";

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
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#use-window-size-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useWindowSize</Code> is a hook that allows a component to
          keep track of the current size of the browser window.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-window-size-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          The hook creates an object called <Code>windowSize</Code> that
          contains the width and height of the browser window and sets the
          initial state using the
          <Code>window.innerWidth</Code> and <Code>window.innerHeight</Code>{" "}
          properties.
        </Typography>
        <Typography>
          It uses the <Code>useEventListener</Code> hook to add a resize event
          listener to the window object and updates the state with the new width
          and height of the window when the event occurs.
        </Typography>
        <Typography>
          It returns the <Code>windowSize</Code> object, which contains the
          current width and height of the browser window.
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
        <Typography>
          This hook can be helpful in situations where you want to make a
          responsive design and adapt the layout or behavior of a component
          based on the size of the browser window.
        </Typography>
      </Stack>
    </Stack>
  );
}
