import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import FormHelperText from "./FormHelperText";
import formHelperTextClasses, {
  formHelperTextName,
  getFormHelperTextUtilityClass,
} from "./formHelperTextClasses";

describe("FormHelperText", () => {
  it("renders the message without a severity", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormHelperText>Shown on the network</FormHelperText>
    );

    expect(screen.getByText("Shown on the network")).toHaveClass(
      formHelperTextClasses.root
    );
    expect(screen.getByText("Shown on the network")).not.toHaveClass(
      "Mui-error"
    );
    await expectNoA11yViolations(container);
  });

  it.each([
    ["error", formHelperTextClasses.severityError],
    ["warning", formHelperTextClasses.severityWarning],
    ["info", formHelperTextClasses.severityInfo],
    ["success", formHelperTextClasses.severitySuccess],
  ] as const)("adds the %s class", async (severity, className) => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormHelperText severity={severity}>Message</FormHelperText>
    );

    expect(screen.getByText("Message")).toHaveClass(className);
    await expectNoA11yViolations(container);
  });

  it("marks an error as MUI's error state", () => {
    renderWithProviders(<FormHelperText severity="error">Bad</FormHelperText>);

    expect(screen.getByText("Bad")).toHaveClass("Mui-error");
  });

  it("indents contained text and keeps the consumer's classes", () => {
    renderWithProviders(
      <FormHelperText className="extra" classes={{ root: "mine" }} contained>
        Message
      </FormHelperText>
    );

    expect(screen.getByText("Message")).toHaveClass(
      formHelperTextClasses.contained,
      "mine",
      "extra"
    );
  });

  it("takes default props from the theme", () => {
    renderWithProviders(<FormHelperText>Message</FormHelperText>, {
      theme: createTheme({
        components: {
          [formHelperTextName]: { defaultProps: { severity: "warning" } },
        },
      }),
    });

    expect(screen.getByText("Message")).toHaveClass(
      formHelperTextClasses.severityWarning
    );
  });

  it("generates its utility classes", () => {
    expect(getFormHelperTextUtilityClass("root")).toBe(
      formHelperTextClasses.root
    );
  });
});
