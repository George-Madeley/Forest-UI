import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/blocker-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    "react-router": "latest",
  };

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>Blocker</Code> module is a context-provider-hook system
          which solves{" "}
          <Link href="https://reactrouter.com/api/hooks/useBlocker">
            React Routers <Code>useBlocker</Code> issue
          </Link>{" "}
          by providing a queue based system for navigational blocking
          conditions.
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
            In a standard CSR React Router application, if developer wanted to
            block a user on navigation given a condition, they would need to use{" "}
            <Link href="https://reactrouter.com/api/hooks/useBlocker">
              React Routers <Code>useBlocker</Code>
            </Link>{" "}
            which blocks the navigation. The developer would then need to create
            a <Code>useEffect</Code> function to listen from when the block
            occurred. This <Code>useEffect</Code> would then need to call an
            asynchronous function to determine if the blocker should allow
            navigation to proceed or if the blocker should be reset. This is a
            tedious design but also comes with a serious flaw: only one{" "}
            <Code>useBlocker</Code> can be used at any given time. If multiple
            are used at the same time, unknown problems can occur where multiple
            blocker paths are executes causing incorrect UI or affects.
          </Typography>
          <Typography>
            To solve this, Forest-UI provides this <Code>blocker</Code> module
            which allows developers to register a blocker condition and
            subscribe to the event of navigation blocking based on their
            condition.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            openCode
            previewProps={{
              style: {
                height: "350px",
              },
            }}
            showCode
          />
          <Typography>
            To get started, you need to first create one instance of{" "}
            <Code>BlockerProvider</Code> in a high-order component near global
            scope allowing any part of your app to access. This provider keeps
            track of all of the blocking conditions and managers when the app
            should block navigation. Now, you can use <Code>useBlocker</Code>{" "}
            anywhere in your code. This hook requires three arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>tag</Code> is a unique ID for your blocking condition and
                event. It is used if you want to remove or update your condition
                and event handler. It is recommended to use the React{" "}
                <Code>useId</Code> hook to create a unique ID,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>condition</Code> is a function which when run should
                return true if the app should block navigation or false
                otherwise. This function has the same signature as the one given
                to{" "}
                <Link href="https://reactrouter.com/api/hooks/useBlocker#:~:text=//%20Function%20version-,let%20blocker%20%3D%20useBlocker(,)%3B,-Copy%20code%20to">
                  React Routers <Code>useBlocker</Code>
                </Link>
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>handler</Code> is a function that handles the blocked
                event. If should return <Code>&quot;proceed&quot;</Code> if the
                blocker should allow the navigation to proceed, or{" "}
                <Code>&quot;reset&quot;</Code> if the block should reset but
                prevent navigation.
              </Typography>
            </BulletListItem>
          </List>
          <Alert severity="warning">
            <AlertTitle>Can only be using in CSR apps</AlertTitle>
            This module can only be used in client-side render application as
            per the condition laid out by{" "}
            <Link
              color="inherit"
              href="https://reactrouter.com/api/hooks/useBlocker#:~:text=Allow%20the%20application%20to%20block%20navigations%20within%20the%20SPA%20and%20present%20the%20user%20a%20confirmation%20dialog%20to%20confirm%20the%20navigation.%20Mostly%20used%20to%20avoid%20using%20half%2Dfilled%20form%20data.%20This%20does%20not%20handle%20hard%2Dreloads%20or%20cross%2Dorigin%20navigations."
            >
              React Routers <Code>useBlocker</Code>
            </Link>
          </Alert>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable
          file={[
            "hooks/useBlocker.ts",
            "providers/BlockerProvider.tsx",
            "hooks/useBlocker.ts",
          ]}
        />
      </Stack>
    </Stack>
  );
}
