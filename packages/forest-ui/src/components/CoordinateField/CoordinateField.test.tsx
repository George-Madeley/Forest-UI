import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import CoordinateField from "./CoordinateField";
import coordinateFieldClasses from "./coordinateFieldClasses";

describe("CoordinateField", () => {
  it("renders the decimal field by default", () => {
    renderWithProviders(
      <CoordinateField
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 12.5, cardinal: "S" }}
      />
    );

    expect(screen.getByLabelText("Latitude")).toHaveValue("-12.5");
    expect(screen.getByLabelText("Latitude")).toHaveAttribute(
      "autocomplete",
      "off"
    );
  });

  it("renders the DDM field for the DDM format", () => {
    renderWithProviders(
      <CoordinateField
        direction="lng"
        format="DDM"
        onChange={() => {}}
        value={{ degrees: 3, minutes: 4.5, cardinal: "W" }}
      />
    );

    expect(screen.getByLabelText("Degrees")).toHaveValue("-3");
    expect(screen.getByLabelText("Decimal Minutes")).toHaveValue("4.5");
  });

  it("renders the DMS field for the DMS format", () => {
    renderWithProviders(
      <CoordinateField
        direction="lat"
        format="DMS"
        onChange={() => {}}
        value={{ degrees: 3, minutes: 4, seconds: 5, cardinal: "N" }}
      />
    );

    expect(screen.getByLabelText("Degrees")).toHaveValue("3");
    expect(screen.getByLabelText("Minutes")).toHaveValue("4");
    expect(screen.getByLabelText("Seconds")).toHaveValue("5");
  });

  it("throws when the value doesn't match the format", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      renderWithProviders(
        <CoordinateField
          direction="lat"
          format="DMS"
          onChange={() => {}}
          // @ts-expect-error The value lacks the DMS seconds.
          value={{ degrees: 3, minutes: 4, cardinal: "N" }}
        />
      )
    ).toThrow("Coordinate format does not match value type");
  });

  it("passes the direction and changes through to the field", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <CoordinateField
        direction="lng"
        format="DDM"
        onChange={onChange}
        value={{ degrees: 0, minutes: 0, cardinal: "E" }}
      />
    );

    await userEvent.clear(screen.getByLabelText("Degrees"));
    await userEvent.type(screen.getByLabelText("Degrees"), "-5");

    expect(onChange).toHaveBeenLastCalledWith({
      degrees: 5,
      minutes: 0,
      cardinal: "W",
    });
  });

  it("passes other props to the field", () => {
    renderWithProviders(
      <CoordinateField
        direction="lat"
        disabled
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 0, cardinal: "N" }}
      />
    );

    expect(screen.getByLabelText("Latitude")).toBeDisabled();
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <CoordinateField
        direction="lat"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, cardinal: "N" }}
      />,
      {
        theme: createTheme({
          components: {
            ForestCoordinateField: { defaultProps: { format: "DDM" } },
          },
        }),
      }
    );

    expect(screen.getByLabelText("Decimal Minutes")).toHaveValue("2");
  });

  it("applies the root class", () => {
    renderWithProviders(
      <CoordinateField
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 1, cardinal: "N" }}
      />
    );

    expect(
      screen
        .getByLabelText("Latitude")
        .closest(`.${coordinateFieldClasses.root}`)
    ).not.toBeNull();
  });
});
