import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import NextLink from "~/components/NextLink";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import dashboardExample from "./_examples/Account-dashboard?raw";
import UsageExample from "./_examples/Account-usage";
import usageExample from "./_examples/Account-usage?raw";
import { accountNavItem } from "./item";

export const metadata = pageMetadata(accountNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="Account"
        overridePath="/components/Account/accountOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>Account</Code> shows the signed-in user&apos;s avatar, which
          opens a menu with their name, email, any items you add, and a sign-out
          button. While signed out, it shows a sign-in button.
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
            <Code>Account</Code> reads the <Code>session</Code> and{" "}
            <Code>authentication</Code> passed to <Code>AppProvider</Code>; see{" "}
            <NextLink href="/docs/forest-ui/modules/app#app-session">
              Session and authentication
            </NextLink>
            . The example below provides them directly so you can sign in and
            out.
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                Signed in: the avatar shows the user&apos;s <Code>image</Code>,
                or their initials without one.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Signed out: a sign-in button calling{" "}
                <Code>authentication.signIn</Code>. Without{" "}
                <Code>authentication</Code>, nothing is shown, and the menu has
                no sign-out button.
              </Typography>
            </BulletListItem>
          </List>
          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-dashboard`} level={1}>
            In a dashboard
          </SectionHeading>
          <Typography>
            Place it in the <Code>toolbarActions</Code> slot of{" "}
            <Code>DashboardLayout</Code>:
          </Typography>
          <CodePreview code={dashboardExample} language="tsx" />
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-customization`} level={1}>
            Customization
          </SectionHeading>
          <Typography>
            Change the text with <Code>labels</Code> (<Code>signIn</Code>,{" "}
            <Code>signOut</Code>, and <Code>account</Code>, the avatar
            button&apos;s tooltip and accessible name), and pass props to each
            part with <Code>slotProps</Code>: <Code>signInButton</Code>,{" "}
            <Code>avatarButton</Code>, <Code>avatar</Code>, <Code>popover</Code>
            , <Code>menu</Code>, and <Code>signOutButton</Code>. Add menu items,
            such as <Code>MenuItem</Code>s, as <Code>children</Code>: they show
            between the user&apos;s details and the sign-out button, and
            clicking one closes the menu, so open dialogs from them with{" "}
            <Code>useDialogs</Code>. <Code>AccountPreview</Code> is also
            exported to show a user elsewhere, for example in the sidebar.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/Account" />
    </Stack>
  );
}
