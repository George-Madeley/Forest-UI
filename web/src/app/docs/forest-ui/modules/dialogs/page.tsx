import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import AlertExample from "./_examples/dialogs-alert";
import alertExample from "./_examples/dialogs-alert?raw";
import ConfirmExample from "./_examples/dialogs-confirm";
import confirmExample from "./_examples/dialogs-confirm?raw";
import CustomDialogExample from "./_examples/dialogs-custom";
import customDialogExample from "./_examples/dialogs-custom?raw";
import overrideExample from "./_examples/dialogs-override?raw";
import PromptExample from "./_examples/dialogs-prompt";
import promptExample from "./_examples/dialogs-prompt?raw";
import UsageExample from "./_examples/dialogs-usage";
import usageExample from "./_examples/dialogs-usage?raw";
import { dialogsNavItem } from "./item";

export const metadata = pageMetadata(dialogsNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>DialogsProvider</Code> and <Code>useDialogs</Code> provide an
          imperative API for opening and closing dialogs from anywhere in the
          component tree, without needing to manage dialog open state manually.
          It ships with <Code>alert</Code>, <Code>confirm</Code>, and{" "}
          <Code>prompt</Code> dialogs out of the box, and supports opening fully
          custom dialog components via <Code>open</Code>.
        </Typography>
      </Stack>

      <Divider />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-what-it-does`} level={1}>
            What it does
          </SectionHeading>

          <Typography>
            <Code>DialogsProvider</Code> maintains a stack of currently open
            dialogs. Each dialog is opened by calling{" "}
            <Code>open(Component, payload, options)</Code>, which:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                Assigns the dialog a stable key so its internal state is
                preserved across re-renders.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Creates a <Code>Promise</Code> that resolves with the dialog
                result once it is closed.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Renders the dialog <Code>Component</Code> with <Code>open</Code>
                , <Code>payload</Code>, and an <Code>onClose</Code> callback.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Keeps the dialog mounted for <Code>unmountAfter</Code>{" "}
                milliseconds after it closes, so exit animations can complete
                before it is removed from the stack.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            The <Code>useDialogs</Code> hook exposes this API to descendant
            components, along with three preconfigured helpers —{" "}
            <Code>alert</Code>, <Code>confirm</Code>, and <Code>prompt</Code> —
            built on top of <Code>open</Code>.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-setup`} level={1}>
            Setup
          </SectionHeading>

          <Typography>
            Wrap the part of your application that needs access to dialogs with{" "}
            <Code>DialogsProvider</Code>. This is typically done once, near the
            root of the application.
          </Typography>

          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-dialogs-provider-props`} level={1}>
            <Code>DialogsProvider</Code> props
          </SectionHeading>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Prop</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Default</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>unmountAfter</Code>
                  </TableCell>
                  <TableCell>
                    <Code>number</Code>
                  </TableCell>
                  <TableCell>
                    <Code>1000</Code>
                  </TableCell>
                  <TableCell>
                    Time, in milliseconds, to keep a closed dialog mounted
                    before removing it from the stack. Allows exit animations to
                    complete.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>container</Code>
                  </TableCell>
                  <TableCell>
                    <Code>PortalProps[&quot;container&quot;]</Code>
                  </TableCell>
                  <TableCell>
                    <Code>document.body</Code>
                  </TableCell>
                  <TableCell>
                    The element (or function returning one) that dialogs are
                    appended to. Determines which React context providers the
                    rendered dialogs have access to. Can be set from a ref, and
                    supports server-side rendering.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>Components</Code>
                  </TableCell>
                  <TableCell>
                    <Code>DialogsContext[&quot;Components&quot;]</Code>
                  </TableCell>
                  <TableCell>
                    <Code>{"{}"}</Code>
                  </TableCell>
                  <TableCell>
                    Overrides for the default <Code>Alert</Code>,{" "}
                    <Code>Confirm</Code>, and <Code>Prompt</Code> dialog
                    components used by <Code>useDialogs</Code>.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-use-dialogs`} level={1}>
            <Code>useDialogs</Code>
          </SectionHeading>

          <Typography>
            Call <Code>useDialogs()</Code> within a component rendered beneath{" "}
            <Code>DialogsProvider</Code> to access the dialog API. Calling it
            outside of a provider throws an error.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Return value</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>alert</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      (msg: ReactNode, options?: AlertOptions) =&gt;
                      Promise&lt;void&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Opens an alert dialog. Resolves once the user closes it.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>confirm</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      (msg: ReactNode, options?: ConfirmOptions) =&gt;
                      Promise&lt;boolean&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Opens a confirmation dialog. Resolves to <Code>true</Code>{" "}
                    when confirmed, or <Code>false</Code> when cancelled.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>prompt</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      (msg: ReactNode, options?: PromptOptions) =&gt;
                      Promise&lt;string | null&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Opens a prompt dialog requesting user input. Resolves to the
                    entered string when confirmed, or <Code>null</Code> when
                    cancelled. The title defaults to <Code>Prompt</Code>, and{" "}
                    <Code>msg</Code> labels the text field for screen readers.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>open</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      (Component, payload?, options?) =&gt; Promise&lt;R&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Opens any dialog component satisfying{" "}
                    <Code>DialogComponent&lt;P, R&gt;</Code>, passing an
                    optional payload. Resolves with the dialog&apos;s result.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>close</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      (dialog: Promise&lt;R&gt;, result: R) =&gt;
                      Promise&lt;R&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Programmatically closes a dialog opened via{" "}
                    <Code>open</Code>, passing the given result. Waits for the
                    dialog&apos;s <Code>onClose</Code> callback to resolve
                    before closing.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-alert`} level={1}>
            Alert dialogs
          </SectionHeading>

          <Typography>
            Use <Code>alert</Code> to display a message with a single
            acknowledgement action. The returned promise resolves once the user
            closes the dialog.
          </Typography>

          <CodePreview code={alertExample} language="tsx">
            <AlertExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-confirm`} level={1}>
            Confirm dialogs
          </SectionHeading>

          <Typography>
            Use <Code>confirm</Code> to ask the user to confirm or cancel an
            action. The returned promise resolves to <Code>true</Code> or{" "}
            <Code>false</Code>.
          </Typography>

          <CodePreview code={confirmExample} language="tsx">
            <ConfirmExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-prompt`} level={1}>
            Prompt dialogs
          </SectionHeading>

          <Typography>
            Use <Code>prompt</Code> to request text input from the user. The
            returned promise resolves to the entered string, or{" "}
            <Code>null</Code> if the user cancels.
          </Typography>

          <CodePreview code={promptExample} language="tsx">
            <PromptExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-custom-dialogs`} level={1}>
            Custom dialogs
          </SectionHeading>

          <Typography>
            Use <Code>open</Code> to render any custom dialog component. A
            custom dialog component must accept <Code>open</Code>,{" "}
            <Code>payload</Code>, and <Code>onClose</Code> props (matching{" "}
            <Code>DialogProps&lt;P, R&gt;</Code>), and call{" "}
            <Code>onClose(result)</Code> when it should close.
          </Typography>

          <Typography>
            <Code>open</Code> accepts a payload of any shape, forwarded to the
            component as <Code>payload</Code>, and returns a promise that
            resolves with whatever result the dialog passes to{" "}
            <Code>onClose</Code>.
          </Typography>

          <CodePreview code={customDialogExample} language="tsx">
            <CustomDialogExample />
          </CodePreview>

          <Typography>
            <Code>options.onClose</Code> can be used to run logic (such as an
            async request) before the dialog&apos;s promise resolves and the
            dialog is removed from the stack.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-overriding-defaults`} level={1}>
            Overriding default dialogs
          </SectionHeading>

          <Typography>
            The default <Code>Alert</Code>, <Code>Confirm</Code>, and{" "}
            <Code>Prompt</Code> dialog components used by <Code>alert</Code>,{" "}
            <Code>confirm</Code>, and <Code>prompt</Code> can be replaced via
            the <Code>Components</Code> prop on <Code>DialogsProvider</Code>.
          </Typography>
          <CodeBlock language="tsx">{overrideExample}</CodeBlock>
          <Typography>
            Replacement components must implement the same props contract as the
            default dialogs they replace.
          </Typography>
        </Stack>
      </Stack>

      <SeeMore href="/docs/forest-ui/modules/dialogs" />
    </Stack>
  );
}
