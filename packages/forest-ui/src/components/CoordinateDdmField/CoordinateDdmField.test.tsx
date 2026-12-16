import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { Ddm } from "../../utils/coordinates";
import CoordinateDdmField from "./CoordinateDdmField";
import coordinateDdmFieldClasses from "./coordinateDdmFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param direction - The coordinate direction.
 * @param initial - The initial value.
 * @returns The change callback.
 */
function renderControlled(direction: "lat" | "lng", initial: Ddm) {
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
      <CoordinateDdmField
        direction={direction}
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
 * Gets the degrees input.
 *
 * @returns The input.
 */
const degrees = () => screen.getByLabelText<HTMLInputElement>("Degrees");

/**
 * Gets the decimal minutes input.
 *
 * @returns The input.
 */
const minutes = () =>
  screen.getByLabelText<HTMLInputElement>("Decimal Minutes");

describe("CoordinateDdmField", () => {
  it("shows signed whole degrees and minutes truncated to four places", () => {
    renderControlled("lat", { degrees: 12, minutes: 3.123456, cardinal: "S" });

    expect(degrees()).toHaveValue("-12");
    expect(minutes()).toHaveValue("3.1234");
  });

  it.each([
    ["lat", "45", "N"],
    ["lat", "-45", "S"],
    ["lng", "120", "E"],
    ["lng", "-120", "W"],
  ] as const)(
    "%s degrees %s give cardinal %s",
    async (direction, typed, cardinal) => {
      /** The rendered field. */
      const { onChange } = renderControlled(direction, {
        degrees: 0,
        minutes: 15,
        cardinal: direction === "lat" ? "N" : "E",
      });

      await userEvent.clear(degrees());
      await userEvent.type(degrees(), typed);

      expect(onChange).toHaveBeenLastCalledWith({
        degrees: Math.abs(Number(typed)),
        minutes: 15,
        cardinal,
      });
    }
  );

  it("accepts only whole degrees", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", {
      degrees: 1,
      minutes: 0,
      cardinal: "N",
    });

    await userEvent.type(degrees(), ".a");

    expect(degrees()).toHaveValue("1");
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    ["lat", "91"],
    ["lng", "181"],
  ] as const)("does not pass on %s degrees of %s", async (direction, typed) => {
    /** The rendered field. */
    const { onChange } = renderControlled(direction, {
      degrees: 0,
      minutes: 0,
      cardinal: direction === "lat" ? "N" : "E",
    });

    await userEvent.clear(degrees());
    await userEvent.type(degrees(), typed);

    expect(onChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ degrees: Number(typed) })
    );
  });

  it("passes on minutes truncated to four decimal places", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", {
      degrees: 10,
      minutes: 0,
      cardinal: "N",
    });

    await userEvent.clear(minutes());
    await userEvent.type(minutes(), "12.345678");

    expect(onChange).toHaveBeenLastCalledWith({
      degrees: 10,
      minutes: 12.3456,
      cardinal: "N",
    });
  });

  it("keeps incomplete minutes in the field without passing them on", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", {
      degrees: 10,
      minutes: 0,
      cardinal: "N",
    });

    await userEvent.clear(minutes());
    await userEvent.type(minutes(), "5.");

    expect(minutes()).toHaveValue("5.");
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ minutes: 5 })
    );
  });

  it("rejects signed minutes and minutes of 60 or more", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", {
      degrees: 10,
      minutes: 0,
      cardinal: "N",
    });

    await userEvent.clear(minutes());
    await userEvent.type(minutes(), "-60");

    expect(minutes()).toHaveValue("60");
    expect(onChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ minutes: 60 })
    );
  });

  it("does not pass on minutes when degrees are at the maximum", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("lat", {
      degrees: 90,
      minutes: 0,
      cardinal: "N",
    });

    await userEvent.clear(minutes());
    await userEvent.type(minutes(), "1");

    expect(onChange).not.toHaveBeenCalled();
  });

  it("restores the last valid value on blur", async () => {
    renderControlled("lng", { degrees: 7, minutes: 30, cardinal: "W" });

    await userEvent.clear(degrees());
    await userEvent.type(degrees(), "-");
    await userEvent.clear(minutes());
    await userEvent.tab();

    expect(degrees()).toHaveValue("-7");
    expect(minutes()).toHaveValue("30");
  });

  it("follows value changes from outside", () => {
    /** The rendered field. */
    const { rerender } = renderWithProviders(
      <CoordinateDdmField
        direction="lng"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, cardinal: "E" }}
      />
    );

    rerender(
      <CoordinateDdmField
        direction="lng"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "W" }}
      />
    );

    expect(degrees()).toHaveValue("-33");
    expect(minutes()).toHaveValue("15.5");
  });

  it("passes other props to both text fields", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        disabled
        onChange={() => {}}
        value={{ degrees: 0, minutes: 0, cardinal: "N" }}
      />
    );

    expect(degrees()).toBeDisabled();
    expect(minutes()).toBeDisabled();
  });

  it("calls onBlur", async () => {
    /** Blur callback. */
    const onBlur = vi.fn();
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        onBlur={onBlur}
        onChange={() => {}}
        value={{ degrees: 0, minutes: 0, cardinal: "N" }}
      />
    );

    await userEvent.click(degrees());
    await userEvent.tab();

    expect(onBlur).toHaveBeenCalledOnce();
  });

  it("puts inputMode on the inputs and applies the root and input classes", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, cardinal: "N" }}
      />
    );

    for (const [label, mode] of [
      ["Degrees", "numeric"],
      ["Decimal Minutes", "decimal"],
    ]) {
      /** The subfield's input. */
      const input = screen.getByLabelText(label);
      expect(input).toHaveAttribute("inputmode", mode);
      expect(
        input.closest(`.${coordinateDdmFieldClasses.input}`)
      ).not.toBeNull();
      expect(
        input.closest(`.${coordinateDdmFieldClasses.root}`)
      ).not.toBeNull();
    }
  });

  it.each([
    ["lat", "90"],
    ["lng", "180"],
  ] as const)(
    "resets the minutes when %s degrees reach %s",
    async (direction, typed) => {
      /** The rendered field. */
      const { onChange } = renderControlled(direction, {
        degrees: 10,
        minutes: 30,
        cardinal: direction === "lat" ? "N" : "E",
      });

      await userEvent.clear(degrees());
      await userEvent.type(degrees(), typed);

      expect(onChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ degrees: Number(typed), minutes: 0 })
      );
      expect(minutes()).toHaveValue("0");
    }
  );

  it("renders the helper text once", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        helperText="Pick a point"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, cardinal: "N" }}
      />
    );

    expect(screen.getAllByText("Pick a point")).toHaveLength(1);
  });

  it("derives a distinct id for each input from id", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        id="spot"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, cardinal: "N" }}
      />
    );

    expect(degrees()).toHaveAttribute("id", "spot-degrees");
    expect(minutes()).toHaveAttribute("id", "spot-minutes");
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <CoordinateDdmField
        defaultValue={{ degrees: 12, minutes: 3, cardinal: "S" }}
        direction="lat"
        onChange={onChange}
      />
    );
    expect(degrees()).toHaveValue("-12");

    await userEvent.clear(minutes());
    await userEvent.type(minutes(), "7");

    expect(minutes()).toHaveValue("7");
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: expect.any(HTMLInputElement) }),
      {
        degrees: 12,
        minutes: 7,
        cardinal: "S",
      }
    );
  });

  it("stays controlled when value starts undefined, as a form may pass it", () => {
    /** The rendered field. */
    const { rerender } = renderWithProviders(
      <CoordinateDdmField direction="lat" value={undefined} />
    );
    expect(degrees()).toHaveValue("0");

    rerender(
      <CoordinateDdmField
        direction="lat"
        value={{ degrees: 5, minutes: 1, cardinal: "N" }}
      />
    );

    expect(degrees()).toHaveValue("5");
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <CoordinateDdmField
        classes={{ root: "mine", input: "other" }}
        direction="lat"
      />
    );

    expect(
      document.querySelector(`.${coordinateDdmFieldClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${coordinateDdmFieldClasses.input}`)
    ).toHaveClass("other");
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<CoordinateDdmField direction="lat" ref={ref} />);

    expect(ref.current).toHaveClass(coordinateDdmFieldClasses.root);
  });
});

