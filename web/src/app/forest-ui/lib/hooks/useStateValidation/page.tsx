import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useStateValidation-basic?raw";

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
        links={[{ href: "#use-state-validation-basic", label: "Usage" }]}
      />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useStateValidation</Code> is a hook tht allows a component
          to keep track of a state value and validate the state value on each
          change.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-state-validation-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          <Code>useStateValidation</Code> takes two arguments:
        </Typography>
        <List dense>
          <BulletListItem>
            <Typography>
              <Code>validationFunc</Code> is a function that will be called with
              the new state value on each state change. It should return a
              boolean indicating whether the state value is valid,
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>initialValue</Code> is the initial value of the state.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          The <Code>useState</Code> hook is used to initialize the state with
          the provided initial value and the validation state with the result of
          the validation function called on the initial value.
        </Typography>
        <Typography>
          The <Code>useCallback</Code> hook is used to create a callback
          function that updates the state and validation state with the new
          value passed to it.
        </Typography>
        <Typography>
          It returns an array containing three properties:
        </Typography>
        <List dense>
          <BulletListItem>
            <Typography>
              <Code>state</Code> is the current state value,
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>setState</Code> is a callback function that should be passed
              to an input/form element and will update the state and validation
              state with the new value.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>isValid</Code> is a boolean indicating whether the state
              value is valid.
            </Typography>
          </BulletListItem>
        </List>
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
