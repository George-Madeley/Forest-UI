import { createTheme } from "@mui/material/styles";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import MacAddressField, { MacAddressFieldProps } from "./MacAddressField";
import macAddressFieldClasses, {
  macAddressFieldName,
} from "./macAddressFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param initial - The initial value.
 * @param props - Extra field props.
 * @returns The change callback.
 */
function renderControlled(
  initial: string,
  props: Partial<Omit<MacAddressFieldProps, "ref">> = {}
) {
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
      <MacAddressField
        label="MAC"
        onChange={(event, next) => {
          onChange(event.target.value, next);
          setValue(next);
        }}
        value={value}
        {...props}
      />
    );
  }

  renderWithProviders(<Controlled />);
  return { onChange };
}

/**
 * Gets the MAC address input.
 *
 * @returns The input.
 */
const input = () => screen.getByLabelText<HTMLInputElement>("MAC");

/**
 * Gets the root element of the field.
 *
 * @returns The root.
 */
const root = () => input().closest(`.${macAddressFieldClasses.root}`);

/**
 * Focuses the input and puts the caret at a position.
 *
 * @param position - The caret position.
 */
async function placeCaret(position: number) {
  await userEvent.click(input());
  input().setSelectionRange(position, position);
}

describe("MacAddressField", () => {
  it("shows the value", () => {
    renderControlled("00:1A:2B:3C:4D:5E");

    expect(input()).toHaveValue("00:1A:2B:3C:4D:5E");
  });

  it("formats typed text and reports it with the event", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "001a2b");

    expect(input()).toHaveValue("00:1A:2B");
    expect(onChange).toHaveBeenLastCalledWith("00:1A:2B", "00:1A:2B");
    expect(input().selectionStart).toBe(8);
  });

  it("keeps only hex digits", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "0g:z-1 ");

    expect(input()).toHaveValue("01");
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("stops at 12 hex digits", async () => {
    renderControlled("");

    await userEvent.type(input(), "001122334455667");

    expect(input()).toHaveValue("00:11:22:33:44:55");
  });

  it("ignores digits typed into a full address", async () => {
    renderControlled("00:11:22:33:44:55");

    await placeCaret(3);
    await userEvent.keyboard("a");

    expect(input()).toHaveValue("00:11:22:33:44:55");
    expect(input().selectionStart).toBe(3);
  });

  it("ignores a pasted EUI-64, which has too many digits", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.click(input());
    await userEvent.paste("00:11:22:33:44:55:66:77");

    expect(input()).toHaveValue("");
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    "aa-bb-cc-dd-ee-ff",
    "aabb.ccdd.eeff",
    "AABBCCDDEEFF",
    "0xAABBCCDDEEFF",
  ])("normalises pasted %s", async (text) => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.click(input());
    await userEvent.paste(text);

    expect(input()).toHaveValue("AA:BB:CC:DD:EE:FF");
    expect(onChange).toHaveBeenLastCalledWith(
      "AA:BB:CC:DD:EE:FF",
      "AA:BB:CC:DD:EE:FF"
    );
    expect(input().selectionStart).toBe(17);
  });

  it("keeps the caret after the same digit when typing in the middle", async () => {
    renderControlled("AA:BB:CC");

    await placeCaret(4);
    await userEvent.keyboard("1");

    expect(input()).toHaveValue("AA:B1:BC:C");
    expect(input().selectionStart).toBe(5);

    await userEvent.keyboard("2");

    expect(input()).toHaveValue("AA:B1:2B:CC");
    expect(input().selectionStart).toBe(7);
  });

  it("keeps the caret when deleting a digit in the middle", async () => {
    renderControlled("AA:BB:CC");

    await placeCaret(5);
    await userEvent.keyboard("{Backspace}");

    expect(input()).toHaveValue("AA:BC:C");
    expect(input().selectionStart).toBe(4);
  });

  it("deletes the digit before a separator on Backspace", async () => {
    renderControlled("AA:BB:CC");

    await placeCaret(3);
    await userEvent.keyboard("{Backspace}");

    expect(input()).toHaveValue("AB:BC:C");
    expect(input().selectionStart).toBe(1);

    await userEvent.keyboard("{Backspace}");

    expect(input()).toHaveValue("BB:CC");
    expect(input().selectionStart).toBe(0);
  });

  it("deletes the digit after a separator on Delete", async () => {
    renderControlled("AA:BB:CC");

    await placeCaret(2);
    await userEvent.keyboard("{Delete}");

    expect(input()).toHaveValue("AA:BC:C");
    expect(input().selectionStart).toBe(2);
  });

  it("empties with Backspace from the end", async () => {
    renderControlled("AA:BB");

    await placeCaret(5);
    await userEvent.keyboard("{Backspace>5/}");

    expect(input()).toHaveValue("");
  });

  it("uses the separator prop", async () => {
    renderControlled("", { separator: "-" });

    await userEvent.type(input(), "aa:bb:cc:dd:ee:ff");

    expect(input()).toHaveValue("AA-BB-CC-DD-EE-FF");
    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <MacAddressField defaultValue="AA:BB" label="MAC" onChange={onChange} />
    );

    await userEvent.type(input(), "c");

    expect(input()).toHaveValue("AA:BB:C");
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "AA:BB:C");
  });

  it("sets the input's mode, autocomplete, spellcheck and capitalisation", () => {
    renderControlled("");

    expect(input()).toHaveAttribute("inputmode", "text");
    expect(input()).toHaveAttribute("autocomplete", "off");
    expect(input()).toHaveAttribute("spellcheck", "false");
    expect(input()).toHaveAttribute("autocapitalize", "characters");
  });

  it("shows no error for an incomplete value until blurred", async () => {
    renderControlled("");

    await userEvent.type(input(), "aabb");

    expect(input()).not.toHaveAttribute("aria-invalid", "true");
    expect(
      screen.queryByText("Enter a valid MAC address")
    ).not.toBeInTheDocument();
  });

  it("shows an error once blurred, updated while typing", async () => {
    renderControlled("AA:BB:CC:DD:EE");

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "true");
    expect(input()).toHaveAccessibleDescription("Enter a valid MAC address");
    expect(root()).toHaveClass(macAddressFieldClasses.invalid);

    await userEvent.type(input(), "ff");

    expect(input()).toHaveAttribute("aria-invalid", "false");
    expect(root()).not.toHaveClass(macAddressFieldClasses.invalid);
  });

  it("treats a value with the other separator as invalid", async () => {
    renderControlled("AA-BB-CC-DD-EE-FF");

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("shows no error when blurred empty", async () => {
    renderControlled("");

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("replaces the message with labels", async () => {
    renderControlled("AA", { labels: { invalid: "Bad MAC" } });

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAccessibleDescription("Bad MAC");
  });

  it("lets the consumer's helperText and error win", async () => {
    renderControlled("AA", { helperText: "Mine" });
    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "true");
    expect(input()).toHaveAccessibleDescription("Mine");
  });

  it("shows no error of its own with error set to false", async () => {
    renderControlled("AA", { error: false });
    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "false");
    expect(root()).not.toHaveClass(macAddressFieldClasses.invalid);
  });

  it("calls the consumer's onBlur", async () => {
    /** Blur callback. */
    const onBlur = vi.fn();
    renderControlled("", { onBlur });

    await userEvent.click(input());
    await userEvent.tab();

    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it("applies the root class, className and classes", async () => {
    renderControlled("A", {
      className: "custom",
      classes: { root: "mine", invalid: "bad" },
    });
    await userEvent.click(input());
    await userEvent.tab();

    expect(root()).toHaveClass("custom", "mine", "bad");
  });

  it("passes the ref and other props to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <MacAddressField data-testid="field" label="MAC" ref={ref} />
    );

    expect(ref.current).toBe(screen.getByTestId("field"));
    expect(ref.current).toHaveClass(macAddressFieldClasses.root);
  });

  it("shares the input with the consumer's inputRef", () => {
    /** Ref to the input. */
    const inputRef = createRef<HTMLInputElement>();
    renderControlled("", { inputRef });

    expect(inputRef.current).toBe(input());
  });

  it("keeps the consumer's htmlInput slot props", () => {
    renderControlled("", {
      slotProps: { htmlInput: { "data-testid": "mac", autoComplete: "on" } },
    });

    expect(screen.getByTestId("mac")).toBe(input());
    expect(input()).toHaveAttribute("autocomplete", "on");
    expect(input()).toHaveAttribute("autocapitalize", "characters");
  });

  it("reads default props from the theme", async () => {
    /** Theme that separates pairs with hyphens by default. */
    const theme = createTheme({
      components: {
        [macAddressFieldName]: { defaultProps: { separator: "-" } },
      },
    });
    renderWithProviders(<MacAddressField label="MAC" />, { theme });

    await userEvent.type(input(), "aabbcc");

    expect(input()).toHaveValue("AA-BB-CC");
  });
});

