import { createTheme } from "@mui/material/styles";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ChipsField, { ChipsFieldProps } from "./ChipsField";
import chipsFieldClasses, { chipsFieldName } from "./chipsFieldClasses";

/**
 * Gets the input by its label.
 *
 * @returns The input.
 */
const input = () => screen.getByRole<HTMLInputElement>("combobox");

/**
 * Lists the text of every chip.
 *
 * @returns The chips' labels.
 */
const chips = () =>
  [...document.querySelectorAll(`.${chipsFieldClasses.chip}`)].map(
    (chip) => chip.textContent
  );

/**
 * Renders a labelled field.
 *
 * @param props - Props of the field.
 * @returns The render result.
 */
const renderField = (props: ChipsFieldProps = {}) =>
  renderWithProviders(<ChipsField label="Plates" {...props} />);

/**
 * Removes whitespace and upper-cases an entry, like a number plate.
 *
 * @param entry - The entry as typed.
 * @returns The plate.
 */
const toPlate = (entry: string) => entry.replace(/\s/g, "").toUpperCase();

/**
 * Lower-cases an entry.
 *
 * @param entry - The entry as typed.
 * @returns The lower-case entry.
 */
const toLowerCase = (entry: string) => entry.toLowerCase();

/**
 * Accepts digits only.
 *
 * @param entry - The normalized entry.
 * @returns `true`, or the error message.
 */
const digitsOnly = (entry: string) => /^\d+$/.test(entry) || "Digits only";

/**
 * Rejects every entry without a message.
 *
 * @returns `false`.
 */
const rejectAll = () => false;

/**
 * Rejects every entry with a message.
 *
 * @returns The error message.
 */
const notAllowed = () => "Not allowed";

