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
import { isMacAddress } from "../../utils/network";
import { formatMacAddress } from "../../utils/strings";
import macAddressFieldClasses, {
  MacAddressFieldClasses,
  macAddressFieldName,
} from "./macAddressFieldClasses";

/**
 * Text shown by `MacAddressField`.
 */
export interface MacAddressFieldLabels {
  /** Helper text while the value isn't a complete MAC address. */
  invalid: string;
}

/** Default text of `MacAddressField`. */
export const defaultMacAddressFieldLabels: MacAddressFieldLabels = {
  invalid: "Enter a valid MAC address",
};

/** The hex digits a MAC address holds. */
const macAddressDigits = 12;

/**
 * MAC address field props. Other `TextField` props and the ref go to the root
 * `TextField`.
 */
export interface MacAddressFieldProps extends Omit<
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
  classes?: Partial<MacAddressFieldClasses>;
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
   * Called when the user changes the text, once it is formatted: upper-case
   * hex digits in pairs joined by `separator`, at most 12 digits. Called for
   * incomplete text too: check it with `isMacAddress`.
   *
   * @param event - The input's change event.
   * @param value - The new text.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;
  /**
   * The text between the pairs of hex digits.
   *
   * @defaultValue ":"
   */
  separator?: ":" | "-";
  /** Replaces the default text. */
  labels?: Partial<MacAddressFieldLabels>;
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The root `TextField`.
 */
const MacAddressFieldRoot = styled(TextField, {
  name: macAddressFieldName,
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
 * Counts the hex digits in a text.
 *
 * @param text - The text.
 * @returns The number of hex digits.
 */
function countHexDigits(text: string): number {
  return text.replace(/[^0-9a-f]/gi, "").length;
}

/**
 * Finds where the caret goes in formatted text: straight after a given hex
 * digit.
 *
 * @param digits - The hex digits before the caret.
 * @param separator - The text between pairs.
 * @returns The caret position.
 */
function caretAfterDigits(digits: number, separator: string): number {
  return digits === 0
    ? 0
    : digits + Math.floor((digits - 1) / 2) * separator.length;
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
 * A `TextField` for a MAC address, such as `00:1A:2B:3C:4D:5E`. As the user
 * types or pastes, the text is formatted: only hex digits are kept, in upper
 * case, in pairs joined by `separator`, up to 12 digits. The caret stays after
 * the same digit, and deleting a separator deletes the digit next to it. Once
 * the field has lost focus with an incomplete address, it shows an error,
 * updated as the user types; a consumer's `error` and `helperText` take
 * precedence.
 *
 * @param inProps - The component props.
 * @returns The rendered field.
 */
export default function MacAddressField(inProps: MacAddressFieldProps) {
  /** Props merged with theme default props for `ForestMacAddressField`. */
  const themedProps: MacAddressFieldProps = useThemeProps({
    props: inProps,
    name: macAddressFieldName,
  });
  /** Field-only props; `textFieldProps` go to the root `TextField`. */
  const {
    value: valueProp,
    defaultValue = "",
    onChange,
    onBlur,
    separator = ":",
    labels: labelsProp,
    error,
    helperText,
    className,
    classes: classesProp,
    slotProps,
    inputRef: inputRefProp,
    ...textFieldProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(macAddressFieldClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultMacAddressFieldLabels, ...labelsProp };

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

  /** Whether the text is non-empty and not a MAC address. */
  const invalid = value !== "" && !isMacAddress(value, separator);
  /** Whether the field shows its own error. */
  const showInvalid = blurred && invalid && error !== false;

  /**
   * Formats the text, keeps the caret after the same hex digit, then keeps an
   * uncontrolled value and reports it.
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
    let text = input.value;
    /** The caret in the typed text. */
    let rawCaret = input.selectionStart ?? text.length;

    /** Whether a single character other than a hex digit was deleted. */
    const deletedSeparator =
      text.length === value.length - 1 &&
      text === value.slice(0, rawCaret) + value.slice(rawCaret + 1) &&
      countHexDigits(value[rawCaret]) === 0;
    if (deletedSeparator) {
      /** Whether the user pressed Delete rather than Backspace. */
      const forward =
        "inputType" in event.nativeEvent &&
        event.nativeEvent.inputType === "deleteContentForward";
      // Formatting would put the separator straight back, so delete a digit.
      if (forward) {
        text = value.slice(0, rawCaret) + value.slice(rawCaret + 2);
      } else if (rawCaret > 0) {
        text = value.slice(0, rawCaret - 1) + value.slice(rawCaret + 1);
        rawCaret -= 1;
      }
    }

    /** Whether several characters were inserted at once, as by a paste. */
    const inserted = text.length > value.length + 1;
    if (inserted) {
      /** The inserted text up to a leading `0x`, which isn't part of it. */
      const hexPrefix = /^(\s*)0x/i.exec(text.slice(0, rawCaret));
      if (hexPrefix) {
        text = hexPrefix[1] + text.slice(hexPrefix[0].length);
        rawCaret -= 2;
      }
    }
    /**
     * Whether there are too many digits for an address, which keeps the old
     * value: digits added to a complete address, or a longer paste such as an
     * EUI-64, which truncating would turn into a different address.
     */
    const overflow =
      countHexDigits(text) > macAddressDigits &&
      (inserted || countHexDigits(value) >= macAddressDigits);
    /** The formatted text. */
    const next = overflow ? value : formatMacAddress(text, separator);
    /** The hex digits before the caret. */
    const digits = Math.min(
      countHexDigits(text.slice(0, rawCaret)),
      macAddressDigits
    );
    /** The caret in the formatted text. */
    const caret = overflow
      ? Math.max(0, rawCaret - (text.length - value.length))
      : Math.min(caretAfterDigits(digits, separator), next.length);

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

  return (
    <MacAddressFieldRoot
      {...textFieldProps}
      className={[classes.root, showInvalid && classes.invalid, className]
        .filter(Boolean)
        .join(" ")}
      error={error ?? showInvalid}
      helperText={helperText ?? (showInvalid ? labels.invalid : undefined)}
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
          inputMode: "text",
          autoComplete: "off",
          spellCheck: false,
          autoCapitalize: "characters",
          ...(typeof slotProps?.htmlInput === "function"
            ? slotProps.htmlInput(htmlInputOwnerState)
            : slotProps?.htmlInput),
        }),
      }}
      value={value}
    />
  );
}