describe("MacAddressField controlled mode and slots", () => {
  it("stays controlled when value is undefined", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(
      <MacAddressField label="MAC" onChange={onChange} value={undefined} />
    );

    await userEvent.type(input(), "1");

    expect(onChange).toHaveBeenCalled();
    expect(input()).toHaveValue("");

    rerender(<MacAddressField label="MAC" onChange={onChange} value="" />);

    expect(input()).toHaveValue("");
  });

  it("announces its own error as an alert", async () => {
    renderControlled("");

    await userEvent.type(input(), "AA:BB");
    await userEvent.tab();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid MAC address"
    );
  });

  it("doesn't announce the consumer's helperText as an alert", async () => {
    renderControlled("", { helperText: "Hint" });

    await userEvent.type(input(), "AA:BB");
    await userEvent.tab();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("calls the consumer's slot props given as functions", () => {
    renderControlled("", {
      slotProps: {
        /**
         * Tags the helper text.
         *
         * @returns The helper text's props.
         */
        formHelperText: () => ({ "data-testid": "helper" }),
        /**
         * Tags the input.
         *
         * @returns The input's props.
         */
        htmlInput: () => ({ "data-testid": "field-input" }),
      },
      helperText: "Hint",
    });

    expect(screen.getByTestId("field-input")).toBe(input());
    expect(screen.getByTestId("helper")).toHaveTextContent("Hint");
  });

  it("applies the theme's invalid style overrides while the error shows", async () => {
    /** Theme that styles the invalid state. */
    const theme = createTheme({
      components: {
        [macAddressFieldName]: {
          styleOverrides: { invalid: { opacity: 0.5 } },
        },
      },
    });
    renderWithProviders(<MacAddressField label="MAC" />, { theme });
    expect(root()).not.toHaveStyle({ opacity: "0.5" });

    await userEvent.type(input(), "AA:BB");
    await userEvent.tab();

    expect(root()).toHaveStyle({ opacity: "0.5" });
    expect(root()).toHaveClass(macAddressFieldClasses.invalid);
  });
});

describe("MacAddressField accessibility", () => {
  it("has no violations", async () => {
    renderControlled("00:1A:2B:3C:4D:5E");

    await expectNoA11yViolations();
  });

  it("has no violations while showing an error", async () => {
    renderControlled("00:1A");
    await userEvent.click(input());
    await userEvent.tab();

    await expectNoA11yViolations();
  });
});
