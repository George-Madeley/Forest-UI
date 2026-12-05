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

import UsageExample from "./_examples/useSessionStorage-usage";
import usageExample from "./_examples/useSessionStorage-usage?raw";
import { useSessionStorageNavItem } from "./item";

export const metadata = pageMetadata(useSessionStorageNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>useSessionStorage</Code> is a hook that keeps a serializable
          state value in sync with session storage.
        </Typography>
        <Alert severity="info">
          If you prefer state to remain in-sync with local storage, please see:{" "}
          <Link
            href="/docs/forest-ui/hooks/useLocalStorage"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            useLocalStorage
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
            <Code>useSessionStorage</Code> takes in two arguments:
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
                found in session storage, or a function returning it. The state
                type is inferred from it as <Code>useState</Code> does, so
                <Code>useSessionStorage(&quot;count&quot;, 0)</Code> holds a
                <Code>number</Code>. Values are stored as JSON, so{" "}
                <Code>bigint</Code> isn&apos;t allowed.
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
          <Typography>
            The hook is safe to use in server-rendered pages. During server
            rendering and hydration it returns <Code>initialState</Code>, and
            the stored value follows immediately after, so server and client
            markup match. <Code>initialState</Code> is not written to session
            storage until the value is set, and a stored value that is not valid
            JSON reads as <Code>initialState</Code>.
          </Typography>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/hooks/useSessionStorage" />
    </Stack>
  );
}
