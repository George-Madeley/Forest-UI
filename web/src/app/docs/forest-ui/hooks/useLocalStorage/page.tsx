import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import Link from "~/components/NextLink";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import UsageExample from "./_examples/useLocalStorage-usage";
import usageExample from "./_examples/useLocalStorage-usage?raw";
import { useLocalStorageNavItem } from "./item";

export const metadata = pageMetadata(useLocalStorageNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useLocalStorage</Code> is a hook that keeps a serializable
          state value in sync with local storage.
        </Typography>
        <Alert severity="info">
          If you prefer state to remain in-sync with session storage, please
          see:{" "}
          <Link
            href="/docs/forest-ui/hooks/useSessionStorage"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            useSessionStorage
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
            <Code>useLocalStorage</Code> takes in two arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>key</Code> is the unique identifier of the state value
                when stored in local storage,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>initialState</Code> the initial value of the state if no
                found in local storage, or a function returning it. The state
                type is inferred from it as <Code>useState</Code> does, so
                <Code>useLocalStorage(&quot;count&quot;, 0)</Code> holds a
                <Code>number</Code>. Values are stored as JSON, so{" "}
                <Code>bigint</Code> isn&apos;t allowed.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>useLocalStorage</Code> hook returns the state value, the
            setter, and a method to remove the key-value pair from local storage
            and set the state back to its initial value.
          </Typography>
          <Typography>
            If <Code>useLocalStorage</Code> hook is used in multiple places with
            the same key, the state values will remain in-sync with each other.
            This also works across tabs. i.e., if the user has multiple tabs of
            the same app open and makes a state change in one of them, all of
            the tabs will acquire that new state value.
          </Typography>
          <Typography>
            The hook is safe to use in server-rendered pages. During server
            rendering and hydration it returns <Code>initialState</Code>, and
            the stored value follows immediately after, so server and client
            markup match. <Code>initialState</Code> is not written to local
            storage until the value is set, and a stored value that is not valid
            JSON reads as <Code>initialState</Code>.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useLocalStorage" />
    </Stack>
  );
}
