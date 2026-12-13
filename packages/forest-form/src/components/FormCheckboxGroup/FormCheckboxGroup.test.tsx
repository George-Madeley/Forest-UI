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
import FormCheckboxGroup from "./FormCheckboxGroup";
import formCheckboxGroupClasses, {
  formCheckboxGroupName,
  getFormCheckboxGroupUtilityClass,
} from "./formCheckboxGroupClasses";

/** The bands a radio can use. */
const bands = [
  { value: 1, label: "Low" },
  { value: 2, label: "High" },
  { value: 3, label: "Auto", disabled: true },
];

/** The form's values. */
interface Values {
  /** The bands scanned. */
  bands: number[];
}

describe("FormCheckboxGroup", () => {
  it("names the group of checkboxes and binds the checked values", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCheckboxGroup
          control={control}
          helperText="The bands to scan"
          info="Auto is set by the radio."
          label="Bands"
          name="bands"
          onBlur={onBlur}
          onChange={onChange}
          options={bands}
        />
      ),
      { defaultValues: { bands: [2] } }
    );
    /** The group of checkboxes. */
    const group = screen.getByRole("group", { name: "Bands" });

    await userEvent.click(screen.getByRole("checkbox", { name: "Low" }));
    expect(form().getValues("bands")).toEqual([1, 2]);
    await userEvent.click(screen.getByRole("checkbox", { name: "High" }));
    await userEvent.tab();

    expect(form().getValues("bands")).toEqual([1]);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [1]);
    expect(onBlur).toHaveBeenCalled();
    expect(screen.getByRole("checkbox", { name: "Auto" })).toBeDisabled();
    expect(group).toHaveAccessibleDescription("The bands to scan");
    expect(container.querySelector("#bands")).toHaveClass(
      formCheckboxGroupClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the first checkbox", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCheckboxGroup
          control={control}
          info={null}
          label="Bands"
          name="bands"
          options={bands}
          rules={{
            /** Fails with "Pick a band" for no bands. */
            validate: (value) => value.length > 0 || "Pick a band",
          }}
        />
      ),
      { defaultValues: { bands: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("bands"));

    expect(
      screen.getByRole("group", { name: "Bands" })
    ).toHaveAccessibleDescription("Error Pick a band");
    await waitFor(() =>
      expect(screen.getByRole("checkbox", { name: "Low" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormCheckboxGroup
        disableController
        hideInfo
        info={null}
        label="Bands"
        name="bands"
        onChange={onChange}
        options={bands}
        value={[2]}
      />
    );

    await userEvent.click(screen.getByRole("checkbox", { name: "Low" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), [1, 2]);
    expect(screen.getByRole("group", { name: "Bands" })).toBeVisible();
    await expectNoA11yViolations(container);
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormCheckboxGroup
        disableController
        info={null}
        label="Field"
        name="field"
        options={bands}
      />,
      {
        theme: createTheme({
          components: {
            [formCheckboxGroupName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormCheckboxGroupUtilityClass("root")).toBe(
      formCheckboxGroupClasses.root
    );
  });
});
