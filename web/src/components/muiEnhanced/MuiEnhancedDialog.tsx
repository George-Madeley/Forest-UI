"use client";

import { DialogProps } from "@forest/ui/types/dialogs";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";

export interface MuiEnhancedDialogProps {
  overridePath: string;
  componentName: string;
  /**
   * Package the component belongs to.
   * @default "@forest/ui"
   */
  packageName?: string;
}

export default function MuiEnhancedDialog({
  open,
  onClose,
  payload,
}: DialogProps<MuiEnhancedDialogProps, void>) {
  const { overridePath, componentName } = payload;
  const packageName = payload.packageName ?? "@forest/ui";
  return (
    <Dialog fullWidth maxWidth="md" onClose={() => onClose()} open={open}>
      <DialogTitle>
        <Code>{componentName}</Code> is MUI Theme Enhanced!
      </DialogTitle>
      <DialogContent>
        <Stack spacing={1}>
          <Typography>
            You can use this component within the MUI <Code>createTheme()</Code>{" "}
            function allowing you to define default values for the components
            associated props. All you need to do is import the following type in
            the same file as you have defined your theme.
          </Typography>
          <CodeBlock language="typescript">
            {`import type {} from "${packageName}${overridePath}";`}
          </CodeBlock>
          <Typography>
            or if you want all component theme augmentations:
          </Typography>
          <CodeBlock language="typescript">
            {`import type {} from "${packageName}/themeCssVarsAugmentation";`}
          </CodeBlock>
          <Typography>
            Now, you can override the default values of the
            {componentName}&apos;s props as outlined in the{" "}
            <Link href="https://mui.com/material-ui/customization/theme-components/">
              MUI Docs
            </Link>
            . Just ensure you prepend the <Code>&quot;Atl&quot;</Code> to the
            component name instead of <Code>&quot;Mui&quot;</Code>.
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose()}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
