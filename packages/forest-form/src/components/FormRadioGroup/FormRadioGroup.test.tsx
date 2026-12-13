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
import FormRadioGroup from "./FormRadioGroup";
import formRadioGroupClasses, {
  formRadioGroupName,
  getFormRadioGroupUtilityClass,
} from "./formRadioGroupClasses";

/** The bands a radio can use. */
const bands = [
  { value: 1, label: "Low" },
  { value: 2, label: "High" },
  { value: 3, label: "Auto", disabled: true },
];

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: number | null;
}

describe("FormRadioGroup", () => {
  it("names the group of radios and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormRadioGroup
          control={control}
          helperText="The radio's band"
          info="Auto picks the band itself."
          label="Band"
          name="band"
          onBlur={onBlur}
          onChange={onChange}
          options={bands}
        />
      ),
      { defaultValues: { band: null } }
    );
    /** The group of radios. */
    const group = screen.getByRole("radiogroup", { name: "Band" });

    await userEvent.click(screen.getByRole("radio", { name: "High" }));
    await userEvent.tab();

    expect(form().getValues("band")).toBe(2);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 2);
    expect(onBlur).toHaveBeenCalled();
    expect(form().getFieldState("band").isTouched).toBe(true);
    expect(screen.getByRole("radio", { name: "Auto" })).toBeDisabled();
    expect(group).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formRadioGroupClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the first radio", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormRadioGroup
          control={control}
          info={null}
          label="Band"
          name="band"
          options={bands}
          rules={{ required: "Pick a band" }}
        />
      ),
      { defaultValues: { band: null } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("band"));

    expect(screen.getByRole("radiogroup", { name: "Band" })).toBeInvalid();
    expect(
      screen.getByRole("radiogroup", { name: "Band" })
    ).toHaveAccessibleDescription("Error Pick a band");
    await waitFor(() =>
      expect(screen.getByRole("radio", { name: "Low" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormRadioGroup
        disableController
        hideInfo
        info={null}
        label="Band"
        name="band"
        onChange={onChange}
        options={bands}
        value={1}
      />
    );

    expect(screen.getByRole("radio", { name: "Low" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "High" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 2);
    expect(screen.getByRole("radiogroup", { name: "Band" })).toBeVisible();
    await expectNoA11yViolations(container);
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormRadioGroup
        disableController
        info={null}
        label="Field"
        name="field"
        options={bands}
      />,
      {
        theme: createTheme({
          components: {
            [formRadioGroupName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormRadioGroupUtilityClass("root")).toBe(
      formRadioGroupClasses.root
    );
  });
});
