"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { useForkRef } from "@mui/material/utils";
import {
  ChangeEvent,
  FocusEvent,
  Ref,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import { isCidr, isIpv4, isIpv6 } from "../../utils/network";
import ipAddressFieldClasses, {
  IpAddressFieldClasses,
  ipAddressFieldName,
} from "./ipAddressFieldClasses";

/**
 * Text shown by `IpAddressField`.
 */
export interface IpAddressFieldLabels {
  /** Helper text while the value isn't an IPv4 address. */
  invalid: string;
  /** Helper text while the value isn't a CIDR block, with `allowCidr`. */
  invalidCidr: string;
  /** Helper text while the value isn't an IPv6 address, with `ipv6`. */
  invalidIpv6: string;
  /** Helper text while the value isn't an IPv6 CIDR block, with `ipv6` and `allowCidr`. */
  invalidIpv6Cidr: string;
}

/** Default text of `IpAddressField`. */
export const defaultIpAddressFieldLabels: IpAddressFieldLabels = {
  invalid: "Enter a valid IPv4 address",
  invalidCidr: "Enter a valid IPv4 address and prefix, e.g. 192.168.0.0/24",
  invalidIpv6: "Enter a valid IPv6 address",
  invalidIpv6Cidr: "Enter a valid IPv6 address and prefix, e.g. 2001:db8::/32",
};

/**
 * IP address field props. Other `TextField` props and the ref go to the root
 * `TextField`.
 */
export interface IpAddressFieldProps extends Omit<
  TextFieldProps,
  | "onChange"
  | "value"
  | "defaultValue"
  | "classes"
  | "ref"
  | "multiline"
  | "rows"
  | "minRows"
  | "maxRows"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<IpAddressFieldClasses>;
  /**
   * The value, when controlled with `onChange`. Passing the
   * prop at all, even as `undefined`, controls the field; leave it out to let
   * the field keep its own value, starting from `defaultValue`.
   */
  value?: string | undefined;
  /**
   * The starting value while uncontrolled.
   *
   * @defaultValue ""
   */
  defaultValue?: string;
  /**
   * Called when the user changes the text, after characters that can't be
   * part of an address are removed and the text is auto-formatted. Called for
   * incomplete and invalid text too: check it with `isIpv4`, `isIpv6` or
   * `isCidr`.
   *
   * @param event - The input's change event.
   * @param value - The new text.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;
  /**
   * Accepts a block in CIDR notation, such as `192.168.0.0/24` or, with
   * `ipv6`, `2001:db8::/32`, instead of a single address.
   *
   * @defaultValue false
   */
  allowCidr?: boolean;
  /**
   * Accepts an IPv6 address, such as `2001:db8::1`, instead of an IPv4 one.
   * Typing then allows hex digits, `:` and `.` (for an embedded IPv4 tail).
   *
   * @defaultValue false
   */
  ipv6?: boolean;
  /**
   * Turns off auto-formatting: for IPv4, the `.` added after a third digit
   * typed at the end of an octet and the dropping of a second `.` in a row;
   * for IPv6, lower-casing the hex digits.
   *
   * @defaultValue false
   */
  disableAutoFormat?: boolean;
  /** Replaces the default text. */
  labels?: Partial<IpAddressFieldLabels>;
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The root `TextField`.
 */
const IpAddressFieldRoot = styled(TextField, {
  name: ipAddressFieldName,
  slot: "root",
  /**
   * Keeps `ownerState` off the `TextField`.
   *
   * @param prop - Prop name being forwarded.
   * @returns Whether to forward it.
   */
  shouldForwardProp: (prop) => prop !== "ownerState",
  /**
   * Applies the `root` style overrides, and `invalid` while the error shows.
   *
   * @param props - The root's props.
   * @param styles - The theme's style overrides.
   * @returns The overrides to apply.
   */
  overridesResolver: (props, styles) => [
    styles.root,
    props.ownerState.invalid && styles.invalid,
  ],
})<{ ownerState: { invalid: boolean } }>({});

/**
 * Removes the characters that can't be part of an address or, with
 * `allowCidr`, a CIDR block.
 *
 * @param text - The typed or pasted text.
 * @param allowCidr - Whether one `/` is allowed.
 * @param ipv6 - Whether hex digits and `:` are allowed too.
 * @returns The allowed characters, and the first `/` with `allowCidr`.
 */
function filterText(text: string, allowCidr: boolean, ipv6: boolean): string {
  /** The characters of an address. */
  const kept = text.replace(ipv6 ? /[^\da-f.:/]/gi : /[^\d./]/g, "");
  if (!allowCidr) return kept.replaceAll("/", "");
  /** The text between slashes. */
  const [address, ...prefix] = kept.split("/");
  return prefix.length ? `${address}/${prefix.join("")}` : address;
}

/**
 * Cuts inserted text down to its first run of address characters, so a paste
 * such as `fe80::1%eth0` or `[2001:db8::1]:8080` keeps the address rather
 * than joining it to the characters after the junk.
 *
 * @param text - The text with the insert.
 * @param allowCidr - Whether a `/` is allowed.
 * @param ipv6 - Whether hex digits and `:` are allowed too.
 * @returns The first run of allowed characters.
 */
function firstAddressRun(
  text: string,
  allowCidr: boolean,
  ipv6: boolean
): string {
  /** A run of allowed characters. */
  const run = ipv6
    ? allowCidr
      ? /[\da-f.:/]+/i
      : /[\da-f.:]+/i
    : allowCidr
      ? /[\d./]+/
      : /[\d.]+/;
  return filterText(run.exec(text)?.[0] ?? "", allowCidr, ipv6);
}

/**
 * Auto-formats IPv4 text after one character was typed at its end: adds a
 * `.` after an octet's third digit while there are fewer than three, and
 * drops a `.` typed straight after another.
 *
 * @param previous - The text before the change.
 * @param next - The filtered text after the change.
 * @returns The formatted text.
 */
function formatIpv4End(previous: string, next: string): string {
  if (next.length !== previous.length + 1 || !next.startsWith(previous)) {
    return next;
  }
  if (next.endsWith("..")) return previous;
  if (next.includes("/") || !/\d$/.test(next)) return next;
  /** The octets typed so far. */
  const octets = next.split(".");
  return octets.length < 4 && octets[octets.length - 1].length === 3
    ? `${next}.`
    : next;
}

/**
 * Checks that a change event comes from an `<input>`, as the field is never
 * multiline.
 *
 * @param event - The `TextField`'s change event.
 * @returns `true` when the target is an `<input>`.
 */
function isInputEvent(
  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
): event is ChangeEvent<HTMLInputElement> {
  return event.target instanceof HTMLInputElement;
}

/**
 * A `TextField` for an IPv4 address, an IPv6 address with `ipv6`, or a CIDR
 * block with `allowCidr`. Typing is limited to the characters an address can
 * hold, and the text is auto-formatted unless `disableAutoFormat` is set: an
 * IPv4 address gets its dots as each octet's third digit is typed at the end,
 * and an IPv6 address is lower-cased. Once the field has lost
 * focus with an invalid value, it shows an error, updated as the user types;
 * a consumer's `error` and `helperText` take precedence.
 *
 * @param inProps - The component props.
 * @returns The rendered field.
 */
export default function IpAddressField(inProps: IpAddressFieldProps) {
  /** Props merged with theme default props for `ForestIpAddressField`. */
  const themedProps: IpAddressFieldProps = useThemeProps({
    props: inProps,
    name: ipAddressFieldName,
  });
  /** Field-only props; `textFieldProps` go to the root `TextField`. */
  const {
    value: valueProp,
    defaultValue = "",
    onChange,
    onBlur,
    allowCidr = false,
    ipv6 = false,
    disableAutoFormat = false,
    labels: labelsProp,
    inputRef: inputRefProp,
    error,
    helperText,
    className,
    classes: classesProp,
    slotProps,
    ...textFieldProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(ipAddressFieldClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultIpAddressFieldLabels, ...labelsProp };

  /**
   * Whether `value` controls the field, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  /** The text: `value` when controlled, else the field's own. */
  const value = controlled ? (valueProp ?? "") : uncontrolledValue;
  /** Whether the field has lost focus since it mounted. */
  const [blurred, setBlurred] = useState(false);
  /** The `<input>`, to place the caret after a reformat. */
  const inputRef = useRef<HTMLInputElement>(null);
  /** The `<input>` ref shared with the consumer's `inputRef`. */
  const handleInputRef = useForkRef(inputRef, inputRefProp);
  /** Where to put the caret once the reformatted text has rendered. */
  const pendingCaret = useRef<number | null>(null);

  useLayoutEffect(() => {
    /** The caret position to restore. */
    const caret = pendingCaret.current;
    /** The input element. */
    const input = inputRef.current;
    pendingCaret.current = null;
    if (caret === null || !input || input.ownerDocument.activeElement !== input)
      return;
    input.setSelectionRange(caret, caret);
  }, [value]);

  /** Whether the text is a valid address or block. */
  const valid = ipv6
    ? allowCidr
      ? isCidr(value, 6)
      : isIpv6(value)
    : allowCidr
      ? isCidr(value)
      : isIpv4(value);
  /** Whether the text is non-empty and not a valid address or block. */
  const invalid = value !== "" && !valid;
  /** Whether the field shows its own error. */
  const showInvalid = blurred && invalid && error !== false;

  /**
   * Filters and formats the text, keeps the caret after the same character,
   * then keeps an uncontrolled value and reports it.
   *
   * @param event - The input's change event.
   */
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!isInputEvent(event)) return;
    /** The input element. */
    const input = event.target;
    /** The text as typed. */
    const raw = input.value;
    /** The caret in the typed text. */
    const rawCaret = input.selectionStart ?? raw.length;
    /** Whether several characters were inserted at once, as by a paste. */
    const inserted = raw.length > value.length + 1;
    /** The text without the characters an address can't hold. */
    let next = inserted
      ? firstAddressRun(raw, allowCidr, ipv6)
      : filterText(raw, allowCidr, ipv6);
    /** The caret in the filtered text. */
    let caret = inserted
      ? next.length
      : filterText(raw.slice(0, rawCaret), allowCidr, ipv6).length;
    if (!disableAutoFormat) {
      if (ipv6) {
        next = next.toLowerCase();
      } else if (caret === next.length) {
        next = formatIpv4End(value, next);
        caret = next.length;
      }
    }
    input.value = next;
    input.setSelectionRange(caret, caret);
    if (next === value) return;
    pendingCaret.current = caret;
    if (!controlled) setUncontrolledValue(next);
    onChange?.(event, next);
  };

  /**
   * Starts showing the error state, then calls the consumer's `onBlur`.
   *
   * @param event - The blur event.
   */
  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setBlurred(true);
    onBlur?.(event);
  };

  /** The message of the field's own error. */
  const invalidMessage = ipv6
    ? allowCidr
      ? labels.invalidIpv6Cidr
      : labels.invalidIpv6
    : allowCidr
      ? labels.invalidCidr
      : labels.invalid;

  return (
    <IpAddressFieldRoot
      {...textFieldProps}
      className={[classes.root, showInvalid && classes.invalid, className]
        .filter(Boolean)
        .join(" ")}
      error={error ?? showInvalid}
      helperText={helperText ?? (showInvalid ? invalidMessage : undefined)}
      inputRef={handleInputRef}
      onBlur={handleBlur}
      onChange={handleChange}
      ownerState={{ invalid: showInvalid }}
      slotProps={{
        ...slotProps,
        /**
         * Announces the field's own message, which appears after focus leaves,
         * then applies the consumer's helper text props.
         *
         * @param helperOwnerState - The `TextField`'s owner state.
         * @returns The helper text's props.
         */
        formHelperText: (helperOwnerState) => ({
          ...(helperText === undefined && showInvalid ? { role: "alert" } : {}),
          ...(typeof slotProps?.formHelperText === "function"
            ? slotProps.formHelperText(helperOwnerState)
            : slotProps?.formHelperText),
        }),
        /**
         * Sets the keyboard and turns off autocomplete, then applies the
         * consumer's props of the input element.
         *
         * @param htmlInputOwnerState - The `TextField`'s owner state.
         * @returns The input element's props.
         */
        htmlInput: (htmlInputOwnerState) => ({
          // Phone number pads have no `/`.
          inputMode: ipv6 || allowCidr ? "text" : "decimal",
          autoComplete: "off",
          autoCapitalize: "off",
          spellCheck: false,
          ...(typeof slotProps?.htmlInput === "function"
            ? slotProps.htmlInput(htmlInputOwnerState)
            : slotProps?.htmlInput),
        }),
      }}
      value={value}
    />
  );
}
