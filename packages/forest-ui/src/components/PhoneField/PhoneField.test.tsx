import { createTheme } from "@mui/material/styles";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  within,
} from "../../../tests/utils/render";
import PhoneField, { PhoneFieldProps } from "./PhoneField";
import phoneFieldClasses, { phoneFieldName } from "./phoneFieldClasses";

/**
 * Renders the field with its value held in state, as a form would.
 *
 * @param initial - The initial value.
 * @param props - Extra field props.
 * @returns The change callback.
 */
function renderControlled(
  initial: string,
  props: Partial<Omit<PhoneFieldProps, "ref">> = {}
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
      <PhoneField
        label="Phone"
        onChange={(_event, next) => {
          onChange(next);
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
 * Gets the phone input.
 *
 * @returns The input.
 */
const input = () => screen.getByLabelText<HTMLInputElement>("Phone");

/**
 * Gets the ISO2 code of the selected country.
 *
 * @returns The code.
 */
const selectedCountry = () =>
  document.querySelector<HTMLInputElement>(".MuiSelect-nativeInput")?.value;

describe("PhoneField", () => {
  it("formats a value and selects its country", () => {
    renderControlled("+447700900123");

    expect(input()).toHaveValue("+44 7700 900123");
    expect(selectedCountry()).toBe("gb");
  });

  it("passes on what is typed in E.164 format, following the country", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "+33612345678");

    expect(onChange).toHaveBeenLastCalledWith("+33612345678");
    expect(selectedCountry()).toBe("fr");
  });

  it("passes on an undo made with Ctrl+Z", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("");

    await userEvent.type(input(), "+44");
    await new Promise((resolve) => setTimeout(resolve, 250));
    await userEvent.type(input(), "7700");
    expect(onChange).toHaveBeenLastCalledWith("+447700");
    await userEvent.keyboard("{Control>}z{/Control}");

    /** The number the parent was last given. */
    const reported = onChange.mock.lastCall?.[0];
    expect(reported).not.toBe("+447700");
    expect(`+${input().value.replace(/\D/g, "")}`).toBe(reported);
  });

  it("passes on an empty string when cleared", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("+447700900123");

    await userEvent.clear(input());

    expect(onChange).toHaveBeenLastCalledWith("");
  });

  it("leaves an empty value empty by default", () => {
    /** The rendered field. */
    const { onChange } = renderControlled("", { defaultCountry: "gb" });

    expect(input()).toHaveValue("");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("prefills the default country's dial code unless disabled", () => {
    renderControlled("", {
      defaultCountry: "gb",
      disableDialCodePrefill: false,
    });

    expect(input()).toHaveValue("+44 ");
    expect(selectedCountry()).toBe("gb");
  });

  it("selects the US by default", () => {
    renderControlled("");

    expect(selectedCountry()).toBe("us");
  });

  it("switches the dial code when a country is chosen", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("", {
      defaultCountry: "gb",
      disableDialCodePrefill: false,
    });

    await userEvent.click(screen.getByRole("combobox"));
    /** The country menu. */
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getAllByRole("option").length).toBeGreaterThan(200);
    await userEvent.click(within(listbox).getByText("France"));

    expect(input()).toHaveValue("+33 ");
    expect(onChange).toHaveBeenLastCalledWith("+33");
  });

  it("disables the input and the country select", () => {
    renderControlled("", { disabled: true });

    expect(input()).toBeDisabled();
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-disabled",
      "true"
    );
  });

  it("applies the root, adornment and select classes", () => {
    renderControlled("");

    expect(input().closest(`.${phoneFieldClasses.root}`)).not.toBeNull();
    expect(
      document.querySelector(`.${phoneFieldClasses.adornment}`)
    ).toContainElement(screen.getByRole("combobox"));
    expect(
      screen
        .getByRole("combobox")
        .closest(`.${phoneFieldClasses.countrySelect}`)
    ).not.toBeNull();
  });

  it("sizes the flag itself, without the library's stylesheet", () => {
    renderControlled("", { defaultCountry: "gb" });

    /** The selected country's flag. */
    const flag = document.querySelector(
      `.${phoneFieldClasses.adornment} .${phoneFieldClasses.flag}`
    );
    expect(flag).toHaveStyle({ width: "24px", height: "24px" });
  });

  it("loads flags from src when given", () => {
    renderControlled("", { defaultCountry: "gb", src: "/flags" });

    expect(
      document.querySelector(`.${phoneFieldClasses.adornment} img`)
    ).toHaveAttribute("src", "/flags/gb.svg");
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <PhoneField label="Phone" onChange={() => {}} value="" />,
      {
        theme: createTheme({
          components: {
            [phoneFieldName]: { defaultProps: { defaultCountry: "fr" } },
          },
        }),
      }
    );

    expect(selectedCountry()).toBe("fr");
  });

  it("keeps defaultCountry off the DOM", () => {
    /** Console errors, such as React's unknown prop warning. */
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    renderControlled("", { defaultCountry: "gb" });

    expect(document.querySelector("[defaultcountry]")).toBeNull();
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it("forwards the ref to the input", () => {
    /** Ref to the input. */
    const ref = createRef<HTMLInputElement>();
    renderWithProviders(
      <PhoneField label="Phone" onChange={() => {}} ref={ref} value="" />
    );

    expect(ref.current).toBe(input());
  });

  it("keeps the consumer's className and slotProps", () => {
    renderControlled("", {
      className: "mine",
      slotProps: { htmlInput: { "data-testid": "phone-input" } },
    });

    expect(input().closest(`.${phoneFieldClasses.root}`)).toHaveClass("mine");
    expect(screen.getByTestId("phone-input")).toBe(input());
  });

  it("reads typed national digits as a number in the selected country", async () => {
    /** The rendered field. */
    const { onChange } = renderControlled("", { defaultCountry: "gb" });

    await userEvent.type(input(), "7700900123");

    expect(onChange).toHaveBeenLastCalledWith("+447700900123");
  });

  it("names the country select", () => {
    renderControlled("");

    expect(
      screen.getByRole("combobox", { name: "Country" })
    ).toBeInTheDocument();
  });

  it("reads out the selected country and its dial code", () => {
    renderControlled("", { defaultCountry: "gb" });

    expect(screen.getByRole("combobox", { name: "Country" })).toHaveTextContent(
      "United Kingdom +44"
    );
  });

  it("takes the country select's name from labels", () => {
    renderControlled("", { labels: { country: "Pays" } });

    expect(screen.getByRole("combobox", { name: "Pays" })).toBeInTheDocument();
  });

  it("keeps its own value without value, starting from defaultValue", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(
      <PhoneField defaultValue="+44" label="Phone" onChange={onChange} />
    );

    await userEvent.type(input(), "7911123456");

    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: expect.any(HTMLInputElement) }),
      "+447911123456"
    );
    expect(input().value.replace(/\D/g, "")).toBe("447911123456");
  });

  it("adds classes to its slots", () => {
    renderControlled("", { classes: { root: "mine", adornment: "other" } });

    expect(document.querySelector(`.${phoneFieldClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${phoneFieldClasses.adornment}`)
    ).toHaveClass("other");
  });
});

describe("PhoneField accessibility", () => {
  it("has no violations with a number", async () => {
    renderControlled("+447911123456");

    await expectNoA11yViolations();
  });

  it("has no violations with the country list open", async () => {
    renderControlled("");
    await userEvent.click(screen.getByRole("combobox"));

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderControlled("", { disabled: true });

    await expectNoA11yViolations();
  });
});
