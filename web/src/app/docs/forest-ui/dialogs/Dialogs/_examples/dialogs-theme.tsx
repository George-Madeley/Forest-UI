import type {} from "@forest/ui/themeCssVarsAugmentation";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  components: {
    ForestConfirmDialog: {
      defaultProps: { okText: "Yes", cancelText: "No" },
      styleOverrides: {
        title: ({ theme }) => ({ color: theme.palette.primary.main }),
        okButton: { fontWeight: 700 },
      },
    },
    ForestEditorDialog: {
      defaultProps: { okText: "Save" },
    },
  },
});
