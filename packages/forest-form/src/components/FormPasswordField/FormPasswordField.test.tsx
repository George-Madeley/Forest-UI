import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormPasswordField from "./FormPasswordField";
import formPasswordFieldClasses, {
  formPasswordFieldName,
  getFormPasswordFieldUtilityClass,
} from "./formPasswordFieldClasses";

/** The form's values. */
interface Values {
  /** The new password. */
  password: string;
}

describe("FormPasswordField", () => {
  it("binds the field with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormPasswordField
          control={control}
          estimateStrength={() => 2}
          helperText="At least 12 characters"
          info="Used to sign in to the device."
          label="Password"
          name="password"
          onChange={onChange}
          showStrength
        />
      ),
      { defaultValues: { password: "" } }
    );
    /** The input. */
    const input = screen.getByLabelText("Password");

    await userEvent.type(input, "secret");

    expect(form().getValues("password")).toBe("secret");
    await userEvent.tab();
    expect(form().getFieldState("password").isTouched).toBe(true);
    expect(onChange).toHaveBeenCalled();
    expect(input).toHaveAccessibleDescription("At least 12 characters");
    expect(container.querySelector("#password")).toHaveClass(
      formPasswordFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error once and focuses from setFocus", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormPasswordField
          control={control}
          info={null}
          label="Password"
          name="password"
          rules={{ required: "Enter a password" }}
        />
      ),
      { defaultValues: { password: "" } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("password"));
    /** The input. */
    const input = screen.getByLabelText("Password");

    expect(screen.getAllByText("Enter a password")).toHaveLength(1);
    expect(input).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormPasswordField
        disableController
        info={null}
        label="Password"
        name="password"
        onChange={onChange}
        value="abc"
      />
    );

    expect(screen.getByLabelText("Password")).toHaveValue("abc");
    await userEvent.type(screen.getByLabelText("Password"), "d");
    expect(onChange).toHaveBeenCalled();
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormPasswordField
        disableController
        info={null}
        label="Password"
        name="password"
      />,
      {
        theme: createTheme({
          components: {
            [formPasswordFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormPasswordFieldUtilityClass("root")).toBe(
      formPasswordFieldClasses.root
    );
  });
});
