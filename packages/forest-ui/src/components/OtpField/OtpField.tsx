"use client";

import FormHelperText, {
  formHelperTextClasses,
} from "@mui/material/FormHelperText";
import FormLabel, { formLabelClasses } from "@mui/material/FormLabel";
import { inputBaseClasses } from "@mui/material/InputBase";
import {
  styled,
  SxProps,
  Theme,
  useTheme,
  useThemeProps,
} from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import {
  ChangeEvent,
  ClipboardEvent,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  Ref,
  SyntheticEvent,
  useId,
  useRef,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import otpFieldClasses, {
  OtpFieldClasses,
  otpFieldName,
} from "./otpFieldClasses";

/**
 * Text read out by assistive technology for `OtpField`.
 */
export interface OtpFieldLabels {
  /** Accessible name of the group of boxes when there is no `label`. */
  group: string;
  /**
   * Accessible name of each box.
   *
   * @param index - The box's position, from 0.
   * @param length - The number of boxes.
   * @returns The name, e.g. "Character 1 of 6".
   */
  character: (index: number, length: number) => string;
}

/** Default text of `OtpField`. */
export const defaultOtpFieldLabels: OtpFieldLabels = {
  group: "One-time code",
  /**
   * Names a box by its position.
   *
   * @param index - The box's position, from 0.
   * @param length - The number of boxes.
   * @returns E.g. "Character 1 of 6".
   */
  character: (index, length) => `Character ${index + 1} of ${length}`,
};

/**
 * Props forwarded to the parts of `OtpField`.
 */
export interface OtpFieldSlotProps {
  /**
   * Props of every box, a MUI `TextField`, e.g. `size` or `sx`. `value`,
   * `onChange`, `id` and `inputRef` are managed by `OtpField`; `onFocus`,
   * `onKeyDown` and `onPaste` run before its own handling, which calling
   * `event.preventDefault()` skips.
   */
  input?: Partial<TextFieldProps>;
}

/**
 * OtpField props. Other props and the ref go to the root element, the group
 * holding the boxes.
 */
export interface OtpFieldProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue" | "children"
> {
  /**
   * The number of boxes, one character each.
   *
   * @defaultValue 6
   */
  length?: number;
  /**
   * The code, when controlled with `onChange`. Characters past `length` are
   * ignored. Passing the
   * prop at all, even as `undefined`, controls the field; leave it out to let
   * the field keep its own value, starting from `defaultValue`.
   */
  value?: string | undefined;
  /**
   * The starting code while uncontrolled.
   *
   * @defaultValue ""
   */
  defaultValue?: string;
  /**
   * Called when the code changes.
   *
   * @param event - The event that changed it: a change, paste or key down
   * event.
   * @param value - The new code. Boxes always fill from the first, so it holds
   * the filled boxes in order.
   */
  onChange?: (event: SyntheticEvent, value: string) => void;
  /**
   * Called, after `onChange`, when a change fills every box.
   *
   * @param value - The complete code.
   */
  onComplete?: (value: string) => void;
  /**
   * Whether a character may go in a box; others are ignored when typed or
   * pasted. Giving it also sets the boxes' `inputMode` to `text`, so phones
   * show a full keyboard.
   *
   * @param char - The character.
   * @param index - The box it would go in, from 0.
   * @returns Whether the character is allowed.
   * @defaultValue Digits only, with a numeric keyboard on phones.
   */
  validateChar?: (char: string, index: number) => boolean;
  /**
   * The boxes' input type; `password` masks the characters.
   *
   * @defaultValue "text"
   */
  type?: "text" | "password";
  /**
   * Focuses the first box on mount.
   *
   * @defaultValue false
   */
  autoFocus?: boolean;
  /**
   * Disables every box.
   *
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * Shows the label, boxes and helper text in the error state.
   *
   * @defaultValue false
   */
  error?: boolean;
  /** Text below the boxes, which describes each of them. */
  helperText?: ReactNode;
  /** Label above the boxes, which names the group. */
  label?: ReactNode;
  /**
   * Stretches the boxes, at equal widths, to fill the container.
   *
   * @defaultValue false
   */
  fullWidth?: boolean;
  /** Replaces the default text. */
  labels?: Partial<OtpFieldLabels>;
  /** Props forwarded to the parts of the component. */
  slotProps?: OtpFieldSlotProps;
  /** Classes added to the component's slots, next to their utility classes. */
  classes?: Partial<OtpFieldClasses>;
  /** Styles applied to the root element. */
  sx?: SxProps<Theme>;
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/**
 * Internal owner state for styled slots.
 */
interface OtpFieldOwnerState extends OtpFieldProps {
  /** The number of boxes, after the default. */
  length: number;
}

/**
 * The root element: a grid with a column per box, the label and helper text
 * spanning every column.
 */
const OtpFieldRoot = styled("div", {
  name: otpFieldName,
  slot: "root",
})<{ ownerState: OtpFieldOwnerState }>(({ ownerState, theme }) => ({
  display: ownerState.fullWidth ? "grid" : "inline-grid",
  gridTemplateColumns: `repeat(${ownerState.length}, ${
    ownerState.fullWidth ? "minmax(0, 1fr)" : theme.spacing(6)
  })`,
  columnGap: theme.spacing(1),
  rowGap: theme.spacing(0.5),
  [`& > .${formLabelClasses.root}, & > .${formHelperTextClasses.root}`]: {
    gridColumn: "1 / -1",
  },
}));

/**
 * A single-character box.
 */
const OtpFieldInput = styled(TextField, {
  name: otpFieldName,
  slot: "input",
})({
  [`& .${inputBaseClasses.input}`]: {
    textAlign: "center",
    paddingLeft: 0,
    paddingRight: 0,
  },
});

/**
 * The default `validateChar`: digits only.
 *
 * @param char - The character.
 * @returns Whether it is a digit.
 */
function isDigit(char: string): boolean {
  return /^[0-9]$/.test(char);
}

/**
 * A one-time-code input of `length` single-character boxes. Typing a
 * character moves to the next box; Backspace clears a box and moves back; the
 * arrow keys, Home and End move between boxes; pasting, autofill, or typing
 * several characters at once fills the boxes from the current one. The code
 * has no gaps: typing in a box past the first empty one fills the first empty
 * one, and clearing a box moves the later characters back.
 *
 * @param inProps - The component props.
 * @returns The one-time-code field.
 */
export default function OtpField(inProps: OtpFieldProps) {
  /** Props merged with theme default props for `ForestOtpField`. */
  const themedProps: OtpFieldProps = useThemeProps({
    props: inProps,
    name: otpFieldName,
  });
  /** Props of the parts; `rootProps` go to the root element. */
  const {
    length = 6,
    value: valueProp,
    defaultValue = "",
    onChange,
    onComplete,
    validateChar,
    type = "text",
    autoFocus,
    disabled,
    error,
    helperText,
    label,
    fullWidth,
    labels: labelsProp,
    slotProps,
    classes: classesProp,
    className,
    sx,
    ref,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(otpFieldClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultOtpFieldLabels, ...labelsProp };
  /** The active theme, for its text direction. */
  const theme = useTheme();
  /** The code, from `value` or the internal state. */
  /**
   * Whether `value` controls the field, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  /** The code, from `value` or the internal state. */
  const storedValue = controlled ? (valueProp ?? "") : uncontrolledValue;
  /** The code's characters, one per filled box. */
  const chars = Array.from(storedValue).slice(0, length);
  /** The input element of each box. */
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  /** Prefix of the ids linking the label and helper text to the boxes. */
  const id = useId();
  /** Id of the label. */
  const labelId = `${id}-label`;
  /** Id of the helper text. */
  const helperTextId = `${id}-helper-text`;
  /** Whether a character may go in a box. */
  const isAllowed = validateChar ?? isDigit;
  /** Props of every box. */
  const inputProps = slotProps?.input;
  /** The consumer's props of each box's input element. */
  const htmlInputProps = inputProps?.slotProps?.htmlInput;

  /** Styling state passed to the styled slots. */
  const ownerState: OtpFieldOwnerState = { ...themedProps, length, fullWidth };

  /**
   * Focuses a box and selects its character, so typing replaces it.
   *
   * @param index - The box, clamped to the existing ones.
   */
  const focusBox = (index: number) => {
    /** The box's input element. */
    const input = inputs.current[Math.max(0, Math.min(index, length - 1))];
    input?.focus();
    input?.select();
  };

  /**
   * Stores a new code and reports it.
   *
   * @param event - The event that changed it.
   * @param next - The new characters.
   */
  const commit = (event: SyntheticEvent, next: string[]) => {
    /** The new code. */
    const nextValue = next.join("");
    if (nextValue === chars.join("")) return;
    if (!controlled) setUncontrolledValue(nextValue);
    onChange?.(event, nextValue);
    if (next.length === length) onComplete?.(nextValue);
  };

  /**
   * Fills the boxes with the allowed characters of `text`, from `index` or
   * the first empty box if that comes first, and focuses the box after them.
   *
   * @param event - The event that entered the text.
   * @param index - The box the text was entered in.
   * @param text - The entered text.
   */
  const enter = (event: SyntheticEvent, index: number, text: string) => {
    /** The first box to fill. */
    const start = Math.min(index, chars.length);
    /** The characters with the text entered. */
    const next = [...chars];
    /** The box the next allowed character goes in. */
    let position = start;
    for (const char of text) {
      if (position >= length) break;
      if (!isAllowed(char, position)) continue;
      next[position] = char;
      position += 1;
    }
    if (position === start) return;
    commit(event, next);
    focusBox(position);
  };

  /**
   * Clears a box, moving the later characters back.
   *
   * @param event - The event that cleared it.
   * @param index - The box.
   */
  const remove = (event: SyntheticEvent, index: number) => {
    if (index >= chars.length) return;
    commit(event, chars.toSpliced(index, 1));
  };

  /**
   * Enters what was typed or autofilled in a box.
   *
   * @param index - The box.
   * @param event - The change event.
   */
  const handleChange = (
    index: number,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** The box's new content. */
    const raw = event.target.value;
    /** The box's character before the change. */
    const current = chars[index] ?? "";
    if (!raw) {
      remove(event, index);
      return;
    }
    // A key typed next to the box's character, rather than over it.
    if (current && Array.from(raw).length === 2) {
      if (raw.startsWith(current)) {
        enter(event, index, raw.slice(current.length));
        return;
      }
      if (raw.endsWith(current)) {
        enter(event, index, raw.slice(0, -current.length));
        return;
      }
    }
    enter(event, index, raw);
  };

  /**
   * Handles Backspace, Delete and moving between boxes.
   *
   * @param index - The box.
   * @param event - The key down event.
   */
  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    inputProps?.onKeyDown?.(event);
    if (event.defaultPrevented) return;
    /** The index step of the box to the right. */
    const step = theme.direction === "rtl" ? -1 : 1;
    switch (event.key) {
      case "Backspace":
        event.preventDefault();
        if (index < chars.length) {
          remove(event, index);
          focusBox(index - 1);
        } else if (chars.length > 0) {
          remove(event, chars.length - 1);
          focusBox(chars.length - 1);
        } else {
          focusBox(index - 1);
        }
        break;
      case "Delete":
        event.preventDefault();
        remove(event, index);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusBox(index - step);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusBox(index + step);
        break;
      case "Home":
        event.preventDefault();
        focusBox(0);
        break;
      case "End":
        event.preventDefault();
        focusBox(length - 1);
        break;
    }
  };

  /**
   * Fills the boxes with the pasted text.
   *
   * @param index - The box pasted in.
   * @param event - The paste event.
   */
  const handlePaste = (
    index: number,
    event: ClipboardEvent<HTMLDivElement>
  ) => {
    inputProps?.onPaste?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    enter(event, index, event.clipboardData.getData("text"));
  };

  /**
   * Selects a box's character when it gets focus, so typing replaces it.
   *
   * @param event - The focus event.
   */
  const handleFocus = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    inputProps?.onFocus?.(event);
    if (event.defaultPrevented) return;
    event.target.select();
  };

  return (
    <OtpFieldRoot
      // On the group, so the helper is read once rather than for every box.
      aria-describedby={helperText ? helperTextId : undefined}
      aria-label={label ? undefined : labels.group}
      aria-labelledby={label ? labelId : undefined}
      role="group"
      {...rootProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      ownerState={ownerState}
      ref={ref}
      sx={sx}
    >
      {label ? (
        <FormLabel disabled={disabled} error={error} id={labelId}>
          {label}
        </FormLabel>
      ) : null}
      {Array.from({ length }, (_, index) => (
        <OtpFieldInput
          {...inputProps}
          autoFocus={autoFocus && index === 0}
          className={[classes.input, inputProps?.className]
            .filter(Boolean)
            .join(" ")}
          disabled={disabled ?? inputProps?.disabled}
          error={error ?? inputProps?.error}
          id={`${id}-${index}`}
          inputRef={(element: HTMLInputElement | null) => {
            inputs.current[index] = element;
          }}
          key={index}
          onChange={(event) => handleChange(index, event)}
          onFocus={handleFocus}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          slotProps={{
            ...inputProps?.slotProps,
            /**
             * Names the box and asks for a one-time code, then applies the
             * consumer's props of the input element.
             *
             * @param htmlInputOwnerState - The `TextField`'s owner state.
             * @returns The input element's props.
             */
            htmlInput: (htmlInputOwnerState) => ({
              "aria-label": labels.character(index, length),
              autoComplete: index === 0 ? "one-time-code" : "off",
              inputMode: validateChar ? "text" : "numeric",
              ...(typeof htmlInputProps === "function"
                ? htmlInputProps(htmlInputOwnerState)
                : htmlInputProps),
            }),
          }}
          type={type}
          value={chars[index] ?? ""}
        />
      ))}
      {helperText ? (
        <FormHelperText
          disabled={disabled}
          error={error}
          id={helperTextId}
          role={error ? "alert" : undefined}
        >
          {helperText}
        </FormHelperText>
      ) : null}
    </OtpFieldRoot>
  );
}
