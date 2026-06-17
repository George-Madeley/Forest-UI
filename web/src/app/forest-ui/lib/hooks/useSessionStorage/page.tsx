import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/useSessionStorage-usage?raw";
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
          The <Code>useSessionStorage</Code> is a hook that keeps a serializable
          state value in sync with session storage.
        </Typography>
        <Alert severity="info">
          If you prefer state to remain in-sync with local storage, please see:
          <Link
            href="/forest-ui/lib/hooks/useLocalStorage"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /forest-ui/hooks/useLocalStorage
          </Link>
        </Alert>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            <Code>useEventListener</Code> takes in two arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>key</Code> is the unique identifier of the state value
                when stored in session storage,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>initialState</Code> the initial value of the state if no
                found in session storage.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>useSessionStorage</Code> hook returns the state value, the
            setter, and a method to remove the key-value pair from session
            storage and set the state back to its initial value.
          </Typography>
          <Typography>
            If <Code>useSessionStorage</Code> hook is used in multiple places
            with the same key, the state values will remain in-sync with each
            other. This also works across tabs. i.e., if the user has multiple
            tabs of the same app open and makes a state change in one of them,
            all of the tabs will acquire that new state value.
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
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="hooks/useSessionStorage.ts" />
      </Stack>
    </Stack>
  );
}
