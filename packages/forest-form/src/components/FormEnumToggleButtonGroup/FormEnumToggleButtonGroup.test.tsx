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
import FormEnumToggleButtonGroup from "./FormEnumToggleButtonGroup";
import formEnumToggleButtonGroupClasses, {
  formEnumToggleButtonGroupName,
  getFormEnumToggleButtonGroupUtilityClass,
} from "./formEnumToggleButtonGroupClasses";

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: Band;
  /** The bands scanned. */
  bands: Band[];
}

/** The form's default values. */
const defaultValues: Values = { band: Band.BAND_LOW, bands: [] };

describe("FormEnumToggleButtonGroup", () => {
  it("offers the enum's entries and binds the chosen value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumToggleButtonGroup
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
    /** The group. */
    const group = screen.getByRole("group", { name: "Band" });

    await userEvent.click(screen.getByRole("button", { name: "Band High" }));

    expect(form().getValues("band")).toEqual(Band.BAND_HIGH);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      Band.BAND_HIGH
    );
    expect(within(group).queryByText("Band Unspecified")).toBeInTheDocument();
    expect(group).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formEnumToggleButtonGroupClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("keeps only the entries filter returns true for", () => {
    renderForm<Values>(
      (control) => (
        <FormEnumToggleButtonGroup
          control={control}
          filter={(detail) =>
            !isUnspecified(detail) && detail.value !== Band.BAND_AUTO
          }
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
        />
      ),
      { defaultValues }
    );

    expect(
      screen
        .getAllByRole("button")
        .map((item) => item.closest("label, button")?.textContent)
    ).toEqual(["Band Low", "Band High"]);
  });

  it("shows a validation error and focuses the pressed entry", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumToggleButtonGroup
          control={control}
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
          rules={{
            /** Fails with "Pick a faster band" for the low band. */
            validate: (band) => band !== Band.BAND_LOW || "Pick a faster band",
          }}
        />
      ),
      { defaultValues }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("band"));

    expect(
      screen.getByRole("group", { name: "Band" })
    ).toHaveAccessibleDescription("Error Pick a faster band");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Band Low" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormEnumToggleButtonGroup
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
        onChange={onChange}
        value={Band.BAND_LOW}
      />
    );

    expect(screen.getByRole("button", { name: "Band Low" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await userEvent.click(screen.getByRole("button", { name: "Band High" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), Band.BAND_HIGH);
  });

  it("keeps the value when its button is pressed again", async () => {
    /** The form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormEnumToggleButtonGroup
          control={control}
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
        />
      ),
      { defaultValues: { band: Band.BAND_LOW, bands: [] } }
    );

    await userEvent.click(screen.getByRole("button", { name: "Band Low" }));

    expect(form().getValues("band")).toBe(Band.BAND_LOW);
  });

  it("binds a list of values with exclusive={false}", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormEnumToggleButtonGroup
          control={control}
          exclusive={false}
          info={null}
          label="Bands"
          labels={bandLabels}
          name="bands"
          onChange={onChange}
        />
      ),
      { defaultValues }
    );

    await userEvent.click(screen.getByRole("button", { name: "Band High" }));
    await userEvent.click(screen.getByRole("button", { name: "Band Low" }));

    expect(form().getValues("bands")).toEqual([Band.BAND_HIGH, Band.BAND_LOW]);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      Band.BAND_HIGH,
      Band.BAND_LOW,
    ]);
  });

  it("only binds a field typed as the enum's value", () => {
    renderForm<{
      /** A band that may be unset. */
      band: Band | null;
    }>(
      (control) => (
        <FormEnumToggleButtonGroup
          control={control}
          info={null}
          label="Band"
          labels={bandLabels}
          // @ts-expect-error The field may be null.
          name="band"
        />
      ),
      { defaultValues: { band: null } }
    );

    expect(screen.getByRole("group", { name: "Band" })).toBeInTheDocument();
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormEnumToggleButtonGroup
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
      />,
      {
        theme: createTheme({
          components: {
            [formEnumToggleButtonGroupName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormEnumToggleButtonGroupUtilityClass("root")).toBe(
      formEnumToggleButtonGroupClasses.root
    );
  });
});
