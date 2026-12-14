"use client";

import Autocomplete, {
  AutocompleteChangeDetails,
  AutocompleteChangeReason,
  AutocompleteInputChangeReason,
} from "@mui/material/Autocomplete";
import Chip, { ChipProps } from "@mui/material/Chip";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { useControlled } from "@mui/material/utils";
import {
  ClipboardEvent,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  Ref,
  SyntheticEvent,
  useRef,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import chipsFieldClasses, {
  ChipsFieldClasses,
  chipsFieldName,
} from "./chipsFieldClasses";

/**
 * Text shown by `ChipsField`.
 */
export interface ChipsFieldLabels {
  /** Error shown when `validate` returns `false` rather than a message. */
  invalid: string;
  /** Error shown when an entry would go past `maxChips`. */
  maxChips: string;
  /** Accessible name and tooltip of the button that removes every chip. */
  clear: string;
}

/** Default text of `ChipsField`. */
export const defaultChipsFieldLabels: ChipsFieldLabels = {
  invalid: "Invalid entry",
  maxChips: "No more entries can be added",
  clear: "Clear",
};

/**
 * Props forwarded to the parts of `ChipsField`.
 */
export interface ChipsFieldSlotProps {
  /**
   * The `TextField` holding the input. `label`, `placeholder`, `helperText`
   * and `error` given to `ChipsField` take precedence; the Autocomplete sets
   * the `input` and `inputLabel` slot props, and its `htmlInput` props are
   * merged over these.
   */
  textField?: Partial<TextFieldProps>;
  /** Every chip. */
  chip?: Partial<ChipProps>;
}

/**
 * Props for the `ChipsField` component. Other props and the ref go to the
 * root element.
 */
export interface ChipsFieldProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue" | "children" | "color" | "placeholder"
> {
  /**
   * The chips, when controlled with `onChange`. Passing the
   * prop at all, even as `undefined`, controls the field; leave it out to let
   * the field keep its own value, starting from `defaultValue`.
   */
  value?: string[] | undefined;
  /**
   * The initial chips, when uncontrolled.
   *
   * @defaultValue []
   */
  defaultValue?: string[];
  /**
   * Called when chips are added or removed.
   *
   * @param event - The event that changed the chips.
   * @param value - The new chips.
   */
  onChange?: (event: SyntheticEvent, value: string[]) => void;
  /** The text in the input, when controlled. */
  inputValue?: string;
  /**
   * Called when the text in the input changes, including when it is cleared
   * after its entries become chips (reason `"reset"`).
   *
   * @param event - The event that changed the text.
   * @param value - The new text.
   * @param reason - Why the text changed.
   */
  onInputChange?: (
    event: SyntheticEvent,
    value: string,
    reason: AutocompleteInputChangeReason
  ) => void;
  /**
   * Suggestions listed while typing. Chosen ones go through `normalize` and
   * `validate` like typed entries.
   *
   * @defaultValue []
   */
  options?: string[];
  /**
   * Adds the text in the input as chips when focus leaves the field, so it
   * isn't lost when a form is submitted.
   *
   * @defaultValue true
   */
  addOnBlur?: boolean;
  /**
   * Strings that end an entry. Typing one adds the text before it as a chip;
   * pasting text containing one adds every part. Enter always adds the text.
   *
   * @defaultValue [","]
   */
  separators?: string[];
  /**
   * Turns an entry into the chip's text. Entries it turns into an empty
   * string are dropped.
   *
   * @param entry - The entry as typed.
   * @returns The chip's text.
   * @defaultValue `(entry) => entry.trim()`
   */
  normalize?: (entry: string) => string;
  /**
   * Checks a normalized entry. Returning `false`, or a message, rejects it:
   * the entry stays in the input and the field shows the message, or
   * `labels.invalid`, as its error until the text changes.
   *
   * @param entry - The normalized entry.
   * @returns `true` to accept the entry; `false` or a message to reject it.
   */
  validate?: (entry: string) => boolean | string;
  /**
   * Allows the same chip more than once. Otherwise repeated entries are
   * dropped.
   *
   * @defaultValue false
   */
  allowDuplicates?: boolean;
  /**
   * Most chips the field takes. Entries past it stay in the input and the
   * field shows `labels.maxChips` as its error.
   */
  maxChips?: number;
  /** Label of the field. */
  label?: ReactNode;
  /** Placeholder of the input. */
  placeholder?: string;
  /** Text below the field. A rejected entry's message replaces it. */
  helperText?: ReactNode;
  /**
   * Shows the field in its error state.
   *
   * @defaultValue false
   */
  error?: boolean;
  /**
   * Disables the field and its chips.
   *
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * Makes the field take the full width of its container.
   *
   * @defaultValue false
   */
  fullWidth?: boolean;
  /**
   * Size of the field and its chips.
   *
   * @defaultValue "medium"
   */
  size?: "small" | "medium";
  /** Replaces the default text. */
  labels?: Partial<ChipsFieldLabels>;
  /** Props forwarded to the parts of the component. */
  slotProps?: ChipsFieldSlotProps;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ChipsFieldClasses>;
  /** Class name applied to the root element. */
  className?: string;
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx?: SxProps<Theme>;
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/** Chips of an uncontrolled field without `defaultValue`. */
const noChips: string[] = [];

/** Separators used without `separators`. */
const defaultSeparators = [","];

/** Suggestions used without `options`. */
const noOptions: string[] = [];

/**
 * Trims an entry.
 *
 * @param entry - The entry as typed.
 * @returns The entry without surrounding whitespace.
 */
const trimEntry = (entry: string) => entry.trim();

/**
 * Splits text at every separator.
 *
 * @param text - The text to split.
 * @param separators - The strings that end an entry; empty ones are ignored.
 * @returns The entries, including empty ones.
 */
function splitEntries(text: string, separators: string[]): string[] {
  return separators.reduce(
    (parts, separator) =>
      separator ? parts.flatMap((part) => part.split(separator)) : parts,
    [text]
  );
}

/**
 * The root element: the Autocomplete.
 */
const ChipsFieldRoot = styled(Autocomplete, {
  name: chipsFieldName,
  slot: "root",
})({}) as typeof Autocomplete;

/**
 * A chip.
 */
const ChipsFieldChip = styled(Chip, {
  name: chipsFieldName,
  slot: "chip",
})({});

/**
 * A text field that turns entries into chips, typed and ended with Enter or a
 * separator, or chosen from `options`. Backspace in an empty input removes the
 * last chip; the arrow keys move between chips, and Backspace or Delete
 * removes the focused one.
 *
 * @param inProps - The component props.
 * @returns The rendered component.
 */
export default function ChipsField(inProps: ChipsFieldProps) {
  /** Props merged with theme default props for `ForestChipsField`. */
  const themedProps: ChipsFieldProps = useThemeProps({
    props: inProps,
    name: chipsFieldName,
  });
  /** Props used by the field; `rootProps` go to the root element. */
  const {
    value: valueProp,
    defaultValue,
    onChange,
    inputValue: inputValueProp,
    onInputChange,
    options = noOptions,
    addOnBlur = true,
    separators = defaultSeparators,
    normalize = trimEntry,
    validate,
    allowDuplicates = false,
    maxChips,
    label,
    placeholder,
    helperText,
    error = false,
    disabled = false,
    fullWidth = false,
    size = "medium",
    labels: labelsProp,
    slotProps,
    classes: classesProp,
    className,
    onBlur,
    onKeyDown,
    onPaste,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(chipsFieldClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultChipsFieldLabels, ...labelsProp };

  /** The chips. */
  /**
   * Whether `value` controls the field, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? noChips
  );
  /** The chips. */
  const value = controlled ? (valueProp ?? noChips) : uncontrolledValue;
  /** The text in the input. */
  const [inputValue, setInputValueState] = useControlled({
    controlled: inputValueProp,
    default: "",
    name: "ChipsField",
    state: "inputValue",
  });
  /** Message of the last rejected entry, shown until the text changes. */
  const [entryError, setEntryError] = useState<string>();
  /** Whether the suggestions are open. */
  const openRef = useRef(false);
  /** Suggestion highlighted by the user, which Enter chooses. */
  const highlightedRef = useRef(false);

  /** Text joining entries put back in the input. */
  const joiner = separators.find(Boolean) ?? ",";

  /**
   * Replaces the chips.
   *
   * @param event - The event that changed them.
   * @param next - The new chips.
   */
  const setValue = (event: SyntheticEvent, next: string[]) => {
    if (!controlled) setUncontrolledValue(next);
    onChange?.(event, next);
  };

  /**
   * Replaces the text in the input.
   *
   * @param event - The event that changed it.
   * @param next - The new text.
   * @param reason - Why it changed.
   */
  const setInputValue = (
    event: SyntheticEvent,
    next: string,
    reason: AutocompleteInputChangeReason
  ) => {
    if (next === inputValue) return;
    setInputValueState(next);
    onInputChange?.(event, next, reason);
  };

  /**
   * Adds entries as chips, after `normalize` and `validate`, and shows the
   * error of the first one rejected.
   *
   * @param event - The event adding them.
   * @param entries - The entries as typed.
   * @returns The rejected entries, trimmed, to put back in the input.
   */
  const addEntries = (event: SyntheticEvent, entries: string[]) => {
    /** The chips after adding. */
    const next = [...value];
    /** Entries not added. */
    const rejected: string[] = [];
    /** Error of the first rejected entry. */
    let message: string | undefined;
    for (const raw of entries) {
      /** The entry's chip text. */
      const entry = normalize(raw);
      if (!entry || (!allowDuplicates && next.includes(entry))) continue;
      if (maxChips !== undefined && next.length >= maxChips) {
        rejected.push(raw.trim());
        message ??= labels.maxChips;
        continue;
      }
      /** Whether `validate` accepts the entry, or its message. */
      const result = validate?.(entry) ?? true;
      if (result !== true) {
        rejected.push(raw.trim());
        message ??= result || labels.invalid;
        continue;
      }
      next.push(entry);
    }
    if (next.length !== value.length) setValue(event, next);
    setEntryError(message);
    return rejected;
  };

  /**
   * Adds every entry in some text as chips, leaving the rejected ones in the
   * input.
   *
   * @param event - The event adding them.
   * @param text - The text to add.
   */
  const addText = (event: SyntheticEvent, text: string) => {
    /** Entries not added. */
    const rejected = addEntries(event, splitEntries(text, separators));
    setInputValue(event, rejected.join(joiner), "reset");
  };

  /**
   * Adds the entries before a separator as the user types.
   *
   * @param event - The input event.
   * @param next - The new text.
   * @param reason - Why the text changed.
   */
  const handleInputChange = (
    event: SyntheticEvent,
    next: string,
    reason: AutocompleteInputChangeReason
  ) => {
    if (reason === "input" || reason === "clear") setEntryError(undefined);
    if (reason === "input") {
      // MUI doesn't report the highlight it drops when the options filter.
      highlightedRef.current = false;
      /** The text split at the separators; the last part is still typed. */
      const parts = splitEntries(next, separators);
      if (parts.length > 1) {
        /** The text after the last separator. */
        const rest = parts.pop();
        /** Entries not added. */
        const rejected = addEntries(event, parts);
        setInputValue(
          event,
          [...rejected, rest].filter(Boolean).join(joiner),
          reason
        );
        return;
      }
    }
    setInputValue(event, next, reason);
  };

  /**
   * Adds chosen suggestions through `addEntries`, and applies removals.
   *
   * @param event - The event that changed the chips.
   * @param next - The chips as the Autocomplete changed them.
   * @param reason - Why they changed.
   * @param details - The option added or removed.
   */
  const handleChange = (
    event: SyntheticEvent,
    next: string[],
    reason: AutocompleteChangeReason,
    details?: AutocompleteChangeDetails<string>
  ) => {
    if (reason === "removeOption" || reason === "clear") {
      setValue(event, next);
    } else if (details) {
      /** The entry, when `validate` or `maxChips` refused it. */
      const rejected = addEntries(event, [details.option]).join(joiner);
      // MUI has already cleared the input; a refused entry goes back in it.
      if (rejected) {
        setInputValueState(rejected);
        onInputChange?.(event, rejected, "reset");
      }
    }
  };

  /**
   * Adds the typed text on Enter, unless the user highlighted a suggestion.
   *
   * @param event - The key event, which `defaultMuiPrevented` keeps from the
   * Autocomplete.
   */
  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement> & { defaultMuiPrevented?: boolean }
  ) => {
    onKeyDown?.(event);
    if (
      event.key !== "Enter" ||
      event.nativeEvent.isComposing ||
      !(event.target instanceof HTMLInputElement) ||
      !inputValue.trim() ||
      (openRef.current && highlightedRef.current)
    ) {
      return;
    }
    event.preventDefault();
    event.defaultMuiPrevented = true;
    addText(event, inputValue);
  };

  /**
   * Adds the typed text when focus leaves the field.
   *
   * @param event - The blur event.
   */
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (
      addOnBlur &&
      event.target instanceof HTMLInputElement &&
      !event.currentTarget.contains(event.relatedTarget) &&
      inputValue.trim()
    ) {
      addText(event, inputValue);
    }
    onBlur?.(event);
  };

  /**
   * Adds every entry of pasted text that contains a separator.
   *
   * @param event - The paste event.
   */
  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    onPaste?.(event);
    /** The element pasted into. */
    const input = event.target;
    /** The pasted text. */
    const pasted = event.clipboardData.getData("text");
    if (
      event.defaultPrevented ||
      !(input instanceof HTMLInputElement) ||
      !separators.some((separator) => separator && pasted.includes(separator))
    ) {
      return;
    }
    event.preventDefault();
    /** Where the pasted text goes in the input. */
    const start = input.selectionStart ?? input.value.length;
    /** End of the text the paste replaces. */
    const end = input.selectionEnd ?? start;
    addText(
      event,
      input.value.slice(0, start) + pasted + input.value.slice(end)
    );
  };

  /** The consumer's `TextField` props. */
  const textFieldProps = slotProps?.textField;

  return (
    <ChipsFieldRoot<string, true, false, true>
      {...rootProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      clearText={labels.clear}
      disabled={disabled}
      filterSelectedOptions
      freeSolo
      fullWidth={fullWidth}
      inputValue={inputValue}
      multiple
      onBlur={handleBlur}
      onChange={handleChange}
      onClose={() => {
        openRef.current = false;
        highlightedRef.current = false;
      }}
      onHighlightChange={(_event, option) => {
        highlightedRef.current = option !== null;
      }}
      onInputChange={handleInputChange}
      onKeyDown={handleKeyDown}
      onOpen={() => {
        openRef.current = true;
      }}
      onPaste={handlePaste}
      options={options}
      renderInput={(params) => (
        <TextField
          {...textFieldProps}
          {...params}
          error={Boolean(entryError) || error || textFieldProps?.error}
          helperText={entryError ?? helperText ?? textFieldProps?.helperText}
          label={label ?? textFieldProps?.label}
          placeholder={placeholder ?? textFieldProps?.placeholder}
          slotProps={{
            ...textFieldProps?.slotProps,
            ...params.slotProps,
            /**
             * Adds the alert role while an entry is refused, then the
             * consumer's helper text props.
             *
             * @param helperOwnerState - The `TextField`'s owner state.
             * @returns The helper text's props.
             */
            formHelperText: (helperOwnerState) => ({
              ...(entryError ? { role: "alert" } : {}),
              ...(typeof textFieldProps?.slotProps?.formHelperText ===
              "function"
                ? textFieldProps.slotProps.formHelperText(helperOwnerState)
                : textFieldProps?.slotProps?.formHelperText),
            }),
            /**
             * Applies the consumer's props of the input element, then the
             * Autocomplete's.
             *
             * @param htmlInputOwnerState - The `TextField`'s owner state.
             * @returns The input element's props.
             */
            htmlInput: (htmlInputOwnerState) => ({
              ...(typeof textFieldProps?.slotProps?.htmlInput === "function"
                ? textFieldProps.slotProps.htmlInput(htmlInputOwnerState)
                : textFieldProps?.slotProps?.htmlInput),
              ...params.slotProps.htmlInput,
            }),
          }}
        />
      )}
      renderValue={(chips, getItemProps) =>
        chips.map((chip, index) => {
          /** Props that make the chip removable and keyboard-focusable. */
          const { key, ...itemProps } = getItemProps({ index });
          return (
            <ChipsFieldChip
              key={key}
              label={chip}
              size={size}
              {...itemProps}
              {...slotProps?.chip}
              className={[
                itemProps.className,
                classes.chip,
                slotProps?.chip?.className,
              ]
                .filter(Boolean)
                .join(" ")}
            />
          );
        })
      }
      size={size}
      value={value}
    />
  );
}
