import Code from "~/components/Code";
import Contents from "~/components/Contents";

import addExample from "~/examples/Noti-add?raw";
import addErrorExample from "~/examples/Noti-addError?raw";
import closeExample from "~/examples/Noti-close?raw";
import drawerExample from "~/examples/Noti-drawer?raw";

import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AlertTitle from "@mui/material/AlertTitle";
import Alert from "@mui/material/Alert";
import CodePreview from "~/components/CodePreview";
import BulletListItem from "~/components/BulletListItem";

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
      <Contents
        links={[
          { href: "#noti-setup", label: "Setup" },
          { href: "#noti-provider", label: "NotiProvider" },
          { href: "#noti-provider-drawer", label: "Noti Drawer", nesting: 1 },
          {
            href: "#noti-provider-notistack",
            label: "Notistack",
            nesting: 1,
          },
          { href: "#noti-hook", label: "useNoti" },
          { href: "#noti-add-noti", label: "Add Noti", nesting: 1 },
          {
            href: "#noti-add-error-noti",
            label: "Add Error Noti",
            nesting: 1,
          },
          { href: "#noti-close-noti", label: "Close Noti", nesting: 1 },
          { href: "#noti-remove-noti", label: "Remove Noti", nesting: 1 },
        ]}
      />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          Noti (the prefix of notification) is a notification system designed on
          top of Notistack provided the ability the <i>cache</i> already seen
          Notis (notifications).
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="noti-setup">
        <Typography variant="h5">Setup</Typography>
        <Typography>
          The Noti system extends NotiStacks system by creating two areas: the
          staging area and the committed area. When a notification is fired, it
          lands in the staging area. This area should already be familiar with
          you if you&apos;ve already used NotiStack or Material UI
          notifications. This is the area when notifications appear for a given
          amount of time then automatically disappear. Once the notification
          leaves the staging area, it is either discarded or it is sent to the
          committed area. The committed area stores all notification until a
          user manually clears it. This is useful if you want show a
          notification drawer to the user for important notification.
        </Typography>
        <Typography>The Noti system consists of two parts:</Typography>
        <List dense>
          <BulletListItem>
            <Typography>
              <Code>NotiProvider</Code> is a component that provides the state
              and means to mutate the state to all of its children,
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>useNoti</Code> is a hook that gives the component access to
              the items provided by <Code>NotiProvider</Code>
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          To start using the Noti system, you first need to create an instance
          of the <Code>NotiProvider</Code>. Once provided, any child component
          can use the <Code>useNoti</Code> hook to gain access to the{" "}
          <Code>notiContext</Code> that the <Code>NotiProvider</Code> provides.
          If a component that is not a child of the <Code>NotiProvider</Code>{" "}
          attempts to uses the <Code>useNoti</Code> hook, a runtime error will
          occur, therefore, it is recommend to place the{" "}
          <Code>NotiProvider</Code> at the root of your app.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="noti-provider">
        <Typography variant="h5">
          <Code>NotiProvider</Code>
        </Typography>
        <Stack gap={2} id="noti-provider-drawer">
          <Typography variant="h6">Noti Drawer</Typography>
          <Typography>
            On top of holding the Noti state, the <Code>NotiProvider</Code> also
            provides an in-built Noti drawer to house all of the committed
            Notis. The <Code>useNoti</Code> hook provides to means to toggle the
            open state of this drawer.
          </Typography>
          <CodePreview
            showPreview
            showCode
            previewProps={{
              style: {
                height: "400px",
              },
            }}
            files={{
              "/App.tsx": drawerExample,
            }}
            customSetup={{
              dependencies,
            }}
          />
        </Stack>
        <Stack gap={2} id="noti-provider-notistack">
          <Typography variant="h6">Notistack</Typography>
          <Typography>
            This component wraps around Notistacks <Code>SnackbarProvider</Code>{" "}
            and also extends its props, therefore, if you are already using
            Notistacks <Code>SnackbarProvider</Code>, you can simple replace it
            with <Code>NotiProvider</Code> and all of the props will transfer
            across.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>
              <Code>SnackbarProvider</Code> excluded props
            </AlertTitle>
            <Typography>
              <Code>NotiProvider</Code> extends all the{" "}
              <Code>SnackbarProvider</Code> props apart from <Code>ref</Code>{" "}
              and <Code>components</Code>:
            </Typography>
            <List dense>
              <BulletListItem>
                <Typography>
                  <Code>ref</Code>: The <Code>ref</Code> instance is used by the{" "}
                  <Code>NotiProvider</Code> component, however, the{" "}
                  <Code>ref</Code> can be accessed by the <Code>useNoti</Code>{" "}
                  hook,
                </Typography>
              </BulletListItem>
              <BulletListItem>
                <Typography>
                  <Code>components</Code>: <Code>NotiProvider</Code> uses the{" "}
                  <Code>components</Code> hook to replace the default Notistack
                  notification style with a Material UI <Code>Alert</Code>. This
                  component is customizable via the Material UI theme.
                </Typography>
              </BulletListItem>
            </List>
          </Alert>
          <Typography>
            In addition to providing the same props as the{" "}
            <Code>SnackbarProvider</Code>, <Code>NotiProvider</Code> also
            provides two additional props:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>disableCommitArea</Code> if true, prevents all
                notifications from being added the commit area. toggling the
                value to tue will also erase all notifications in the committed
                area.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>disableNotiDrawer</Code> if true, the in-built
                notification drawer will be disabled and never open. The
                developer can still use the in-built drawer state to manage the
                open state of their own notification drawer/menu.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>scrollOffset</Code> Notification staging area positional
                offsets. Uses if you need to make sure the staging area does not
                overlap certain sections of the UI such as navigational bars.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
      </Stack>
      <Divider />
      <Stack gap={2} id="noti-hook">
        <Typography variant="h5">
          <Code>useNoti</Code>
        </Typography>
        <Stack gap={2} id="noti-add-noti">
          <Typography variant="h6">Add Notification</Typography>
          <Typography>
            <Code>useNoti</Code> returns an object consisting of multiple
            different methods and variables. One such method is{" "}
            <Code>addNoti()</Code> which provides the developer with the ability
            to added a notification. This function takes in either a{" "}
            <Code>string</Code> or a <Code>ReactNode</Code>.
          </Typography>
          <CodePreview
            showPreview
            showCode
            files={{
              "/App.tsx": addExample,
            }}
            customSetup={{
              dependencies,
            }}
          />
          <Typography>
            <Code>useNoti</Code> takes in a second optional argument{" "}
            <Code>options</Code> which extends the{" "}
            <Code>enqueueSnackbar()</Code> options from Notistack. Therefore, if
            you already use <Code>enqueueSnackbar</Code> throughout your code,
            this can be easily replaced with <Code>useNoti</Code>. The{" "}
            <Code>options</Code> also provides additional options outside of
            those provided by NotiStack. These include:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>commit</Code>: Whether to stage the notification in the
                stage area. This is used if you want to move notification s to a
                notification drawer after they have been displayed,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>onLeave</Code>: A callback that gets called when the
                notification leaves the staging area.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>onClick</Code>: An onClick callback to call when the user
                clicks the notification. Works regardless if in the staging or
                committed area.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
        <Stack gap={2} id="noti-add-error-noti">
          <Typography variant="h6">Add Error Notification</Typography>
          <Typography>
            There are sometimes instances where you may want to display an error
            notification produces by catching an error. This can be tricky to do
            in a type-safe way as most errors are of type <Code>unknown</Code>.
            As a result, you would need to manually check the type of the error,
            see if its not null, then check if a given key exist in the type and
            finally check if value associated with the key is not null. This can
            be difficult to do over and over again, therefore,{" "}
            <Code>useNoti</Code> provides a <Code>addErrorNoti()</Code> function
            which takes in a type <Code>unknown</Code>. The function performs
            all of the type checking for you and aims to display the error code
            and message.
          </Typography>
          <CodePreview
            showPreview
            showCode
            files={{
              "/App.tsx": addErrorExample,
            }}
            customSetup={{
              dependencies,
            }}
          />
        </Stack>
        <Stack gap={2} id="noti-close-noti">
          <Typography variant="h6">Close Notification</Typography>
          <Typography>
            Both <Code>addNoti()</Code> and <Code>addErrorNoti()</Code> return a
            unique identifier to the added Noti. This id can be passed to{" "}
            <Code>closeNoti()</Code> to programmatically close the Noti instead
            of the waiting for the user or the timeout. Closing a Noti just
            removes it from the staging area. To <i>remove</i> a notification
            from the committed area, use <Code>removeNoti()</Code>. If not key
            is provided, all staged Notification will be closed.
          </Typography>
          <CodePreview
            showPreview
            showCode
            previewProps={{
              style: {
                height: "300px",
              },
            }}
            files={{
              "/App.tsx": closeExample,
            }}
            customSetup={{
              dependencies,
            }}
          />
        </Stack>
        <Stack gap={2} id="noti-remove-noti">
          <Typography variant="h6">Remove Notification</Typography>
          <Typography>
            To remove a noti from the committed area, the id returned by either{" "}
            <Code>addNoti()</Code> or <Code>addErrorNoti()</Code> can be passed
            to <Code>removeNoti()</Code>. If not key is provided, all committed
            Notification will be closed.
          </Typography>
          {
            // todo: add code example
          }
        </Stack>
      </Stack>
    </Stack>
  );
}
