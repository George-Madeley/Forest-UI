"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import PaletteIcon from "@mui/icons-material/Palette";
import Box from "@mui/material/Box";
import Chip, { ChipProps } from "@mui/material/Chip";

import MuiEnhancedDialog, {
  MuiEnhancedDialogProps,
} from "~/components/muiEnhanced/MuiEnhancedDialog";

type MuiEnhancedChipProps = ChipProps & MuiEnhancedDialogProps;

export default function MuiEnhancedChip({
  overridePath,
  componentName,
  packageName,
  ...chipProps
}: MuiEnhancedChipProps) {
  const dialogs = useDialogs();

  const handleClick = () => {
    dialogs.open(MuiEnhancedDialog, {
      overridePath,
      componentName,
      packageName,
    });
  };

  return (
    <Box>
      <Chip
        color="primary"
        icon={<PaletteIcon />}
        label="Supports MUI Theme"
        onClick={handleClick}
        sx={[
          {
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
          },
          // primary.main on the tinted background is 3.5:1 in light mode.
          (theme) =>
            theme.applyStyles("light", {
              color: theme.vars?.palette.primary.dark,
              "&:hover": { color: theme.vars?.palette.primary.contrastText },
            }),
        ]}
        {...chipProps}
      />
    </Box>
  );
}
