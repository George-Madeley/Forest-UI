import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import addExample from "~/examples/Noti-add?raw";
import addErrorExample from "~/examples/Noti-addError?raw";
import closeExample from "~/examples/Noti-close?raw";
import drawerExample from "~/examples/Noti-drawer?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
    dompurify: "latest",
  };
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          Noti (the prefix of notification) is a notification system designed on
          top of Notistack provided the ability the <i>cache</i> already seen
          Notis (notifications).
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-setup`} level={1}>
            Setup
          </SectionHeading>
          <Typography>
            The Noti system extends NotiStacks system by creating two areas: the
            staging area and the committed area. When a notification is fired,
            it lands in the staging area. This area should already be familiar
            with you if you&apos;ve already used NotiStack or Material UI
            notifications. This is the area when notifications appear for a
            given amount of time then automatically disappear. Once the
            notification leaves the staging area, it is either discarded or it
            is sent to the committed area. The committed area stores all
            notification until a user manually clears it. This is useful if you
            want show a notification drawer to the user for important
            notification.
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
                <Code>useNoti</Code> is a hook that gives the component access
                to the items provided by <Code>NotiProvider</Code>
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            To start using the Noti system, you first need to create an instance
            of the <Code>NotiProvider</Code>. Once provided, any child component
            can use the <Code>useNoti</Code> hook to gain access to the{" "}
            <Code>notiContext</Code> that the <Code>NotiProvider</Code>{" "}
            provides. If a component that is not a child of the{" "}
            <Code>NotiProvider</Code> attempts to uses the <Code>useNoti</Code>{" "}
            hook, a runtime error will occur, therefore, it is recommend to
            place the <Code>NotiProvider</Code> at the root of your app.
          </Typography>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-provider`} level={1}>
            <Code>NotiProvider</Code>
          </SectionHeading>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-provider-drawer`} level={2}>
              Noti Drawer
            </SectionHeading>
            <Typography>
              On top of holding the Noti state, the <Code>NotiProvider</Code>{" "}
              also provides an in-built Noti drawer to house all of the
              committed Notis. The <Code>useNoti</Code> hook provides to means
              to toggle the open state of this drawer.
            </Typography>
            <CodePreview
              customSetup={{
                dependencies,
              }}
              files={{
                "/App.tsx": drawerExample,
              }}
              previewProps={{
                style: {
                  height: "400px",
                },
              }}
              showCode
              showPreview
            />
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-provider-notistack`} level={2}>
              Notistack
            </SectionHeading>
            <Typography>
              This component wraps around Notistacks{" "}
              <Code>SnackbarProvider</Code> and also extends its props,
              therefore, if you are already using Notistacks{" "}
              <Code>SnackbarProvider</Code>, you can simple replace it with{" "}
              <Code>NotiProvider</Code> and all of the props will transfer
              across.
            </Typography>
            <Alert severity="warning">
              <AlertTitle>
                <Code>SnackbarProvider</Code> excluded props
              </AlertTitle>
              <Typography color="inherit">
                <Code>NotiProvider</Code> extends all the{" "}
                <Code>SnackbarProvider</Code> props apart from <Code>ref</Code>{" "}
                and <Code>components</Code>:
              </Typography>
              <List dense>
                <BulletListItem>
                  <Typography color="inherit">
                    <Code>ref</Code>: The <Code>ref</Code> instance is used by
                    the <Code>NotiProvider</Code> component, however, the{" "}
                    <Code>ref</Code> can be accessed by the <Code>useNoti</Code>{" "}
                    hook,
                  </Typography>
                </BulletListItem>
                <BulletListItem>
                  <Typography color="inherit">
                    <Code>components</Code>: <Code>NotiProvider</Code> uses the{" "}
                    <Code>components</Code> hook to replace the default
                    Notistack notification style with a Material UI{" "}
                    <Code>Alert</Code>. This component is customizable via the
                    Material UI theme.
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
                  value to tue will also erase all notifications in the
                  committed area.
                </Typography>
              </BulletListItem>
              <BulletListItem>
                <Typography>
                  <Code>disableNotiDrawer</Code> if true, the in-built
                  notification drawer will be disabled and never open. The
                  developer can still use the in-built drawer state to manage
                  the open state of their own notification drawer/menu.
                </Typography>
              </BulletListItem>
              <BulletListItem>
                <Typography>
                  <Code>scrollOffset</Code> Notification staging area positional
                  offsets. Uses if you need to make sure the staging area does
                  not overlap certain sections of the UI such as navigational
                  bars.
                </Typography>
              </BulletListItem>
            </List>
          </Stack>
        </Stack>
        <Stack>
          <SectionHeading id={`${pageId}-hook`} level={1}>
            <Code>useNoti</Code>
          </SectionHeading>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-add-noti`} level={2}>
              Add Notification
            </SectionHeading>
            <Typography>
              <Code>useNoti</Code> returns an object consisting of multiple
              different methods and variables. One such method is{" "}
              <Code>addNoti()</Code> which provides the developer with the
              ability to added a notification. This function takes in either a{" "}
              <Code>string</Code> or a <Code>ReactNode</Code>.
            </Typography>
            <CodePreview
              customSetup={{
                dependencies,
              }}
              files={{
                "/App.tsx": addExample,
              }}
              showCode
              showPreview
            />
            <Typography>
              <Code>useNoti</Code> takes in a second optional argument{" "}
              <Code>options</Code> which extends the{" "}
              <Code>enqueueSnackbar()</Code> options from Notistack. Therefore,
              if you already use <Code>enqueueSnackbar</Code> throughout your
              code, this can be easily replaced with <Code>useNoti</Code>. The{" "}
              <Code>options</Code> also provides additional options outside of
              those provided by NotiStack. These include:
            </Typography>
            <List dense>
              <BulletListItem>
                <Typography>
                  <Code>commit</Code>: Whether to stage the notification in the
                  stage area. This is used if you want to move notification s to
                  a notification drawer after they have been displayed,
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
                  <Code>onClick</Code>: An onClick callback to call when the
                  user clicks the notification. Works regardless if in the
                  staging or committed area.
                </Typography>
              </BulletListItem>
            </List>
            <Typography>
              The <Code>Noti</Code> rendering system has the ability to render
              stringified HTML messages. Meaning if you were to receive an error
              message in the form of a HTML document from some API (i.e.,
              NGINX), <Code>Noti</Code> will be able to render that document
              correctly. This is done with the library <Code>dompurify</Code>.
            </Typography>
          </Stack>
          <Stack>
            <SectionHeading id={`${pageId}-add-error-noti`} level={2}>
              Add Error Notification
            </SectionHeading>
            <Typography>
              There are sometimes instances where you may want to display an
              error notification produces by catching an error. This can be
              tricky to do in a type-safe way as most errors are of type{" "}
              <Code>unknown</Code>. As a result, you would need to manually
              check the type of the error, see if its not null, then check if a
              given key exist in the type and finally check if value associated
              with the key is not null. This can be difficult to do over and
              over again, therefore, <Code>useNoti</Code> provides a{" "}
              <Code>addErrorNoti()</Code> function which takes in a type{" "}
              <Code>unknown</Code>. The function performs all of the type
              checking for you and aims to display the error code and message.
            </Typography>
            <CodePreview
              customSetup={{
                dependencies,
              }}
              files={{
                "/App.tsx": addErrorExample,
              }}
              showCode
              showPreview
            />
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-close-noti`} level={2}>
              Close Notification
            </SectionHeading>
            <Typography>
              Both <Code>addNoti()</Code> and <Code>addErrorNoti()</Code> return
              a unique identifier to the added Noti. This id can be passed to{" "}
              <Code>closeNoti()</Code> to programmatically close the Noti
              instead of the waiting for the user or the timeout. Closing a Noti
              just removes it from the staging area. To <i>remove</i> a
              notification from the committed area, use{" "}
              <Code>removeNoti()</Code>. If not key is provided, all staged
              Notification will be closed.
            </Typography>
            <CodePreview
              customSetup={{
                dependencies,
              }}
              files={{
                "/App.tsx": closeExample,
              }}
              previewProps={{
                style: {
                  height: "300px",
                },
              }}
              showCode
              showPreview
            />
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-remove-noti`} level={2}>
              Remove Notification
            </SectionHeading>
            <Typography>
              To remove a noti from the committed area, the id returned by
              either <Code>addNoti()</Code> or <Code>addErrorNoti()</Code> can
              be passed to <Code>removeNoti()</Code>. If not key is provided,
              all committed Notification will be closed.
            </Typography>
            {
              // todo: add code example
            }
          </Stack>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable
          file={["providers/NotiProvider.tsx", "hooks/useNoti.ts"]}
        />
      </Stack>
    </Stack>
  );
}