describe("ChipsField", () => {
  it("applies the root utility class, className and other props", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();
    renderField({ className: "custom", id: "plates", ref });

    expect(ref.current).toHaveClass(chipsFieldClasses.root, "custom");
    expect(ref.current).toContainElement(input());
    expect(input()).toHaveAttribute("id", "plates");
  });

  it("adds classes to its slots", () => {
    renderField({
      classes: { root: "mine", chip: "other" },
      defaultValue: ["AB12"],
    });

    expect(document.querySelector(`.${chipsFieldClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${chipsFieldClasses.chip}`)).toHaveClass(
      "other"
    );
  });

  it("reads default props from the theme", () => {
    /** Theme that gives the field a default chip. */
    const theme = createTheme({
      components: {
        [chipsFieldName]: { defaultProps: { defaultValue: ["from-theme"] } },
      },
    });

    renderWithProviders(<ChipsField label="Plates" />, { theme });

    expect(chips()).toEqual(["from-theme"]);
  });

  it("adds a chip on Enter and clears the input", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderField({ onChange });

    await userEvent.type(input(), " AB12 {Enter}");

    expect(chips()).toEqual(["AB12"]);
    expect(input()).toHaveValue("");
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["AB12"]);
  });

  it("splits typed text at a separator", async () => {
    renderField({ separators: [",", ";"] });

    await userEvent.type(input(), "a,b;c");

    expect(chips()).toEqual(["a", "b"]);
    expect(input()).toHaveValue("c");
  });

  it("adds every part of pasted text with a separator", async () => {
    renderField();
    await userEvent.click(input());

    await userEvent.paste("a, b,,c");

    expect(chips()).toEqual(["a", "b", "c"]);
    expect(input()).toHaveValue("");
  });

  it("pastes text without a separator into the input", async () => {
    renderField();
    await userEvent.click(input());

    await userEvent.paste("abc");

    expect(chips()).toEqual([]);
    expect(input()).toHaveValue("abc");
  });

  it("normalizes entries and drops empty ones", async () => {
    renderField({
      normalize: toPlate,
    });

    await userEvent.type(input(), "ab 12, ,cd{Enter}");

    expect(chips()).toEqual(["AB12", "CD"]);
  });

  it("drops duplicates unless allowDuplicates", async () => {
    /** The rendered field without duplicates. */
    const { unmount } = renderField();
    await userEvent.type(input(), "a,a,b,a{Enter}");
    expect(chips()).toEqual(["a", "b"]);
    unmount();

    renderField({ allowDuplicates: true });
    await userEvent.type(input(), "a,a{Enter}");

    expect(chips()).toEqual(["a", "a"]);
  });

  it("keeps a rejected entry in the input and shows its message until the text changes", async () => {
    renderField({
      helperText: "Number plates",
      validate: digitsOnly,
    });

    await userEvent.type(input(), "12,ab{Enter}");

    expect(chips()).toEqual(["12"]);
    expect(input()).toHaveValue("ab");
    expect(input()).toHaveAccessibleDescription("Digits only");
    expect(input()).toHaveAttribute("aria-invalid", "true");

    await userEvent.type(input(), "c");

    expect(input()).toHaveAccessibleDescription("Number plates");
    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("shows the invalid label when validate returns false", async () => {
    renderField({ labels: { invalid: "Nope" }, validate: rejectAll });

    await userEvent.type(input(), "a{Enter}");

    expect(chips()).toEqual([]);
    expect(input()).toHaveAccessibleDescription("Nope");
  });

  it("stops at maxChips", async () => {
    renderField({ maxChips: 2 });

    await userEvent.type(input(), "a,b,c{Enter}");

    expect(chips()).toEqual(["a", "b"]);
    expect(input()).toHaveValue("c");
    expect(input()).toHaveAccessibleDescription("No more entries can be added");
  });

  it("adds the text on blur unless addOnBlur is false", async () => {
    /** Blur callback. */
    const onBlur = vi.fn();
    /** The rendered field adding on blur. */
    const { unmount } = renderField({ onBlur });
    await userEvent.type(input(), "a");
    await userEvent.tab();
    expect(chips()).toEqual(["a"]);
    expect(onBlur).toHaveBeenCalled();
    unmount();

    renderField({ addOnBlur: false });
    await userEvent.type(input(), "a");
    await userEvent.tab();

    expect(chips()).toEqual([]);
    expect(input()).toHaveValue("a");
  });

  it("removes the last chip with Backspace in an empty input", async () => {
    renderField({ defaultValue: ["a", "b"] });

    await userEvent.click(input());
    await userEvent.keyboard("{Backspace}");

    expect(chips()).toEqual(["a"]);
  });

  it("removes a chip focused with the arrow keys", async () => {
    renderField({ defaultValue: ["a", "b", "c"] });

    await userEvent.click(input());
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("button", { name: "b" })).toHaveFocus();
    await userEvent.keyboard("{Delete}");

    expect(chips()).toEqual(["a", "c"]);
  });

  it("removes a chip with its delete icon", async () => {
    renderField({ defaultValue: ["a", "b"] });

    await userEvent.click(
      screen
        .getByRole("button", { name: "a" })
        .querySelector("svg") as SVGElement
    );

    expect(chips()).toEqual(["b"]);
  });

  it("clears every chip with the clear button", async () => {
    renderField({ defaultValue: ["a", "b"], labels: { clear: "Remove all" } });

    await userEvent.click(input());
    await userEvent.click(screen.getByRole("button", { name: "Remove all" }));

    expect(chips()).toEqual([]);
  });

  it("adds a chosen suggestion", async () => {
    renderField({
      normalize: toLowerCase,
      options: ["Red", "Blue"],
    });

    await userEvent.type(input(), "re");
    await userEvent.click(screen.getByRole("option", { name: "Red" }));

    expect(chips()).toEqual(["red"]);
    expect(input()).toHaveValue("");
  });

  it("keeps a refused suggestion in the input with its message", async () => {
    renderField({ options: ["Red", "Blue"], validate: notAllowed });

    await userEvent.type(input(), "re");
    await userEvent.click(screen.getByRole("option", { name: "Red" }));

    expect(chips()).toEqual([]);
    expect(input()).toHaveValue("Red");
    expect(screen.getByRole("alert")).toHaveTextContent("Not allowed");
  });

  it("adds the typed text on Enter after a hovered suggestion is filtered out", async () => {
    renderField({ options: ["Blue"], validate: digitsOnly });

    await userEvent.type(input(), "b");
    await userEvent.hover(screen.getByRole("option", { name: "Blue" }));
    await userEvent.type(input(), "x{Enter}");

    expect(chips()).toEqual([]);
    expect(input()).toHaveValue("bx");
    expect(input()).toHaveAccessibleDescription("Digits only");
  });

  it("stays controlled when value is undefined", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderField({ onChange, value: undefined });

    await userEvent.type(input(), "y{Enter}");

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["y"]);
    expect(chips()).toEqual([]);
  });

  it("chooses a highlighted suggestion with Enter", async () => {
    renderField({ options: ["Red", "Blue"] });

    await userEvent.type(input(), "b");
    await userEvent.keyboard("{ArrowDown}{Enter}");

    expect(chips()).toEqual(["Blue"]);
  });

  it("works controlled", async () => {
    /** Input change callback. */
    const onInputChange = vi.fn();

    /**
     * Holds the chips in state, as a form would.
     *
     * @returns The controlled field.
     */
    function Controlled() {
      /** The chips. */
      const [value, setValue] = useState(["x"]);
      /** The typed text. */
      const [inputValue, setInputValue] = useState("");
      return (
        <ChipsField
          inputValue={inputValue}
          label="Plates"
          onChange={(_event, next) => setValue(next)}
          onInputChange={(event, next, reason) => {
            setInputValue(next);
            onInputChange(event, next, reason);
          }}
          value={value}
        />
      );
    }
    renderWithProviders(<Controlled />);

    await userEvent.type(input(), "y{Enter}");

    expect(chips()).toEqual(["x", "y"]);
    expect(onInputChange).toHaveBeenLastCalledWith(
      expect.anything(),
      "",
      "reset"
    );
  });

  it("keeps the chips when controlled without onChange updating them", async () => {
    renderField({ value: ["x"] });

    await userEvent.type(input(), "y{Enter}");

    expect(chips()).toEqual(["x"]);
  });

  it("disables the input and chips", () => {
    renderField({ defaultValue: ["a"], disabled: true });

    expect(input()).toBeDisabled();
    expect(screen.getByRole("button", { name: "a" })).toHaveClass(
      "Mui-disabled"
    );
  });

  it("passes props to the text field and chips", () => {
    renderField({
      defaultValue: ["a"],
      placeholder: "Type a plate",
      slotProps: {
        chip: { color: "primary" },
        textField: {
          name: "plates",
          slotProps: { htmlInput: { maxLength: 8 } },
        },
      },
    });

    expect(input()).toHaveAttribute("placeholder", "Type a plate");
    expect(input()).toHaveAttribute("maxlength", "8");
    expect(input()).toHaveAttribute("name", "plates");
    expect(screen.getByRole("button", { name: "a" })).toHaveClass(
      "MuiChip-colorPrimary"
    );
  });

  it("ignores Enter on an empty input", () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderField({ onChange });

    fireEvent.keyDown(input(), { key: "Enter" });

    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("ChipsField accessibility", () => {
  it("has no violations when empty", async () => {
    renderField({ helperText: "Press Enter to add" });

    await expectNoA11yViolations();
  });

  it("has no violations with chips", async () => {
    renderField({ defaultValue: ["a", "b"] });

    await expectNoA11yViolations();
  });

  it("has no violations with a rejected entry", async () => {
    renderField({ validate: notAllowed });
    await userEvent.type(input(), "a{Enter}");

    await expectNoA11yViolations();
  });

  it("has no violations with suggestions open", async () => {
    renderField({ options: ["Red", "Blue"] });
    await userEvent.type(input(), "r");

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderField({ defaultValue: ["a"], disabled: true });

    await expectNoA11yViolations();
  });
});
