import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import { Band, bandLabels } from "../../../tests/utils/labels";
import {
  act,
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormEnumSlider from "./FormEnumSlider";
import formEnumSliderClasses, {
  formEnumSliderName,
  getFormEnumSliderUtilityClass,
} from "./formEnumSliderClasses";

/** The form's values. */
interface Values {
  /** The radio's band. */
  band: Band;
  /** The bands scanned. */
  bands: Band[];
}

/** The form's default values. */
const defaultValues: Values = { band: Band.BAND_HIGH, bands: [] };

describe("FormEnumSlider", () => {
  it("steps through the enum's entries and binds the value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumSlider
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
    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Band" });

    expect(slider).toHaveAttribute("aria-valuetext", "Band Low");
    expect(screen.getByText("Band Unspecified")).toBeInTheDocument();
    expect(screen.getByText("Band Auto")).toBeInTheDocument();
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(form().getValues("band")).toBe(Band.BAND_HIGH);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      Band.BAND_HIGH
    );
    expect(slider).toHaveAttribute("aria-valuetext", "Band High");
    expect(slider).toHaveAccessibleDescription("The radio's band");
    expect(container.querySelector("#band")).toHaveClass(
      formEnumSliderClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("hides the mark labels with hideMarkLabels", () => {
    renderForm<Values>(
      (control) => (
        <FormEnumSlider
          control={control}
          hideMarkLabels
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
        />
      ),
      { defaultValues }
    );

    expect(screen.queryByText("Band Auto")).not.toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Band" })).toHaveAttribute(
      "aria-valuetext",
      "Band High"
    );
  });

  it("shows a validation error and focuses the thumb", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormEnumSlider
          control={control}
          info={null}
          label="Band"
          labels={bandLabels}
          name="band"
          rules={{
            /** Fails with "Not auto" for the auto band. */
            validate: (band) => band !== Band.BAND_AUTO || "Not auto",
          }}
        />
      ),
      { defaultValues: { band: Band.BAND_AUTO, bands: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("band"));

    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Band" });
    expect(slider).toHaveAccessibleDescription("Error Not auto");
    await waitFor(() => expect(slider).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormEnumSlider
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
        onChange={onChange}
        value={Band.BAND_HIGH}
      />
    );
    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Band" });

    expect(slider).toHaveValue("2");
    fireEvent.change(slider, { target: { value: 3 } });

    expect(onChange).toHaveBeenCalledWith(expect.anything(), Band.BAND_AUTO);
  });

  it("only binds a field typed as the enum's value", () => {
    renderForm<{
      /** A band that may be unset. */
      band: Band | null;
    }>(
      (control) => (
        <FormEnumSlider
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

    expect(screen.getByRole("slider", { name: "Band" })).toBeInTheDocument();
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormEnumSlider
        disableController
        info={null}
        label="Band"
        labels={bandLabels}
        name="band"
      />,
      {
        theme: createTheme({
          components: {
            [formEnumSliderName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormEnumSliderUtilityClass("root")).toBe(
      formEnumSliderClasses.root
    );
  });
});
