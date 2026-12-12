import Box from "@mui/material/Box";
import { describe, expect, it } from "vitest";

import { renderWithProviders, screen } from "../../../tests/utils/render";
import visuallyHidden from "./visuallyHidden";

describe("visuallyHidden", () => {
  it("hides the element visually but keeps it accessible", () => {
    renderWithProviders(
      <button type="button">
        <Box component="span" sx={visuallyHidden}>
          Close dialog
        </Box>
      </button>
    );

    /** The hidden text. */
    const text = screen.getByText("Close dialog");
    expect(screen.getByRole("button", { name: "Close dialog" })).toBeVisible();
    expect(text).toHaveStyle({
      position: "absolute",
      width: "1px",
      overflow: "hidden",
    });
  });
});
