import Alert, { alertClasses } from "@mui/material/Alert";
import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { renderWithProviders, screen } from "../../../tests/utils/render";
import alertVariants from "./alertVariants";

describe("alertVariants", () => {
  it.each(["light", "dark"] as const)(
    "gives standardOutlined the standard tint and an outline in %s mode",
    (mode) => {
      /** A theme with the variants. */
      const theme = createTheme({
        palette: { mode },
        components: { MuiAlert: { variants: alertVariants } },
      });
      renderWithProviders(
        <Alert severity="success" variant="standardOutlined">
          Saved
        </Alert>,
        { theme }
      );

      expect(screen.getByRole("alert")).toHaveStyle({
        backgroundColor: (mode === "light" ? theme.lighten : theme.darken)(
          theme.palette.success.light,
          0.9
        ),
        border: `1px solid ${theme.palette.success.light}`,
      });
    }
  );

  it("follows the Alert's color over its severity", () => {
    /** A theme with the variants. */
    const theme = createTheme({
      components: { MuiAlert: { variants: alertVariants } },
    });
    renderWithProviders(
      <Alert color="error" severity="success" variant="standardOutlined">
        Failed
      </Alert>,
      { theme }
    );

    /** The alert. */
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass(alertClasses.colorError);
    expect(alert).toHaveStyle({
      border: `1px solid ${theme.palette.error.light}`,
    });
  });

  it("can be the theme's default variant", () => {
    /** A theme defaulting to standardOutlined. */
    const theme = createTheme({
      components: {
        MuiAlert: {
          defaultProps: { variant: "standardOutlined" },
          variants: alertVariants,
        },
      },
    });
    renderWithProviders(<Alert severity="info">Note</Alert>, { theme });

    expect(screen.getByRole("alert")).toHaveStyle({
      border: `1px solid ${theme.palette.info.light}`,
    });
  });
});
