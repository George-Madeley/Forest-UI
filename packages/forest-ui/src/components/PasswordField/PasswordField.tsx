"use client";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { orange, red } from "@mui/material/colors";
import FormHelperText from "@mui/material/FormHelperText";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { useForkRef } from "@mui/material/utils";
import {
  ChangeEvent,
  ReactNode,
  Ref,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import passwordFieldClasses, {
  PasswordFieldClasses,
  passwordFieldName,
} from "./passwordFieldClasses";

/**
 * A password's strength, from 0 (weakest) to 4 (strongest), as `zxcvbn`
 * scores it.
 */
export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

/**
 * Estimates a password's strength with `zxcvbn`, which is only loaded the
 * first time this is called. The default `estimateStrength` of
 * `PasswordField`.
 *
 * @param password - The password to rate.
 * @returns The password's strength.
 */
export async function estimatePasswordStrength(
  password: string
): Promise<PasswordStrength> {
  /** The `zxcvbn` module, loaded on demand: it is about 800 KB. */
  const { default: zxcvbn } = await import("zxcvbn");
  return zxcvbn(password).score;
}

/**
 * Password field props.
 *
 * Extends {@link TextFieldProps} with password-specific behaviour: visibility
 * toggling and strength estimation.
 */
export interface PasswordFieldProps extends Omit<
  TextFieldProps,
  "classes" | "ref"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<PasswordFieldClasses>;
  /**
   * Show the password strength segments below the field. Useful for new
   * passwords. Strength is only estimated while this is set.
   * @default false
   */
  showStrength?: boolean;
  /**
   * Rates the password for the strength segments, from 0 to 4, at once or
   * asynchronously. Replace it to use a lighter estimator, or a server's
   * password policy; the default never loads then. A new function each
   * render doesn't re-rate the password. When it fails, the error is logged
   * and the meter reads "Unavailable".
   * @default estimatePasswordStrength, which loads `zxcvbn` on first use
   */
  estimateStrength?: (
    password: string
  ) => PasswordStrength | Promise<PasswordStrength>;
  /**
   * The initial visibility of the password. If true, the password is
   * rendered as plain text on first render.
   * @default false
   */
  initialVisibility?: boolean;
  /**
   * Called whenever the password visibility is toggled.
   * @param visibility - The new visibility of the password field.
   */
  onVisibilityChange?: (visibility: boolean) => void;
  /**
   * Helper text to render underneath the field (and strength segments, if
   * shown). Rendered as a `<span>` rather than the default `TextField`
   * `<p>` to avoid invalid DOM nesting when combined with the strength
   * segments. The input's `aria-describedby` points at it, using an id
   * derived from `id`, or a generated one.
   */
  helperText?: ReactNode;
  /**
   * Ref to the `<input>`, as `inputRef` is. Both can be given.
   */
  ref?: Ref<HTMLInputElement>;
  /**
   * The browser's autofill hint. Use `"current-password"` on sign-in forms.
   * @default "new-password"
   */
  autoComplete?: string;
}

/**
 * Internal owner state used to drive styling decisions across all
 * `PasswordField` slots.
 */
interface PasswordFieldOwnerState extends PasswordFieldProps {
  /**
   * Current strength score (0-4) of the field's value.
   */
  passwordStrength: PasswordStrength | null;
  /**
   * Whether the password is currently rendered as plain text.
   */
  showPassword: boolean;
}

/**
 * Root container for the `PasswordField` component. Hosts the `TextField`,
 * strength segments, and helper text as sibling elements (in that order) to
 * avoid nesting block-level elements inside the native `<p>` helper text.
 */
const PasswordFieldRoot = styled("div", {
  name: passwordFieldName,
  slot: "root",
})<{ ownerState: PasswordFieldOwnerState }>(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
}));

/**
 * Themed wrapper around MUI's `TextField`, used as the primary password
 * input for the `PasswordField` component.
 */
const PasswordFieldInput = styled(TextField, {
  name: passwordFieldName,
  slot: "input",
})(({ theme }) => ({
  width: "100%",
  "& *:-webkit-autofill": {
    WebkitBoxShadow: `0 0 0 1000px ${(theme.vars ?? theme).palette.primary.dark} inset !important`,
    color: `${(theme.vars ?? theme).palette.primary.contrastText} !important`,
  },
  // This prevents Microsoft Edge from adding their own password
  // visibility toggle.
  "& *::-ms-reveal": {
    display: "none !important",
  },
  "& *::-ms-clear": {
    display: "none !important",
  },
}));

