import Link from "next/link";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useLocalStorage-basic?raw";

import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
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
        links={[{ href: "#use-local-storage-basic", label: "Usage" }]}
      />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useLocalStorage</Code> is a hook that keeps a serializable
          state value in sync with local storage.
        </Typography>
        <Alert severity="info">
          If you prefer state to remain in-sync with session storage, please
          see:
          <Link
            href="/forest-ui/lib/hooks/useSessionStorage"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /forest-ui/hooks/useSessionStorage
          </Link>
        </Alert>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-local-storage-basic">
        <Typography variant="h5">Usage</Typography>
        <Typography>
          <Code>useEventListener</Code> takes in two arguments:
        </Typography>
        <List dense>
          <BulletListItem>
            <Typography>
              <Code>key</Code> is the unique identifier of the state value when
              stored in local storage,
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>initialState</Code> the initial value of the state if no
              found in local storage.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          <Code>useLocalStorage</Code> hook returns the state value, the setter,
          and a method to remove the key-value pair from local storage and set
          the state back to its initial value.
        </Typography>
        <Typography>
          If <Code>useLocalStorage</Code> hook is used in multiple places with
          the same key, the state values will remain in-sync with each other.
          This also works across tabs. i.e., if the user has multiple tabs of
          the same app open and makes a state change in one of them, all of the
          tabs will acquire that new state value.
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
      </Stack>
    </Stack>
  );
}
