import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { Dms } from "../../utils/coordinates";
import CoordinateDmsField from "./CoordinateDmsField";
import coordinateDmsFieldClasses from "./coordinateDmsFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param direction - The coordinate direction.
 * @param initial - The initial value.
 * @returns The change callback.
 */
function renderControlled(direction: "lat" | "lng", initial: Dms) {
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
      <CoordinateDmsField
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
 * Gets one of the subfield inputs by its label.
 *
 * @param label - The subfield's label.
 * @returns The input.
 */
const field = (label: "Degrees" | "Minutes" | "Seconds") =>
  screen.getByLabelText<HTMLInputElement>(label);

/** A northern latitude away from the limits. */
const north: Dms = { degrees: 10, minutes: 0, seconds: 0, cardinal: "N" };

describe("CoordinateDmsField", () => {
  it("shows signed whole degrees, minutes and seconds", () => {
    renderControlled("lat", {
      degrees: 12,
      minutes: 3,
      seconds: 4.9,
      cardinal: "S",
    });

    expect(field("Degrees")).toHaveValue("-12");
    expect(field("Minutes")).toHaveValue("3");
    expect(field("Seconds")).toHaveValue("4");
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
        seconds: 30,
        cardinal: direction === "lat" ? "N" : "E",
      });

      await userEvent.clear(field("Degrees"));
      await userEvent.type(field("Degrees"), typed);

      expect(onChange).toHaveBeenLastCalledWith({
        degrees: Math.abs(Number(typed)),
        minutes: 15,
        seconds: 30,
        cardinal,
      });
    }
  );

  it.each([
    ["lat", "91"],
    ["lng", "181"],
  ] as const)("does not pass on %s degrees of %s", async (direction, typed) => {
    /** The rendered field. */
    const { onChange } = renderControlled(direction, {
      ...north,
      degrees: 0,
      cardinal: direction === "lat" ? "N" : "E",
    });

    await userEvent.clear(field("Degrees"));
    await userEvent.type(field("Degrees"), typed);

    expect(onChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ degrees: Number(typed) })
    );
  });

  it.each(["Minutes", "Seconds"] as const)(
    "passes on whole %s below 60",
    async (label) => {
      /** The rendered field. */
      const { onChange } = renderControlled("lat", north);

      await userEvent.clear(field(label));
      await userEvent.type(field(label), "59");

      expect(onChange).toHaveBeenLastCalledWith({
        ...north,
        [label.toLowerCase()]: 59,
      });
    }
  );

  it.each(["Degrees", "Minutes", "Seconds"] as const)(
    "accepts only whole numbers in %s",
    async (label) => {
      /** The rendered field. */
      const { onChange } = renderControlled("lat", {
        degrees: 1,
        minutes: 1,
        seconds: 1,
        cardinal: "N",
      });

      await userEvent.type(field(label), ".a");

      expect(field(label)).toHaveValue("1");
      expect(onChange).not.toHaveBeenCalled();
    }
  );

  it.each(["Minutes", "Seconds"] as const)(
    "rejects signed %s and values of 60 or more",
    async (label) => {
      /** The rendered field. */
      const { onChange } = renderControlled("lat", north);

      await userEvent.clear(field(label));
      await userEvent.type(field(label), "-60");

      expect(field(label)).toHaveValue("60");
      expect(onChange).not.toHaveBeenCalledWith(
        expect.objectContaining({ [label.toLowerCase()]: 60 })
      );
    }
  );

  it.each(["Minutes", "Seconds"] as const)(
    "does not pass on %s when degrees are at the maximum",
    async (label) => {
      /** The rendered field. */
      const { onChange } = renderControlled("lng", {
        degrees: 180,
        minutes: 0,
        seconds: 0,
        cardinal: "E",
      });

      await userEvent.clear(field(label));
      await userEvent.type(field(label), "1");

      expect(onChange).not.toHaveBeenCalled();
    }
  );

  it("restores the last valid value on blur", async () => {
    renderControlled("lng", {
      degrees: 7,
      minutes: 30,
      seconds: 15,
      cardinal: "W",
    });

    await userEvent.clear(field("Degrees"));
    await userEvent.type(field("Degrees"), "-");
    await userEvent.clear(field("Seconds"));
    await userEvent.tab();

    expect(field("Degrees")).toHaveValue("-7");
    expect(field("Seconds")).toHaveValue("15");
  });

  it("follows value changes from outside", () => {
    /** The rendered field. */
    const { rerender } = renderWithProviders(
      <CoordinateDmsField direction="lng" onChange={() => {}} value={north} />
    );

    rerender(
      <CoordinateDmsField
        direction="lng"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 45, cardinal: "W" }}
      />
    );

    expect(field("Degrees")).toHaveValue("-33");
    expect(field("Minutes")).toHaveValue("15");
    expect(field("Seconds")).toHaveValue("45");
  });

  it("passes other props to every text field", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        disabled
        onChange={() => {}}
        value={north}
      />
    );

    expect(field("Degrees")).toBeDisabled();
    expect(field("Minutes")).toBeDisabled();
    expect(field("Seconds")).toBeDisabled();
  });

  it("calls onBlur", async () => {
    /** Blur callback. */
    const onBlur = vi.fn();
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        onBlur={onBlur}
        onChange={() => {}}
        value={north}
      />
    );

    await userEvent.click(field("Seconds"));
    await userEvent.tab();

    expect(onBlur).toHaveBeenCalledOnce();
  });

  it("puts inputMode on the inputs and applies the root and input classes", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        onChange={() => {}}
        value={{ degrees: 1, minutes: 2, seconds: 3, cardinal: "N" }}
      />
    );

    for (const [label, mode] of [
      ["Degrees", "numeric"],
      ["Minutes", "numeric"],
      ["Seconds", "numeric"],
    ]) {
      /** The subfield's input. */
      const input = screen.getByLabelText(label);
      expect(input).toHaveAttribute("inputmode", mode);
      expect(
        input.closest(`.${coordinateDmsFieldClasses.input}`)
      ).not.toBeNull();
      expect(
        input.closest(`.${coordinateDmsFieldClasses.root}`)
      ).not.toBeNull();
    }
  });

  it.each([
    ["lat", "90"],
    ["lng", "180"],
  ] as const)(
    "resets the minutes and seconds when %s degrees reach %s",
    async (direction, typed) => {
      /** The rendered field. */
      const { onChange } = renderControlled(direction, {
        degrees: 10,
        minutes: 30,
        seconds: 15,
        cardinal: direction === "lat" ? "N" : "E",
      });

      await userEvent.clear(field("Degrees"));
      await userEvent.type(field("Degrees"), typed);

      expect(onChange).toHaveBeenLastCalledWith(
        expect.objectContaining({
          degrees: Number(typed),
          minutes: 0,
          seconds: 0,
        })
      );
      expect(field("Minutes")).toHaveValue("0");
      expect(field("Seconds")).toHaveValue("0");
    }
  );

  it("renders the helper text once", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        helperText="Pick a point"
        onChange={() => {}}
        value={north}
      />
    );

    expect(screen.getAllByText("Pick a point")).toHaveLength(1);
  });

  it("derives a distinct id for each input from id", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        id="spot"
        onChange={() => {}}
        value={north}
      />
    );

    expect(field("Degrees")).toHaveAttribute("id", "spot-degrees");
    expect(field("Minutes")).toHaveAttribute("id", "spot-minutes");
    expect(field("Seconds")).toHaveAttribute("id", "spot-seconds");
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <CoordinateDmsField
        defaultValue={north}
        direction="lat"
        onChange={onChange}
      />
    );
    expect(field("Degrees")).toHaveValue("10");

    await userEvent.clear(field("Seconds"));
    await userEvent.type(field("Seconds"), "30");

    expect(field("Seconds")).toHaveValue("30");
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: expect.any(HTMLInputElement) }),
      { ...north, seconds: 30 }
    );
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <CoordinateDmsField
        classes={{ root: "mine", input: "other" }}
        direction="lat"
      />
    );

    expect(
      document.querySelector(`.${coordinateDmsFieldClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${coordinateDmsFieldClasses.input}`)
    ).toHaveClass("other");
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<CoordinateDmsField direction="lat" ref={ref} />);

    expect(ref.current).toHaveClass(coordinateDmsFieldClasses.root);
  });
});