/** Each score's name, read out by screen readers. */
const strengthTexts = ["Very weak", "Weak", "Fair", "Good", "Strong"] as const;

/**
 * Container for the password strength segments, rendered as a `<div>` grid
 * of equally-sized bars underneath the input, with the `meter` role.
 */
const PasswordFieldStrength = styled("div", {
  name: passwordFieldName,
  slot: "strength",
})<{ ownerState: PasswordFieldOwnerState }>(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(5, 1fr)",
  width: "100%",
  marginTop: "8px",
}));

/**
 * A single strength segment bar. Colour is resolved from the current
 * strength score relative to the segment's threshold `value`.
 */
const PasswordFieldSegment = styled("div", {
  name: passwordFieldName,
  slot: "segment",
  /**
   * Keeps the segment threshold `value` and `ownerState` off the DOM element.
   * Setting this replaces MUI's default, which drops `ownerState`.
   *
   * @param prop - Prop name being forwarded.
   * @returns `false` for `value` and `ownerState`, `true` otherwise.
   */
  shouldForwardProp: (prop) => prop !== "value" && prop !== "ownerState",
})<{ ownerState: PasswordFieldOwnerState; value: PasswordStrength }>(({
  theme,
  ownerState,
  value,
}) => {
  /** Segment colour; stays the divider colour until the score reaches this segment. */
  let backgroundColor = (theme.vars ?? theme).palette.divider;
  if (
    ownerState.passwordStrength !== null &&
    ownerState.passwordStrength >= value
  ) {
    switch (ownerState.passwordStrength) {
      case 0:
        backgroundColor = red[800];
        break;
      case 1:
        backgroundColor = (theme.vars ?? theme).palette.error.main;
        break;
      case 2:
        backgroundColor = orange[800];
        break;
      case 3:
        backgroundColor = (theme.vars ?? theme).palette.warning.main;
        break;
      case 4:
        backgroundColor = (theme.vars ?? theme).palette.success.main;
        break;
    }
  }

  return {
    marginLeft: "2px",
    marginRight: "2px",
    borderRadius: "1000000px",
    height: "6px",
    backgroundColor,
  };
});

/**
 * Password field component which provides a visibility toggle and password
 * strength rating, built on top of MUI's `TextField`.
 */
