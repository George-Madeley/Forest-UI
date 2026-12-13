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
import FormToggleButtonGroup from "./FormToggleButtonGroup";
import formToggleButtonGroupClasses, {
  formToggleButtonGroupName,
  getFormToggleButtonGroupUtilityClass,
} from "./formToggleButtonGroupClasses";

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
  /** The bands scanned. */
  bands: number[];
}

describe("FormToggleButtonGroup", () => {
  it("names the group of buttons and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormToggleButtonGroup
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
      { defaultValues: { band: null, bands: [] } }
    );
    /** The group of buttons. */
    const group = screen.getByRole("group", { name: "Band" });

    await userEvent.click(screen.getByRole("button", { name: "High" }));
    expect(form().getValues("band")).toBe(2);
    await userEvent.click(screen.getByRole("button", { name: "High" }));
    await userEvent.tab();

    expect(form().getValues("band")).toBeNull();
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), null);
    expect(onBlur).toHaveBeenCalled();
    expect(group).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formToggleButtonGroupClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("keeps the value with disableDeselect", async () => {
    /** The form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormToggleButtonGroup
          control={control}
          disableDeselect
          info={null}
          label="Band"
          name="band"
          options={bands}
        />
      ),
      { defaultValues: { band: 1, bands: [] } }
    );

    await userEvent.click(screen.getByRole("button", { name: "Low" }));

    expect(form().getValues("band")).toBe(1);
  });

  it("binds several values when it isn't exclusive", async () => {
    /** The form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormToggleButtonGroup
          control={control}
          exclusive={false}
          info={null}
          label="Bands"
          name="bands"
          options={bands}
        />
      ),
      { defaultValues: { band: null, bands: [] } }
    );

    await userEvent.click(screen.getByRole("button", { name: "Low" }));
    await userEvent.click(screen.getByRole("button", { name: "High" }));

    expect(form().getValues("bands")).toEqual([1, 2]);
  });

  it("shows a validation error and focuses the first button", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormToggleButtonGroup
          control={control}
          info={null}
          label="Band"
          name="band"
          options={bands}
          rules={{ required: "Pick a band" }}
        />
      ),
      { defaultValues: { band: null, bands: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("band"));

    expect(
      screen.getByRole("group", { name: "Band" })
    ).toHaveAccessibleDescription("Error Pick a band");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Low" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormToggleButtonGroup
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

    expect(screen.getByRole("button", { name: "Low" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await userEvent.click(screen.getByRole("button", { name: "High" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 2);
    await expectNoA11yViolations(container);
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormToggleButtonGroup
        disableController
        info={null}
        label="Field"
        name="field"
        options={bands}
      />,
      {
        theme: createTheme({
          components: {
            [formToggleButtonGroupName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormToggleButtonGroupUtilityClass("root")).toBe(
      formToggleButtonGroupClasses.root
    );
  });
});