describe("CoordinateDmsField accessibility", () => {
  it("names the subfields as a group by label", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    expect(screen.getByRole("group", { name: "Latitude" })).toBeInTheDocument();
    for (const name of [
      "Latitude Degrees",
      "Latitude Minutes",
      "Latitude Seconds",
    ]) {
      expect(screen.getByRole("textbox", { name })).toBeInTheDocument();
    }
  });

  it("takes the subfields' labels from labels", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        labels={{ degrees: "Grad" }}
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    expect(screen.getByRole("textbox", { name: "Grad" })).toBeInTheDocument();
  });

  it("describes every subfield by the helper text", () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        helperText="Out of range"
        onChange={() => {}}
        slotProps={{ htmlInput: { "aria-describedby": "hint" } }}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    for (const input of screen.getAllByRole("textbox")) {
      expect(input).toHaveAccessibleDescription("Out of range");
      expect(input.getAttribute("aria-describedby")).toMatch(/^hint /);
    }
  });

  it("keeps the consumer's input slot props without a label", () => {
    renderWithProviders(
      <CoordinateDmsField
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
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    /** The subfields. */
    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(3);
    for (const input of inputs) {
      expect(input).toHaveAttribute("aria-labelledby", "own-name");
      expect(input).toHaveAttribute("name", "lat");
      expect(input.parentElement).toHaveClass("own-input");
    }
  });

  it("has no violations with a label", async () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        helperText="Out of range"
        label="Latitude"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });
  it("has no violations", async () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        disabled
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with an error and helper text", async () => {
    renderWithProviders(
      <CoordinateDmsField
        direction="lat"
        error
        helperText="Out of range"
        onChange={() => {}}
        value={{ degrees: 33, minutes: 15, seconds: 30, cardinal: "S" }}
      />
    );

    await expectNoA11yViolations();
  });
});
