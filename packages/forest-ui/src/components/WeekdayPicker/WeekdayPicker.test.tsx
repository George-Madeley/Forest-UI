import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import WeekdayPicker from "./WeekdayPicker";
import weekdayPickerClasses, {
  weekdayPickerName,
} from "./weekdayPickerClasses";
import { Weekday } from "./weekdays";

/** The variants drawn with checkboxes. */
const checkboxVariants = ["circles", "checkboxes"] as const;

/** English names of the days, in order from Monday. */
const englishDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/**
 * Lists the accessible names of the day buttons, in the order shown.
 *
 * @returns The names of the buttons.
 */
const buttonNames = () =>
  screen
    .getAllByRole("button")
    .map((button) => button.getAttribute("aria-label"));

describe("WeekdayPicker", () => {
  it("renders a named group of a button per day, from Monday", () => {
    renderWithProviders(<WeekdayPicker locale="en-GB" />);

    expect(
      screen.getByRole("group", { name: "Days of the week" })
    ).toBeInTheDocument();
    expect(buttonNames()).toEqual(englishDays);
    expect(screen.getByRole("button", { name: "Monday" })).toHaveTextContent(
      /^M$/
    );
  });

  it("starts the week on Sunday with firstDay", () => {
    renderWithProviders(<WeekdayPicker firstDay="sunday" locale="en-GB" />);

    expect(buttonNames()).toEqual(["Sunday", ...englishDays.slice(0, -1)]);
  });

  it("names the days in the locale", () => {
    renderWithProviders(<WeekdayPicker locale="fr-FR" />);

    /** The first button. */
    const monday = screen.getByRole("button", { name: "lundi" });
    expect(monday).toHaveTextContent(/^L$/);
  });

  it("shows the full name in a tooltip", async () => {
    renderWithProviders(<WeekdayPicker locale="en-GB" />);

    await userEvent.hover(screen.getByRole("button", { name: "Friday" }));

    expect(await screen.findByRole("tooltip")).toHaveTextContent("Friday");
  });

  it("toggles days when uncontrolled, reporting them in week order", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    renderWithProviders(
      <WeekdayPicker
        defaultValue={["friday"]}
        firstDay="sunday"
        locale="en-GB"
        onChange={onChange}
      />
    );
    expect(screen.getByRole("button", { name: "Friday" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await userEvent.click(screen.getByRole("button", { name: "Sunday" }));
    await userEvent.click(screen.getByRole("button", { name: "Monday" }));

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      "monday",
      "friday",
      "sunday",
    ]);
    expect(screen.getByRole("button", { name: "Sunday" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await userEvent.click(screen.getByRole("button", { name: "Friday" }));

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      "monday",
      "sunday",
    ]);
    expect(screen.getByRole("button", { name: "Friday" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("follows value when controlled", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    /** The controlled value. */
    const value: Weekday[] = ["tuesday"];
    /** Re-renders the picker with new props. */
    const { rerender } = renderWithProviders(
      <WeekdayPicker locale="en-GB" onChange={onChange} value={value} />
    );

    await userEvent.click(screen.getByRole("button", { name: "Monday" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), [
      "monday",
      "tuesday",
    ]);
    expect(screen.getByRole("button", { name: "Monday" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    rerender(<WeekdayPicker locale="en-GB" value={["monday"]} />);

    expect(screen.getByRole("button", { name: "Monday" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Tuesday" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("stays controlled when value is undefined", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(
      <WeekdayPicker locale="en-GB" onChange={onChange} value={undefined} />
    );

    await userEvent.click(screen.getByRole("button", { name: "Monday" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), ["monday"]);
    expect(screen.getByRole("button", { name: "Monday" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    rerender(<WeekdayPicker locale="en-GB" value={["monday"]} />);

    expect(screen.getByRole("button", { name: "Monday" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("toggles days with the keyboard", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    renderWithProviders(<WeekdayPicker locale="en-GB" onChange={onChange} />);

    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Monday" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Tuesday" })).toHaveFocus();
    await userEvent.keyboard(" ");

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["tuesday"]);
  });

  it("disables every day", () => {
    renderWithProviders(<WeekdayPicker disabled locale="en-GB" />);

    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled();
    }
  });

  it("replaces the group's label", () => {
    renderWithProviders(<WeekdayPicker labels={{ group: "Run on" }} />);

    expect(screen.getByRole("group", { name: "Run on" })).toBeInTheDocument();
  });

  it("applies the utility classes, classes and className", () => {
    renderWithProviders(
      <WeekdayPicker
        className="custom"
        classes={{ root: "my-root", day: "my-day" }}
        locale="en-GB"
      />
    );

    expect(screen.getByRole("group")).toHaveClass(
      weekdayPickerClasses.root,
      "my-root",
      "custom"
    );
    for (const button of screen.getAllByRole("button")) {
      expect(button).toHaveClass(weekdayPickerClasses.day, "my-day");
    }
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root element. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <WeekdayPicker data-testid="picker" id="days" ref={ref} />
    );

    /** The root element. */
    const root = screen.getByTestId("picker");
    expect(root).toHaveAttribute("id", "days");
    expect(ref.current).toBe(root);
  });

  it("reads default props from the theme", () => {
    /** Theme that gives the component a default first day and labels. */
    const theme = createTheme({
      components: {
        [weekdayPickerName]: {
          defaultProps: {
            firstDay: "sunday",
            locale: "en-GB",
            labels: { group: "Days" },
          },
        },
      },
    });

    renderWithProviders(<WeekdayPicker />, { theme });

    expect(screen.getByRole("group", { name: "Days" })).toBeInTheDocument();
    expect(buttonNames()[0]).toBe("Sunday");
  });
});

describe.each(checkboxVariants)("WeekdayPicker variant %s", (variant) => {
  /**
   * Lists the accessible names of the day checkboxes, in the order shown.
   *
   * @returns The names of the checkboxes.
   */
  const checkboxNames = () =>
    screen
      .getAllByRole("checkbox")
      .map((checkbox) => checkbox.getAttribute("aria-label"));

  it("renders a named group of a checkbox per day, from Monday", () => {
    renderWithProviders(<WeekdayPicker locale="en-GB" variant={variant} />);

    /** The root element. */
    const group = screen.getByRole("group", { name: "Days of the week" });
    expect(group).toHaveClass(weekdayPickerClasses[variant]);
    expect(group).not.toHaveClass(weekdayPickerClasses.buttons);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(checkboxNames()).toEqual(englishDays);
    expect(group).toHaveTextContent(/^MTWTFSS$/);
  });

  it("starts the week on Sunday with firstDay", () => {
    renderWithProviders(
      <WeekdayPicker firstDay="sunday" locale="en-GB" variant={variant} />
    );

    expect(checkboxNames()).toEqual(["Sunday", ...englishDays.slice(0, -1)]);
  });

  it("toggles days when uncontrolled, reporting them in week order", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    renderWithProviders(
      <WeekdayPicker
        defaultValue={["friday"]}
        firstDay="sunday"
        locale="en-GB"
        onChange={onChange}
        variant={variant}
      />
    );
    expect(screen.getByRole("checkbox", { name: "Friday" })).toBeChecked();

    await userEvent.click(screen.getByRole("checkbox", { name: "Sunday" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Monday" }));

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      "monday",
      "friday",
      "sunday",
    ]);
    expect(screen.getByRole("checkbox", { name: "Sunday" })).toBeChecked();

    await userEvent.click(screen.getByRole("checkbox", { name: "Friday" }));

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [
      "monday",
      "sunday",
    ]);
    expect(screen.getByRole("checkbox", { name: "Friday" })).not.toBeChecked();
  });

  it("follows value when controlled", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    /** Re-renders the picker with new props. */
    const { rerender } = renderWithProviders(
      <WeekdayPicker
        locale="en-GB"
        onChange={onChange}
        value={["tuesday"]}
        variant={variant}
      />
    );

    await userEvent.click(screen.getByRole("checkbox", { name: "Monday" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), [
      "monday",
      "tuesday",
    ]);
    expect(screen.getByRole("checkbox", { name: "Monday" })).not.toBeChecked();

    rerender(
      <WeekdayPicker locale="en-GB" value={["monday"]} variant={variant} />
    );

    expect(screen.getByRole("checkbox", { name: "Monday" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Tuesday" })).not.toBeChecked();
  });

  it("toggles days with the keyboard", async () => {
    /** Spy for the change handler. */
    const onChange = vi.fn();
    renderWithProviders(
      <WeekdayPicker locale="en-GB" onChange={onChange} variant={variant} />
    );

    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole("checkbox", { name: "Tuesday" })).toHaveFocus();
    await userEvent.keyboard(" ");

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["tuesday"]);
  });

  it("shows the full name in a tooltip", async () => {
    renderWithProviders(<WeekdayPicker locale="en-GB" variant={variant} />);

    await userEvent.hover(screen.getByRole("checkbox", { name: "Friday" }));

    expect(await screen.findByRole("tooltip")).toHaveTextContent("Friday");
  });

  it("disables every day", () => {
    renderWithProviders(
      <WeekdayPicker disabled locale="en-GB" variant={variant} />
    );

    for (const checkbox of screen.getAllByRole("checkbox")) {
      expect(checkbox).toBeDisabled();
    }
  });

  it("applies the utility classes and classes to its parts", () => {
    renderWithProviders(
      <WeekdayPicker
        classes={{ day: "my-day", circle: "my-circle", label: "my-label" }}
        locale="en-GB"
        variant={variant}
      />
    );

    /** The root element. */
    const group = screen.getByRole("group");
    expect(group.getElementsByClassName(weekdayPickerClasses.day)).toHaveLength(
      7
    );
    expect(group.getElementsByClassName("my-day")).toHaveLength(7);
    /** The slot only this variant has. */
    const [shown, absent] =
      variant === "circles"
        ? (["circle", "label"] as const)
        : (["label", "circle"] as const);
    expect(
      group.getElementsByClassName(weekdayPickerClasses[shown])
    ).not.toHaveLength(0);
    expect(group.getElementsByClassName(`my-${shown}`)).not.toHaveLength(0);
    expect(
      group.getElementsByClassName(weekdayPickerClasses[absent])
    ).toHaveLength(0);
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root element. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <WeekdayPicker
        className="custom"
        data-testid="picker"
        id="days"
        ref={ref}
        variant={variant}
      />
    );

    /** The root element. */
    const root = screen.getByTestId("picker");
    expect(root).toHaveAttribute("id", "days");
    expect(root).toHaveClass(weekdayPickerClasses.root, "custom");
    expect(ref.current).toBe(root);
  });

  it("applies the variant's style overrides from the theme", () => {
    /** Theme that styles this variant's root. */
    const theme = createTheme({
      components: {
        [weekdayPickerName]: {
          styleOverrides: { [variant]: { columnGap: "13px" } },
        },
      },
    });

    renderWithProviders(<WeekdayPicker variant={variant} />, { theme });

    expect(screen.getByRole("group")).toHaveStyle({ columnGap: "13px" });
  });
});

describe("WeekdayPicker dayFormat", () => {
  it.each([
    ["narrow", "MTWTFSS"],
    ["short", "MonTueWedThuFriSatSun"],
    ["long", englishDays.join("")],
  ] as const)("shows %s day names in every variant", (dayFormat, text) => {
    for (const variant of ["buttons", ...checkboxVariants] as const) {
      /** Removes the picker. */
      const { unmount } = renderWithProviders(
        <WeekdayPicker dayFormat={dayFormat} locale="en-GB" variant={variant} />
      );

      expect(screen.getByRole("group")).toHaveTextContent(text);

      unmount();
    }
  });

  it("drops the tooltip for long names", async () => {
    renderWithProviders(<WeekdayPicker dayFormat="long" locale="en-GB" />);

    /** The Friday button. */
    const friday = screen.getByRole("button", { name: "Friday" });
    await userEvent.hover(friday);

    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    expect(friday).toHaveTextContent(/^Friday$/);
  });

  it("reads variant and dayFormat from the theme", () => {
    /** Theme that defaults to short-named circles. */
    const theme = createTheme({
      components: {
        [weekdayPickerName]: {
          defaultProps: {
            variant: "circles",
            dayFormat: "short",
            locale: "en-GB",
          },
        },
      },
    });

    renderWithProviders(<WeekdayPicker />, { theme });

    expect(screen.getByRole("group")).toHaveClass(weekdayPickerClasses.circles);
    expect(screen.getByRole("group")).toHaveTextContent(
      "MonTueWedThuFriSatSun"
    );
  });
});

describe("WeekdayPicker accessibility", () => {
  it.each(["buttons", ...checkboxVariants] as const)(
    "has no violations as %s",
    async (variant) => {
      renderWithProviders(
        <WeekdayPicker defaultValue={["monday"]} variant={variant} />
      );

      await expectNoA11yViolations();
    }
  );

  it.each(["buttons", ...checkboxVariants] as const)(
    "has no violations as disabled %s",
    async (variant) => {
      renderWithProviders(
        <WeekdayPicker defaultValue={["monday"]} disabled variant={variant} />
      );

      await expectNoA11yViolations();
    }
  );

  it.each(["buttons", ...checkboxVariants] as const)(
    "has no violations as %s with long names",
    async (variant) => {
      renderWithProviders(
        <WeekdayPicker
          dayFormat="long"
          defaultValue={["monday"]}
          variant={variant}
        />
      );

      await expectNoA11yViolations();
    }
  );
});
