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
} from "../../../tests/utils/render";
import FormEnumAutocomplete from "./FormEnumAutocomplete";
import formEnumAutocompleteClasses, {
  formEnumAutocompleteName,
  getFormEnumAutocompleteUtilityClass,
} from "./formEnumAutocompleteClasses";

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: Band | null;
  /** The bands scanned. */
  bands: Band[];
}

/** The form's default values. */
const defaultValues: Values = { band: null, bands: [] };

describe("FormEnumAutocomplete", () => {
  it("offers the enum's entries and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumAutocomplete
          control={control}
          helperText="The radio's band"
          info="Auto picks the band itself."
          label="Band"
          labels={bandLabels}
          name="band"
          onChange={onChange}
        />
      ),
      { defaultValues: { band: Band.BAND_LOW, bands: [] } }
    );
    /** The input. */
    const input = screen.getByRole("combobox", { name: "Band" });

    expect(input).toHaveValue("Band Low");
    await userEvent.clear(input);
    await userEvent.type(input, "hi");
    expect(
      screen.getAllByRole("option").map((option) => option.textContent)
    ).toEqual(["Band High"]);
    await userEvent.click(screen.getByRole("option", { name: "Band High" }));

    expect(form().getValues("band")).toBe(Band.BAND_HIGH);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      Band.BAND_HIGH
    );
    expect(input).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formEnumAutocompleteClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("binds a list of values with multiple", async () => {
    /** The form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormEnumAutocomplete
          control={control}
          info={null}
          label="Bands"
          labels={bandLabels}
          multiple
          name="bands"
        />
      ),
      { defaultValues: { band: null, bands: [Band.BAND_AUTO] } }
    );

    expect(
      screen.getByRole("button", { name: "Band Auto" })
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole("combobox", { name: "Bands" }));
    await userEvent.click(screen.getByRole("option", { name: "Band Low" }));

    expect(form().getValues("bands")).toEqual([Band.BAND_AUTO, Band.BAND_LOW]);
  });

  it("shows a validation error and focuses the input", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumAutocomplete
          control={control}
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
          rules={{ required: "Pick a band" }}
        />
      ),
      { defaultValues }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("band"));

    /** The input. */
    const input = screen.getByRole("combobox", { name: "Band" });
    expect(input).toHaveAccessibleDescription("Error Pick a band");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormEnumAutocomplete
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
        onChange={onChange}
        value={Band.BAND_HIGH}
      />
    );

    expect(screen.getByRole("combobox", { name: "Band" })).toHaveValue(
      "Band High"
    );
    await userEvent.click(screen.getByRole("combobox", { name: "Band" }));
    await userEvent.click(screen.getByRole("option", { name: "Band Low" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), Band.BAND_LOW);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormEnumAutocomplete
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
      />,
      {
        theme: createTheme({
          components: {
            [formEnumAutocompleteName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormEnumAutocompleteUtilityClass("root")).toBe(
      formEnumAutocompleteClasses.root
    );
  });
});
