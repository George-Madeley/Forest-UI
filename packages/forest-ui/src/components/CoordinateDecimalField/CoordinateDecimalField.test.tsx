import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { Decimal } from "../../utils/coordinates";
import CoordinateDecimalField from "./CoordinateDecimalField";
import coordinateDecimalFieldClasses from "./coordinateDecimalFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param direction - The coordinate direction.
 * @param initial - The initial value.
 * @returns The change callback.
 */
function renderControlled(direction: "lat" | "lng", initial: Decimal) {
  /** Records every value passed upstream. */
  const onChange = vi.fn();

  /**
   * Holds the value in state.
   *
   * @returns The field.
   */
  function Controlled() {
    /** The current value. */
    const [value, setValue] = useState(initial);
    return (
      <CoordinateDecimalField
        direction={direction}
        label="Coordinate"
        onChange={(_event, next) => {
          onChange(next);
          setValue(next);
        }}
        value={value}
      />
    );
  }

  renderWithProviders(<Controlled />);
  return { onChange };
}

/**
 * Gets the input by its label.
 *
 * @returns The input.
 */
const input = () => screen.getByLabelText<HTMLInputElement>("Coordinate");

describe("CoordinateDecimalField", () => {
  it("shows the value as a signed number", () => {
    renderControlled("lat", { degrees: 12.5, cardinal: "S" });

    expect(input()).toHaveValue("-12.5");
  });

  it.each([
    ["lat", "45.5", { degrees: 45.5, cardinal: "N" }],
    ["lat", "-45.5", { degrees: 45.5, cardinal: "S" }],
    ["lng", "120", { degrees: 120, cardinal: "E" }],
    ["lng", "-120", { degrees: 120, cardinal: "W" }],
  ] as const)("%s %s becomes %o", async (direction, typed, expected) => {
    /** The rendered field. */
    const { onChange } = renderControlled(direction, {
      degrees: 0,
      cardinal: direction === "lat" ? "N" : "E",
    });

    await userEvent.clear(input());
    await userEvent.type(input(), typed);

    expect(onChange).toHaveBeenLastCalledWith(expected);
  });

  it("ignores characters that can't form a number", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", { degrees: 1, cardinal: "N" });

    await userEvent.type(input(), "a-");

    expect(input()).toHaveValue("1");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("keeps incomplete numbers in the field without passing them on", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", { degrees: 1, cardinal: "N" });

    await userEvent.clear(input());
    await userEvent.type(input(), "-");
    expect(input()).toHaveValue("-");

    await userEvent.type(input(), "2.");
    expect(input()).toHaveValue("-2.");
    expect(onChange).toHaveBeenLastCalledWith({ degrees: 2, cardinal: "S" });
  });

  it.each([
    ["lat", "91"],
    ["lng", "181"],
  ] as const)(
    "does not pass on %s values beyond %s",
    async (direction, typed) => {
      /** The rendered field. */
      const { onChange } = renderControlled(direction, {
        degrees: 0,
        cardinal: direction === "lat" ? "N" : "E",
      });

      await userEvent.clear(input());
      await userEvent.type(input(), typed);

      expect(onChange).not.toHaveBeenCalledWith(
        expect.objectContaining({ degrees: Number(typed) })
      );
    }
  );

  it("restores the last valid value on blur", async () => {
    renderControlled("lat", { degrees: 7, cardinal: "N" });

    await userEvent.clear(input());
    await userEvent.type(input(), "-");
    await userEvent.tab();

    expect(input()).toHaveValue("7");
  });

  it("follows value changes from outside", () => {
    /** The rendered field. */
    const { rerender } = renderWithProviders(
      <CoordinateDecimalField
        direction="lng"
        label="Coordinate"
        onChange={() => {}}
        value={{ degrees: 1, cardinal: "E" }}
      />
    );

    rerender(
      <CoordinateDecimalField
        direction="lng"
        label="Coordinate"
        onChange={() => {}}
        value={{ degrees: 33.3, cardinal: "W" }}
      />
    );

    expect(input()).toHaveValue("-33.3");
  });

  it("passes other props to the text field", () => {
    renderWithProviders(
      <CoordinateDecimalField
        direction="lat"
        disabled
        helperText="Latitude"
        label="Coordinate"
        onChange={() => {}}
        value={{ degrees: 0, cardinal: "N" }}
      />
    );

    expect(input()).toBeDisabled();
    expect(screen.getByText("Latitude")).toBeInTheDocument();
  });

  it("puts inputMode and the input class on the input, and the root class on the root", () => {
    renderWithProviders(
      <CoordinateDecimalField
        className="mine"
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 1, cardinal: "N" }}
      />
    );
    /** The text input. */
    const input = screen.getByLabelText("Latitude");

    expect(input).toHaveAttribute("inputmode", "decimal");
    expect(input).toHaveClass(coordinateDecimalFieldClasses.input);
    expect(input.closest(`.${coordinateDecimalFieldClasses.root}`)).toHaveClass(
      "mine"
    );
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <CoordinateDecimalField
        defaultValue={{ degrees: 12.5, cardinal: "S" }}
        direction="lat"
        label="Coordinate"
        onChange={onChange}
      />
    );
    expect(input()).toHaveValue("-12.5");

    await userEvent.clear(input());
    await userEvent.type(input(), "4");

    expect(input()).toHaveValue("4");
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: expect.any(HTMLInputElement) }),
      { degrees: 4, cardinal: "N" }
    );
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <CoordinateDecimalField
        classes={{ root: "mine", input: "other" }}
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 1, cardinal: "N" }}
      />
    );

    expect(
      document.querySelector(`.${coordinateDecimalFieldClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${coordinateDecimalFieldClasses.input}`)
    ).toHaveClass("other");
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<CoordinateDecimalField direction="lat" ref={ref} />);

    expect(ref.current).toHaveClass(coordinateDecimalFieldClasses.root);
  });
});

describe("CoordinateDecimalField accessibility", () => {
  it("has no violations", async () => {
    renderWithProviders(
      <CoordinateDecimalField
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 12.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(
      <CoordinateDecimalField
        direction="lat"
        disabled
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 12.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with an error and helper text", async () => {
    renderWithProviders(
      <CoordinateDecimalField
        direction="lat"
        error
        helperText="Out of range"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 12.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });
});
