import type { Decimal, Dms } from "@forest/ui/utils/coordinates";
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
import FormCoordinateField from "./FormCoordinateField";
import formCoordinateFieldClasses, {
  formCoordinateFieldName,
  getFormCoordinateFieldUtilityClass,
} from "./formCoordinateFieldClasses";

/** The form's values. */
interface Values {
  /** The site's latitude. */
  lat: Decimal;
  /** The site's longitude, in degrees, minutes and seconds. */
  lng: Dms;
}

/** The form's starting values. */
const defaultValues: Values = {
  lat: { degrees: 12.5, cardinal: "S" },
  lng: { degrees: 3, minutes: 0, seconds: 0, cardinal: "E" },
};

describe("FormCoordinateField", () => {
  it("binds a decimal coordinate with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCoordinateField
          control={control}
          direction="lat"
          helperText="North is positive"
          info="The site's latitude."
          label="Latitude"
          name="lat"
          onChange={onChange}
        />
      ),
      { defaultValues }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Latitude" });

    expect(input).toHaveValue("-12.5");
    await userEvent.clear(input);
    await userEvent.type(input, "4");

    expect(form().getValues("lat")).toEqual({ degrees: 4, cardinal: "N" });
    await userEvent.tab();
    expect(form().getFieldState("lat").isTouched).toBe(true);
    expect(onChange).toHaveBeenCalled();
    expect(input).toHaveAccessibleDescription("North is positive");
    expect(container.querySelector("#lat")).toHaveClass(
      formCoordinateFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("names the group of inputs in the DMS format", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormCoordinateField
          control={control}
          direction="lng"
          format="DMS"
          helperText="East is positive"
          info={null}
          label="Longitude"
          name="lng"
          rules={{
            /** Fails with "Not on the meridian" for the value it rejects. */
            validate: (value) => value.degrees !== 3 || "Not on the meridian",
          }}
        />
      ),
      { defaultValues }
    );
    /** The group of inputs. */
    const group = screen.getByRole("group", { name: "Longitude" });

    expect(group).toHaveClass(formCoordinateFieldClasses.group);
    expect(group).toHaveAccessibleDescription("East is positive");

    await act(() => form().trigger());
    act(() => form().setFocus("lng"));

    expect(group).toHaveAccessibleDescription("Error Not on the meridian");
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "Degrees" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormCoordinateField
        direction="lat"
        disableController
        info={null}
        label="Latitude"
        name="lat"
        onChange={onChange}
        value={{ degrees: 1, cardinal: "N" }}
      />
    );

    await userEvent.type(
      screen.getByRole("textbox", { name: "Latitude" }),
      "2"
    );

    expect(onChange).toHaveBeenCalledWith(expect.anything(), {
      degrees: 12,
      cardinal: "N",
    });
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormCoordinateField
        direction="lat"
        disableController
        info={null}
        label="Latitude"
        name="lat"
      />,
      {
        theme: createTheme({
          components: {
            [formCoordinateFieldName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormCoordinateFieldUtilityClass("root")).toBe(
      formCoordinateFieldClasses.root
    );
  });
});
