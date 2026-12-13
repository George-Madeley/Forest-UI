import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import FormGutter from "./FormGutter";
import formGutterClasses, {
  formGutterName,
  getFormGutterUtilityClass,
} from "./formGutterClasses";

describe("FormGutter", () => {
  it("puts a hidden bar on the left of its content", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormGutter>
        <p>Content</p>
      </FormGutter>
    );
    /** The root. */
    const root = container.querySelector(`.${formGutterClasses.root}`);

    expect(root).toHaveClass(formGutterClasses.positionLeft);
    expect(root).not.toHaveClass(formGutterClasses.active);
    expect(root?.firstElementChild).toHaveClass(formGutterClasses.bar);
    expect(root?.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("Content").parentElement).toHaveClass(
      formGutterClasses.content
    );
    await expectNoA11yViolations(container);
  });

  it("shows the bar in the severity's colour, on the right", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormGutter active position="right" severity="warning">
        <p>Content</p>
      </FormGutter>
    );

    expect(container.querySelector(`.${formGutterClasses.root}`)).toHaveClass(
      formGutterClasses.active,
      formGutterClasses.positionRight,
      formGutterClasses.severityWarning
    );
    await expectNoA11yViolations(container);
  });

  it("passes the ref, classes, className and sx to the root", () => {
    /** The root's ref. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <FormGutter
        className="extra"
        classes={{ bar: "my-bar" }}
        ref={ref}
        sx={{ m: 2 }}
      />
    );

    expect(ref.current).toHaveClass(formGutterClasses.root, "extra");
    expect(ref.current?.firstElementChild).toHaveClass("my-bar");
  });

  it("takes default props from the theme", () => {
    /** The render result. */
    const { container } = renderWithProviders(<FormGutter />, {
      theme: createTheme({
        components: { [formGutterName]: { defaultProps: { active: true } } },
      }),
    });

    expect(container.querySelector(`.${formGutterClasses.root}`)).toHaveClass(
      formGutterClasses.active
    );
  });

  it("generates its utility classes", () => {
    expect(getFormGutterUtilityClass("root")).toBe(formGutterClasses.root);
  });
});