export function PasswordField(inProps: PasswordFieldProps) {
  /** Props merged with theme default props for `passwordFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: passwordFieldName,
  });

  /** PasswordField-only props; `textFieldProps` is forwarded to the `TextField`. */
  const {
    showStrength,
    estimateStrength = estimatePasswordStrength,
    helperText,
    initialVisibility,
    onVisibilityChange,
    id,
    ref,
    inputRef,
    autoComplete = "new-password",
    classes: classesProp,
    ...textFieldProps
  } = themedProps;
  /** The input's ref, given as `ref` or `inputRef`. */
  const handleInputRef = useForkRef(ref, inputRef);
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(passwordFieldClasses, classesProp);

  /**
   * Toggles the password visibility. When `true`, the field renders its
   * value as plain text.
   */
  const [showPassword, setShowPassword] = useState<boolean>(
    initialVisibility ?? false
  );

  /** The text typed, followed while the field is uncontrolled. */
  const [typed, setTyped] = useState(String(textFieldProps.defaultValue ?? ""));
  /** The field's value, controlled or typed. */
  const password =
    textFieldProps.value === undefined
      ? typed
      : String(textFieldProps.value ?? "");
  /** The last estimate, with the password it rates; `null` when it failed. */
  const [estimate, setEstimate] = useState<{
    password: string;
    score: PasswordStrength | null;
  } | null>(null);
  /** The latest estimator, so an inline one doesn't re-run the estimate. */
  const estimateRef = useRef(estimateStrength);
  useEffect(() => {
    estimateRef.current = estimateStrength;
  });
  /** The strength of the current value, once estimated. */
  const passwordStrength =
    showStrength && password && estimate?.password === password
      ? estimate.score
      : null;

  useEffect(() => {
    if (!showStrength || !password) return;
    /** Whether a newer value has replaced this one. */
    let stale = false;
    Promise.resolve(estimateRef.current(password)).then(
      (score) => {
        if (!stale) setEstimate({ password, score });
      },
      (error: unknown) => {
        console.error("PasswordField: estimateStrength failed", error);
        if (!stale) setEstimate({ password, score: null });
      }
    );
    return () => {
      stale = true;
    };
  }, [showStrength, password]);

  /** Styling state passed to the styled slots. */
  const ownerState: PasswordFieldOwnerState = {
    ...themedProps,
    passwordStrength,
    showPassword,
  };

  /**
   * Follows the typed value and forwards the event to the consumer's
   * `onChange` handler, if any.
   * @param event - The change event from the underlying input.
   */
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setTyped(event.target.value);
    themedProps.onChange?.(event);
  };

  /**
   * Toggles the password visibility state and notifies
   * `onVisibilityChange`, if provided.
   */
  const handleVisibilityChange = () => {
    /** The visibility after this click. */
    const next = !showPassword;
    setShowPassword(next);
    onVisibilityChange?.(next);
  };

  /** Generated id, used when the consumer passes none. */
  const generatedId = useId();
  /** The input's id. */
  const fieldId = id ?? generatedId;

  /**
   * The `id` applied to the helper text element, used to associate it
   * with the input via `aria-describedby`.
   */
  const helperTextId = helperText ? `${fieldId}-helper-text` : undefined;

  /** Class of the filled segments, by score; score 0 has none. */
  const scoreClass =
    passwordStrength === null
      ? ""
      : [
          "",
          classes.colorError_,
          classes.colorWarning,
          classes.colorSuccess,
          classes.colorSuccess_,
        ][passwordStrength];

  /** The strength read out by screen readers. */
  const strengthText = !password
    ? "No password"
    : estimate?.password !== password
      ? "Checking"
      : passwordStrength === null
        ? "Unavailable"
        : strengthTexts[passwordStrength];

  /** The consumer's `htmlInput` slot props, when given as an object. */
  const htmlInputProps =
    typeof textFieldProps.slotProps?.htmlInput === "object"
      ? textFieldProps.slotProps.htmlInput
      : undefined;

  return (
    <PasswordFieldRoot
      className={[classes.root, themedProps.disabled ? classes.disabled : ""]
        .filter(Boolean)
        .join(" ")}
      ownerState={ownerState}
    >
      <PasswordFieldInput
        {...textFieldProps}
        autoComplete={autoComplete}
        className={classes.input}
        id={fieldId}
        inputRef={handleInputRef}
        onChange={handleChange}
        slotProps={{
          ...textFieldProps.slotProps,
          htmlInput: {
            ...htmlInputProps,
            "aria-describedby":
              [htmlInputProps?.["aria-describedby"], helperTextId]
                .filter(Boolean)
                .join(" ") || undefined,
          },
          input: {
            role: "presentation",
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  edge="end"
                  onClick={handleVisibilityChange}
                >
                  {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                </IconButton>
              </InputAdornment>
            ),
          },
          formHelperText: {
            // Suppressed: helper text is rendered separately below to
            // avoid nesting the strength segments inside a native <p>.
            sx: { display: "none" },
          },
        }}
        type={showPassword ? "text" : "password"}
      />
      {showStrength && (
        <PasswordFieldStrength
          aria-label="Password strength"
          aria-valuemax={4}
          aria-valuemin={0}
          aria-valuenow={passwordStrength ?? 0}
          aria-valuetext={strengthText}
          className={classes.strength}
          ownerState={ownerState}
          role="meter"
        >
          {([0, 1, 2, 3, 4] as const).map((value) => (
            <PasswordFieldSegment
              className={[
                classes.segment,
                passwordStrength !== null && passwordStrength >= value
                  ? scoreClass
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={value}
              ownerState={ownerState}
              value={value}
            />
          ))}
        </PasswordFieldStrength>
      )}
      {helperText && (
        <FormHelperText
          className={[
            classes.helperText,
            themedProps.error ? classes.colorError : "",
          ].join(" ")}
          error={themedProps.error}
          id={helperTextId}
        >
          {helperText}
        </FormHelperText>
      )}
    </PasswordFieldRoot>
  );
}

export default PasswordField;
