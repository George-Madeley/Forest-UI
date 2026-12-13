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
import FormSwitch from "./FormSwitch";
import formSwitchClasses, {
  formSwitchName,
  getFormSwitchUtilityClass,
} from "./formSwitchClasses";

/** The form's values. */
interface Values {
  /** Whether the radio is on. */
  enabled: boolean;
}

describe("FormSwitch", () => {
  it("binds a boolean field with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSwitch
          control={control}
          helperText="Restarts the radio"
          info={null}
          label="Enabled"
          name="enabled"
          onChange={onChange}
        />
      ),
      { defaultValues: { enabled: false } }
    );
    /** The input. */
    const input = screen.getByRole("switch", { name: "Enabled" });

    expect(input).not.toBeChecked();
    expect(input).toHaveAccessibleDescription("Restarts the radio");
    expect(container.querySelector("#enabled")).toHaveClass(
      formSwitchClasses.root
    );

    await userEvent.click(input);

    expect(form().getValues("enabled")).toBe(true);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses from setFocus", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSwitch
          control={control}
          info={null}
          label="Enabled"
          name="enabled"
          rules={{ required: "Turn it on" }}
        />
      ),
      { defaultValues: { enabled: false } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("enabled"));
    /** The input. */
    const input = screen.getByRole("switch", { name: "Enabled" });

    expect(input).toHaveAccessibleDescription("Error Turn it on");
    expect(input).toBeInvalid();
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.tab();
    expect(form().getFieldState("enabled").isTouched).toBe(true);
    await expectNoA11yViolations(container);
  });

  it("puts the label beside the switch with hideInfo", async () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormSwitch
          control={control}
          hideInfo
          info={null}
          label="Enabled"
          name="enabled"
          slotProps={{ formControlLabel: { labelPlacement: "start" } }}
        />
      ),
      { defaultValues: { enabled: true } }
    );

    expect(screen.getByRole("switch", { name: "Enabled" })).toBeChecked();
    expect(
      container.querySelector(".MuiFormControlLabel-labelPlacementStart")
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormSwitch
        checked
        disableController
        info={null}
        label="Enabled"
        name="enabled"
        onChange={onChange}
      />
    );

    await userEvent.click(screen.getByRole("switch", { name: "Enabled" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), false);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormSwitch
        disableController
        info={null}
        label="Enabled"
        name="enabled"
      />,
      {
        theme: createTheme({
          components: {
            [formSwitchName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormSwitchUtilityClass("root")).toBe(formSwitchClasses.root);
  });
});
