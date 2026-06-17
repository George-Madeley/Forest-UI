"use client";

import PaletteIcon from "@mui/icons-material/Palette";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip, { ChipProps } from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DialogProps, useDialogs } from "@toolpad/core/useDialogs";

import Code from "./Code";
import CodeBlock from "./CodeBlock";

interface MuiEnhancedDialogProps {
  overridePath: string;
  componentName: string;
}

function MuiEnhancedDialog({
  open,
  onClose,
  payload,
}: DialogProps<MuiEnhancedDialogProps, void>) {
  const { overridePath, componentName } = payload;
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
            {`import type {} from "@forest/ui${overridePath}";`}
          </CodeBlock>
          <Typography>
            or if you want all component theme augmentations:
          </Typography>
          <CodeBlock language="typescript">
            import type &#123;&#125; from
            &quot;@forest/ui/themeCssVarsAugmentation&quot;;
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

type MuiEnhancedChipProps = ChipProps & MuiEnhancedDialogProps;

export default function MuiEnhancedChip({
  overridePath,
  componentName,
  ...chipProps
}: MuiEnhancedChipProps) {
  const dialogs = useDialogs();

  const handleClick = () => {
    console.log("click");
    dialogs.open(MuiEnhancedDialog, { overridePath, componentName });
  };

  return (
    <Box>
      <Chip
        color="primary"
        icon={<PaletteIcon />}
        label="Supports MUI Theme"
        onClick={handleClick}
        sx={{
          border: (theme) => `1px solid ${theme.vars?.palette.primary.main}`,
          color: (theme) => theme.vars?.palette.primary.main,
          background: (theme) =>
            `rgba(${theme.vars?.palette.primary.darkChannel} / 0.2)`,
          p: 1,
          borderRadius: "15px",
          boxShadow: (theme) =>
            `0px 10px 100px 50px rgba(${theme.vars?.palette.primary.darkChannel} / 0.5)`,
          "&:hover": {
            color: (theme) => theme.vars?.palette.primary.contrastText,
            background: (theme) => theme.vars?.palette.primary.main,
            boxShadow: (theme) =>
              `0px 10px 100px 40px rgba(${theme.vars?.palette.primary.darkChannel} / 0.8)`,
          },
        }}
        {...chipProps}
      />
    </Box>
  );
}
