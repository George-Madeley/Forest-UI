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
import FormCheckbox from "./FormCheckbox";
import formCheckboxClasses, {
  formCheckboxName,
  getFormCheckboxUtilityClass,
} from "./formCheckboxClasses";

/** The form's values. */
interface Values {
  /** Whether the terms are accepted. */
  accepted: boolean;
}

describe("FormCheckbox", () => {
  it("binds a boolean field with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCheckbox
          control={control}
          helperText="Required to sign up"
          info={null}
          label="Accept the terms"
          name="accepted"
          onChange={onChange}
        />
      ),
      { defaultValues: { accepted: false } }
    );
    /** The input. */
    const input = screen.getByRole("checkbox", { name: "Accept the terms" });

    expect(input).not.toBeChecked();
    expect(input).toHaveAccessibleDescription("Required to sign up");
    expect(container.querySelector("#accepted")).toHaveClass(
      formCheckboxClasses.root
    );

    await userEvent.click(input);

    expect(form().getValues("accepted")).toBe(true);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses from setFocus", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCheckbox
          control={control}
          info={null}
          label="Accept the terms"
          name="accepted"
          rules={{ required: "Accept the terms to go on" }}
        />
      ),
      { defaultValues: { accepted: false } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("accepted"));
    /** The input. */
    const input = screen.getByRole("checkbox", { name: "Accept the terms" });

    expect(input).toHaveAccessibleDescription(
      "Error Accept the terms to go on"
    );
    expect(input).toBeInvalid();
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.tab();
    expect(form().getFieldState("accepted").isTouched).toBe(true);
    await expectNoA11yViolations(container);
  });

  it("puts the label beside the checkbox with hideInfo", async () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormCheckbox
          control={control}
          hideInfo
          info={null}
          label="Accept the terms"
          name="accepted"
          slotProps={{ formControlLabel: { labelPlacement: "start" } }}
        />
      ),
      { defaultValues: { accepted: true } }
    );

    expect(
      screen.getByRole("checkbox", { name: "Accept the terms" })
    ).toBeChecked();
    expect(
      container.querySelector(".MuiFormControlLabel-labelPlacementStart")
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormCheckbox
        checked
        disableController
        info={null}
        label="Accept the terms"
        name="accepted"
        onChange={onChange}
      />
    );

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Accept the terms" })
    );

    expect(onChange).toHaveBeenCalledWith(expect.anything(), false);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormCheckbox
        disableController
        info={null}
        label="Accept the terms"
        name="accepted"
      />,
      {
        theme: createTheme({
          components: {
            [formCheckboxName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormCheckboxUtilityClass("root")).toBe(formCheckboxClasses.root);
  });
});
