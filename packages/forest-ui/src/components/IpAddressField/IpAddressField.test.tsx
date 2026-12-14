import { createTheme } from "@mui/material/styles";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import IpAddressField, { IpAddressFieldProps } from "./IpAddressField";
import ipAddressFieldClasses, {
  ipAddressFieldName,
} from "./ipAddressFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param initial - The initial value.
 * @param props - Extra field props.
 * @returns The change callback.
 */
function renderControlled(
  initial: string,
  props: Partial<Omit<IpAddressFieldProps, "ref">> = {}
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
      <IpAddressField
        label="Address"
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
 * Gets the address input.
 *
 * @returns The input.
 */
const input = () => screen.getByLabelText<HTMLInputElement>("Address");

/**
 * Gets the root element of the field.
 *
 * @returns The root.
 */
const root = () => input().closest(`.${ipAddressFieldClasses.root}`);

describe("IpAddressField", () => {
  it("shows the value", () => {
    renderControlled("192.168.0.1");

    expect(input()).toHaveValue("192.168.0.1");
  });

  it("reports the typed value with the event", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "10.0.0.1");

    expect(onChange).toHaveBeenLastCalledWith("10.0.0.1", "10.0.0.1");
    expect(input()).toHaveValue("10.0.0.1");
  });

  it("only accepts digits and dots", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "1a0 .-0/");

    expect(input()).toHaveValue("10.0");
    expect(onChange).toHaveBeenCalledTimes(4);
  });

  it("removes other characters from pasted text", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.click(input());
    await userEvent.paste(" 192.168.0.1\n");

    expect(input()).toHaveValue("192.168.0.1");
    expect(onChange).toHaveBeenLastCalledWith("192.168.0.1", "192.168.0.1");
  });

  it.each([
    ["192.168.0.1/24", {}, "192.168.0.1"],
    ["fe80::1%eth0", { ipv6: true }, "fe80::1"],
    ["[2001:db8::1]:8080", { ipv6: true }, "2001:db8::1"],
  ])("keeps only the address of pasted %s", async (text, props, expected) => {
    renderControlled("", props);

    await userEvent.click(input());
    await userEvent.paste(text);

    expect(input()).toHaveValue(expected);
  });

  it("accepts one slash with allowCidr", async () => {
    renderControlled("", { allowCidr: true });

    await userEvent.type(input(), "10.0.0.0/8/");

    expect(input()).toHaveValue("10.0.0.0/8");
  });

  it("adds a dot after an octet's third digit typed at the end", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "192168");

    expect(input()).toHaveValue("192.168.");
    expect(onChange).toHaveBeenLastCalledWith("192.168.", "192.168.");
    expect(input().selectionStart).toBe(8);
  });

  it("ignores a dot typed straight after a dot", async () => {
    renderControlled("");

    await userEvent.type(input(), "192.168..0.1");

    expect(input()).toHaveValue("192.168.0.1");
  });

  it("adds no dot after the last octet", async () => {
    renderControlled("");

    await userEvent.type(input(), "192168100200");

    expect(input()).toHaveValue("192.168.100.200");
  });

  it("adds no dot in the CIDR prefix", async () => {
    renderControlled("", { allowCidr: true });

    await userEvent.type(input(), "10.0.0.0/128");

    expect(input()).toHaveValue("10.0.0.0/128");
  });

  it("doesn't reformat while editing in the middle", async () => {
    renderControlled("192.168.0.1");

    await userEvent.click(input());
    input().setSelectionRange(7, 7);
    await userEvent.keyboard("1..");

    expect(input()).toHaveValue("192.1681...0.1");
    expect(input().selectionStart).toBe(10);
  });

  it("doesn't add the dot back when backspacing", async () => {
    renderControlled("");

    await userEvent.type(input(), "192{Backspace}");

    expect(input()).toHaveValue("192");
  });

  it("keeps the caret after a character filtered out in the middle", async () => {
    renderControlled("10.0.0.1");

    await userEvent.click(input());
    input().setSelectionRange(2, 2);
    await userEvent.keyboard("x5");

    expect(input()).toHaveValue("105.0.0.1");
    expect(input().selectionStart).toBe(3);
  });

  it("doesn't auto-format with disableAutoFormat", async () => {
    renderControlled("", { disableAutoFormat: true });

    await userEvent.type(input(), "192..1");

    expect(input()).toHaveValue("192..1");
  });

  it("accepts IPv6 characters and lower-cases them with ipv6", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("", { ipv6: true });

    await userEvent.type(input(), "2001:DB8::Gz1/");

    expect(input()).toHaveValue("2001:db8::1");
    expect(onChange).toHaveBeenLastCalledWith("2001:db8::1", "2001:db8::1");
  });

  it("keeps the caret when lower-casing in the middle", async () => {
    renderControlled("2001::1", { ipv6: true });

    await userEvent.click(input());
    input().setSelectionRange(5, 5);
    await userEvent.keyboard("DB8:");

    expect(input()).toHaveValue("2001:db8::1");
    expect(input().selectionStart).toBe(9);
  });

  it("keeps the case of IPv6 text with disableAutoFormat", async () => {
    renderControlled("", { ipv6: true, disableAutoFormat: true });

    await userEvent.type(input(), "FE80::1");

    expect(input()).toHaveValue("FE80::1");
  });

  it("keeps an embedded IPv4 tail without adding dots", async () => {
    renderControlled("", { ipv6: true });

    await userEvent.type(input(), "::ffff:192.0.2.1");

    expect(input()).toHaveValue("::ffff:192.0.2.1");
  });

  it("validates an IPv6 address with ipv6", async () => {
    renderControlled("2001:db8::1::2", { ipv6: true });

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAccessibleDescription("Enter a valid IPv6 address");

    await userEvent.clear(input());
    await userEvent.type(input(), "::ffff:192.0.2.1");

    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("validates an IPv6 CIDR block with ipv6 and allowCidr", async () => {
    renderControlled("2001:db8::", { ipv6: true, allowCidr: true });

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAccessibleDescription(
      "Enter a valid IPv6 address and prefix, e.g. 2001:db8::/32"
    );

    await userEvent.type(input(), "/129");

    expect(input()).toHaveAttribute("aria-invalid", "true");

    await userEvent.type(input(), "{Backspace}{Backspace}8");

    expect(input()).toHaveValue("2001:db8::/18");
    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("uses a text keyboard with allowCidr, for the slash", () => {
    renderControlled("", { allowCidr: true });

    expect(input()).toHaveAttribute("inputmode", "text");
  });

  it("uses a text keyboard with ipv6", () => {
    renderControlled("", { ipv6: true });

    expect(input()).toHaveAttribute("inputmode", "text");
  });

  it("shares the input with the consumer's inputRef", () => {
    /** Ref to the input. */
    const inputRef = createRef<HTMLInputElement>();
    renderControlled("", { inputRef });

    expect(inputRef.current).toBe(input());
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <IpAddressField
        defaultValue="10.0.0."
        label="Address"
        onChange={onChange}
      />
    );

    await userEvent.type(input(), "1");

    expect(input()).toHaveValue("10.0.0.1");
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "10.0.0.1");
  });

  it("sets the input's mode, autocomplete and spellcheck", () => {
    renderControlled("");

    expect(input()).toHaveAttribute("inputmode", "decimal");
    expect(input()).toHaveAttribute("autocomplete", "off");
    expect(input()).toHaveAttribute("spellcheck", "false");
    expect(input()).toHaveAttribute("autocapitalize", "off");
  });

  it("shows no error for an invalid value until blurred", async () => {
    renderControlled("");

    await userEvent.type(input(), "300.1");

    expect(input()).not.toHaveAttribute("aria-invalid", "true");
    expect(
      screen.queryByText("Enter a valid IPv4 address")
    ).not.toBeInTheDocument();
  });

  it("shows an error once blurred with an invalid value", async () => {
    renderControlled("");

    await userEvent.type(input(), "300.1");
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "true");
    expect(input()).toHaveAccessibleDescription("Enter a valid IPv4 address");
    expect(root()).toHaveClass(ipAddressFieldClasses.invalid);
  });

  it("updates the error while typing after the first blur", async () => {
    renderControlled("10.0.0");
    await userEvent.click(input());
    await userEvent.tab();
    expect(input()).toHaveAttribute("aria-invalid", "true");

    await userEvent.type(input(), ".1");

    expect(input()).toHaveAttribute("aria-invalid", "false");
    expect(
      screen.queryByText("Enter a valid IPv4 address")
    ).not.toBeInTheDocument();
    expect(root()).not.toHaveClass(ipAddressFieldClasses.invalid);

    await userEvent.type(input(), ".");

    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("shows no error when blurred empty", async () => {
    renderControlled("");

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("validates a CIDR block with allowCidr", async () => {
    renderControlled("192.168.0.1", { allowCidr: true });

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAccessibleDescription(
      "Enter a valid IPv4 address and prefix, e.g. 192.168.0.0/24"
    );

    await userEvent.type(input(), "/24");

    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("replaces the messages with labels", async () => {
    renderControlled("1.2", { labels: { invalid: "Bad address" } });

    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAccessibleDescription("Bad address");
  });

  it("lets the consumer's helperText and error win", async () => {
    renderControlled("1.2", { helperText: "Mine" });
    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "true");
    expect(input()).toHaveAccessibleDescription("Mine");
  });

  it("shows no error of its own with error set to false", async () => {
    renderControlled("1.2", { error: false });
    await userEvent.click(input());
    await userEvent.tab();

    expect(input()).toHaveAttribute("aria-invalid", "false");
    expect(
      screen.queryByText("Enter a valid IPv4 address")
    ).not.toBeInTheDocument();
    expect(root()).not.toHaveClass(ipAddressFieldClasses.invalid);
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
    renderControlled("1", {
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
      <IpAddressField data-testid="field" label="Address" ref={ref} />
    );

    expect(ref.current).toBe(screen.getByTestId("field"));
    expect(ref.current).toHaveClass(ipAddressFieldClasses.root);
  });

  it("keeps the consumer's htmlInput slot props", () => {
    renderControlled("", {
      slotProps: { htmlInput: { "data-testid": "ip", autoComplete: "on" } },
    });

    expect(screen.getByTestId("ip")).toBe(input());
    expect(input()).toHaveAttribute("autocomplete", "on");
    expect(input()).toHaveAttribute("inputmode", "decimal");
  });

  it("reads default props from the theme", async () => {
    /** Theme that allows CIDR blocks by default. */
    const theme = createTheme({
      components: {
        [ipAddressFieldName]: { defaultProps: { allowCidr: true } },
      },
    });
    renderWithProviders(<IpAddressField label="Address" />, { theme });

    await userEvent.type(input(), "10.0.0.0/8");

    expect(input()).toHaveValue("10.0.0.0/8");
  });
});

describe("IpAddressField controlled mode and slots", () => {
  it("stays controlled when value is undefined", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(
      <IpAddressField label="Address" onChange={onChange} value={undefined} />
    );

    await userEvent.type(input(), "1");

    expect(onChange).toHaveBeenCalled();
    expect(input()).toHaveValue("");

    rerender(<IpAddressField label="Address" onChange={onChange} value="" />);

    expect(input()).toHaveValue("");
  });

  it("announces its own error as an alert", async () => {
    renderControlled("");

    await userEvent.type(input(), "300.1");
    await userEvent.tab();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid IPv4 address"
    );
  });

  it("doesn't announce the consumer's helperText as an alert", async () => {
    renderControlled("", { helperText: "Hint" });

    await userEvent.type(input(), "300.1");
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
        [ipAddressFieldName]: { styleOverrides: { invalid: { opacity: 0.5 } } },
      },
    });
    renderWithProviders(<IpAddressField label="Address" />, { theme });
    expect(root()).not.toHaveStyle({ opacity: "0.5" });

    await userEvent.type(input(), "300.1");
    await userEvent.tab();

    expect(root()).toHaveStyle({ opacity: "0.5" });
    expect(root()).toHaveClass(ipAddressFieldClasses.invalid);
  });
});

describe("IpAddressField accessibility", () => {
  it("has no violations", async () => {
    renderControlled("192.168.0.1");

    await expectNoA11yViolations();
  });

  it("has no violations with ipv6", async () => {
    renderControlled("2001:db8::1", { ipv6: true });

    await expectNoA11yViolations();
  });

  it("has no violations while showing an error", async () => {
    renderControlled("192.168");
    await userEvent.click(input());
    await userEvent.tab();

    await expectNoA11yViolations();
  });
});
