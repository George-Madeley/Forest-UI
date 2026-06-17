import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/useStateValidation-usage?raw";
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
          The <Code>useStateValidation</Code> is a hook tht allows a component
          to keep track of a state value and validate the state value on each
          change.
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
            <Code>useStateValidation</Code> takes two arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>validationFunc</Code> is a function that will be called
                with the new state value on each state change. It should return
                a boolean indicating whether the state value is valid,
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
            the provided initial value and the validation state with the result
            of the validation function called on the initial value.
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
                <Code>setState</Code> is a callback function that should be
                passed to an input/form element and will update the state and
                validation state with the new value.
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
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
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
        <DependencyTable file="hooks/useStateValidation.ts" />
      </Stack>
    </Stack>
  );
}
