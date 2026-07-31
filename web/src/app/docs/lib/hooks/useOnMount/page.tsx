import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import resetSample from "~/examples/useOnMount-reset?raw";
import usageSample from "~/examples/useOnMount-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    dompurify: "latest",
    notistack: "latest",
  };
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useOnMount</Code> is a hook that allows a component to run a
          callback function on mount and never again unless reset.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>The hook takes in two arguments:</Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>callback</Code> is the function that should be called on
                mount
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>dependencies</Code> is an array of values that the hook
                should listen to for changes.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            The hook uses the <Code>useRef</Code> hook to create a reference{" "}
            <Code>firstRenderRef</Code>
            with the initial value as true. This reference will be used to track
            the first render of the component.
          </Typography>
          <Typography>
            The <Code>useEffect</Code> hook is used to call the callback on
            mount. Inside the <Code>useEffect</Code> function, it checks whether
            this is the first render of the component by checking the{" "}
            <Code>firstRenderRef</Code> value. If yes, it calls the callback
            code and sets the reference to false. Else, it continues without
            calling the callback.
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
            The <Code>useOnMount</Code> hook returns a reset function which,
            when called, resets the value of the <Code>firstRenderRef</Code> to
            true so that the next time one of the dependencies change, the
            callback gets run again.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": resetSample,
            }}
            showCode
            showPreview
          />
          <Typography>
            This hook can be helpful in situations where you want to run some
            logic only on mount and never again unless explicitly given
            permission to do so.
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/useOnMount.ts" />
      </Stack>
    </Stack>
  );
}
