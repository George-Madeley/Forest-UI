import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import { Band, bandLabels } from "../../../tests/utils/labels";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
  within,
} from "../../../tests/utils/render";
import { isUnspecified } from "../../utils/options";
import FormEnumCheckboxGroup from "./FormEnumCheckboxGroup";
import formEnumCheckboxGroupClasses, {
  formEnumCheckboxGroupName,
  getFormEnumCheckboxGroupUtilityClass,
} from "./formEnumCheckboxGroupClasses";

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: Band | null;
  /** The bands scanned. */
  bands: Band[];
}

/** The form's default values. */
const defaultValues: Values = { band: null, bands: [] };

describe("FormEnumCheckboxGroup", () => {
  it("offers the enum's entries and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumCheckboxGroup
          control={control}
          helperText="The radio's band"
          info="Auto picks the band itself."
          label="Bands"
          labels={bandLabels}
          name="bands"
          onChange={onChange}
        />
      ),
      { defaultValues }
    );
    /** The group. */
    const group = screen.getByRole("group", { name: "Bands" });

    await userEvent.click(screen.getByRole("checkbox", { name: "Band High" }));

    expect(form().getValues("bands")).toEqual([Band.BAND_HIGH]);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      Band.BAND_HIGH,
    ]);
    expect(within(group).queryByText("Band Unspecified")).toBeInTheDocument();
    expect(group).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#bands")).toHaveClass(
      formEnumCheckboxGroupClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("keeps only the entries filter returns true for", () => {
    renderForm<Values>(
      (control) => (
        <FormEnumCheckboxGroup
          control={control}
          filter={(detail) =>
            !isUnspecified(detail) && detail.value !== Band.BAND_AUTO
          }
          info={null}
          label="Bands"
          labels={bandLabels}
          name="bands"
        />
      ),
      { defaultValues }
    );

    expect(
      screen
        .getAllByRole("checkbox")
        .map((item) => item.closest("label, button")?.textContent)
    ).toEqual(["Band Low", "Band High"]);
  });

  it("shows a validation error and focuses the first entry", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumCheckboxGroup
          control={control}
          info={null}
          label="Bands"
          labels={bandLabels}
          name="bands"
          rules={{
            /** Fails with "Pick a band" while none is chosen. */
            validate: (value) =>
              (Array.isArray(value) ? value.length > 0 : value !== null) ||
              "Pick a band",
          }}
        />
      ),
      { defaultValues }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("bands"));

    expect(
      screen.getByRole("group", { name: "Bands" })
    ).toHaveAccessibleDescription("Error Pick a band");
    await waitFor(() =>
      expect(
        screen.getByRole("checkbox", { name: "Band Unspecified" })
      ).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormEnumCheckboxGroup
        disableController
        info={null}
        label="Bands"
        labels={bandLabels}
        name="bands"
        onChange={onChange}
        value={[Band.BAND_LOW]}
      />
    );

    expect(screen.getByRole("checkbox", { name: "Band Low" })).toBeChecked();
    await userEvent.click(screen.getByRole("checkbox", { name: "Band High" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), [
      Band.BAND_LOW,
      Band.BAND_HIGH,
    ]);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormEnumCheckboxGroup
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
      />,
      {
        theme: createTheme({
          components: {
            [formEnumCheckboxGroupName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormEnumCheckboxGroupUtilityClass("root")).toBe(
      formEnumCheckboxGroupClasses.root
    );
  });
});
