import type {} from "@forest/ui/themeCssVarsAugmentation";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  components: {
    ForestPlateButton: {
      defaultProps: { color: "secondary", seed: 3 },
      styleOverrides: {
        root: ({ theme }) => ({
          padding: theme.spacing(2),
          textTransform: "none",
        }),
      },
      variants: [
        {
          props: { size: "small" },
          style: { fontSize: "1rem" },
        },
      ],
    },
    ForestPageContainer: {
      styleOverrides: {
        title: { fontWeight: 700 },
        content: ({ theme }) => ({ gap: theme.spacing(3) }),
      },
    },
  },
});
