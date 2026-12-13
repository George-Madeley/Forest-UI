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
  within,
} from "../../../tests/utils/render";
import FormEnumSelect from "./FormEnumSelect";
import formEnumSelectClasses, {
  formEnumSelectName,
  getFormEnumSelectUtilityClass,
} from "./formEnumSelectClasses";

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: Band | null;
  /** The bands scanned. */
  bands: Band[];
}

/** The form's default values. */
const defaultValues: Values = { band: null, bands: [] };

describe("FormEnumSelect", () => {
  it("offers the enum's entries and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumSelect
          control={control}
          helperText="The radio's band"
          info="Auto picks the band itself."
          label="Band"
          labels={bandLabels}
          name="band"
          onChange={onChange}
        />
      ),
      { defaultValues }
    );
    /** The select. */
    const select = screen.getByRole("combobox", { name: "Band" });

    await userEvent.click(select);
    /** The list of options. */
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).queryByText("Band Unspecified")).toBeInTheDocument();
    await userEvent.click(
      within(listbox).getByRole("option", { name: "Band High" })
    );

    expect(form().getValues("band")).toBe(Band.BAND_HIGH);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      Band.BAND_HIGH
    );
    expect(select).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formEnumSelectClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumSelect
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

    expect(
      screen.getByRole("combobox", { name: "Band" })
    ).toHaveAccessibleDescription("Error Pick a band");
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormEnumSelect
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
        onChange={onChange}
        value={Band.BAND_LOW}
      />
    );

    await userEvent.click(screen.getByRole("combobox", { name: "Band" }));
    await userEvent.click(
      screen.getByRole("option", { name: "Band Unspecified" })
    );

    expect(onChange).toHaveBeenCalledWith(
      expect.anything(),
      Band.BAND_UNSPECIFIED
    );
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormEnumSelect
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
      />,
      {
        theme: createTheme({
          components: {
            [formEnumSelectName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormEnumSelectUtilityClass("root")).toBe(
      formEnumSelectClasses.root
    );
  });
});