describe("CoordinateDdmField accessibility", () => {
  it("names the subfields as a group by label", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    expect(screen.getByRole("group", { name: "Latitude" })).toBeInTheDocument();
    for (const name of ["Latitude Degrees", "Latitude Decimal Minutes"]) {
      expect(screen.getByRole("textbox", { name })).toBeInTheDocument();
    }
  });

  it("takes the subfields' labels from labels", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        labels={{ degrees: "Grad" }}
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    expect(screen.getByRole("textbox", { name: "Grad" })).toBeInTheDocument();
  });

  it("describes every subfield by the helper text", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        helperText="Out of range"
        onChange={() => {}}
        slotProps={{ htmlInput: { "aria-describedby": "hint" } }}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    for (const input of screen.getAllByRole("textbox")) {
      expect(input).toHaveAccessibleDescription("Out of range");
      expect(input.getAttribute("aria-describedby")).toMatch(/^hint /);
    }
  });

  it("keeps the consumer's input slot props without a label", () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        onChange={() => {}}
        slotProps={{
          /**
           * Names the subfields and the form value.
           *
           * @returns The `<input>` props.
           */
          htmlInput: () => ({ "aria-labelledby": "own-name", name: "lat" }),
          input: { className: "own-input" },
        }}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    /** The subfields. */
    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(2);
    for (const input of inputs) {
      expect(input).toHaveAttribute("aria-labelledby", "own-name");
      expect(input).toHaveAttribute("name", "lat");
      expect(input.parentElement).toHaveClass("own-input");
    }
  });

  it("has no violations with a label", async () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        helperText="Out of range"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });
  it("has no violations", async () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        disabled
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with an error and helper text", async () => {
    renderWithProviders(
      <CoordinateDdmField
        direction="lat"
        error
        helperText="Out of range"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15.5, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });
});
