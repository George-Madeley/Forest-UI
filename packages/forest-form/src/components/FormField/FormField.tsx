"use client";

import InfoLabel, {
  infoLabelClasses,
  InfoLabelProps,
} from "@forest/ui/components/InfoLabel";
import visuallyHidden from "@forest/ui/styles/visuallyHidden";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { mergeClasses } from "@forest/ui/utils/classes";
import RestoreIcon from "@mui/icons-material/Restore";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import {
  keyframes,
  styled,
  SxProps,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import { useForkRef } from "@mui/material/utils";
import {
  ComponentProps,
  PropsWithChildren,
  ReactNode,
  Ref,
  useEffect,
  useRef,
  useState,
} from "react";

import FormGutter, { formGutterClasses, FormGutterProps } from "../FormGutter";
import FormHelperText, {
  FieldSeverity,
  FormHelperTextProps,
  severityClassKeys,
} from "../FormHelperText";
import formFieldClasses, {
  FormFieldClasses,
  formFieldName,
} from "./formFieldClasses";

/**
 * The ids of a field's parts, derived from its id.
 */
export interface FieldIds {
  /** The field's input, which the label names. */
  inputId: string;
  /** The `<label>`. */
  labelId: string;
  /** The helper text, which describes the input. */
  helperTextId: string;
  /**
   * The severity's name, hidden from sight, which describes the input before
   * the helper text so the severity isn't told by colour alone.
   */
  severityId: string;
}

/**
 * Derives the ids of a field's parts from the field's id.
 *
 * @param id - The field's id, on its root.
 * @returns The ids of its input, label, helper text and severity name.
 */
export function getFieldIds(id: string): FieldIds {
  return {
    inputId: `${id}-input`,
    labelId: `${id}-label`,
    helperTextId: `${id}-helper-text`,
    severityId: `${id}-severity`,
  };
}

/** The name screen readers hear for each severity, before the helper text. */
export const severityNames: Record<FieldSeverity, string> = {
  error: "Error",
  warning: "Warning",
  info: "Note",
  success: "Success",
};

/**
 * The ids that describe a field's input: its severity's name and its helper
 * text, when it has them.
 *
 * @param ids - The field's ids.
 * @param helperText - The field's helper text.
 * @param severity - The field's severity.
 * @returns The `aria-describedby` value, or `undefined` without helper text.
 */
export function getDescribedBy(
  ids: FieldIds,
  helperText: ReactNode,
  severity: FieldSeverity | undefined
): string | undefined {
  if (!hasHelperText(helperText)) return undefined;
  return severity ? `${ids.severityId} ${ids.helperTextId}` : ids.helperTextId;
}

/**
 * The event `revealField` sends, which the field with the id in its
 * `detail` answers.
 */
export const revealFieldEvent = "forest-form:reveal-field";

/**
 * Scrolls to a field, focuses its input and highlights it, as a URL hash of
 * its id does, e.g. from an error summary. Fields with `disableDeepLink`
 * ignore it.
 *
 * @param id - The field's id: by default its name with each `.` replaced
 * by `_` (`fieldId`).
 */
export function revealField(id: string) {
  window.dispatchEvent(new CustomEvent(revealFieldEvent, { detail: id }));
}

/**
 * Focuses a field's input: its checked or pressed option in a group, else its
 * first focusable element.
 *
 * @param root - The field's root element.
 * @returns Whether an element was focused.
 */
export function focusFieldInput(root: HTMLElement): boolean {
  /** Focusable elements inside the field's input. */
  const focusable = `.${formFieldClasses.input} :is(input:not([type="hidden"]), select, textarea, button, [tabindex]):not([disabled]):not([tabindex="-1"])`;
  /** The element to focus. */
  const target =
    root.querySelector<HTMLElement>(
      `${focusable}:is(:checked, [aria-checked="true"], [aria-pressed="true"])`
    ) ?? root.querySelector<HTMLElement>(focusable);
  target?.focus({ preventScroll: true });
  return !!target;
}

/**
 * How long a revealed field stays highlighted, in milliseconds.
 */
export const highlightDuration = 1600;

/**
 * Whether a field has a message to show under it.
 *
 * @param helperText - The field's helper text.
 * @returns False for `undefined`, `null`, `false` and `""`.
 */
export const hasHelperText = (helperText: ReactNode) =>
  helperText !== undefined &&
  helperText !== null &&
  helperText !== false &&
  helperText !== "";

/**
 * Props for the parts of a form field.
 */
export interface FormFieldSlotProps {
  /**
   * Props for the `InfoLabel`, such as its `variant`, `size` or `nested`.
   */
  infoLabel?: Partial<ExplicitOmit<InfoLabelProps, "info" | "label">>;
  /**
   * Props for the `<label>` inside the `InfoLabel`.
   */
  label?: ExplicitOmit<ComponentProps<"label">, "children" | "htmlFor" | "id">;
  /**
   * Props for the button that resets a changed value. Its name is "Reset"
   * and the field's label; pass `aria-label` to replace it, e.g. in
   * another language.
   */
  reset?: Partial<IconButtonProps>;
  /**
   * Props for the `FormGutter` around the field, with `showDirty`.
   */
  gutter?: Partial<
    ExplicitOmit<FormGutterProps, "active" | "position" | "severity">
  >;
  /**
   * Props for the `FormHelperText` under the field.
   */
  helperText?: Partial<
    ExplicitOmit<
      FormHelperTextProps,
      "children" | "contained" | "id" | "severity"
    >
  >;
}

/**
 * The layout props every form field takes, with or without react-hook-form.
 */
export interface FormFieldLayoutProps {
  /**
   * The field's label, shown by the `InfoLabel` beside the field, or by the
   * field itself with `hideInfo`.
   */
  label?: ReactNode;
  /**
   * The message behind the `InfoLabel`'s info button. Required, so a field
   * isn't left without one by mistake: pass `null` for no button.
   */
  info: ReactNode;
  /**
   * Hides the info: the info button and its message, with the `InfoLabel`
   * that holds them. The field shows `label` itself, e.g. as a
   * `TextField`'s floating label.
   * @default false
   */
  hideInfo?: boolean;
  /**
   * Lines the label and the info button up with the middle or the top of
   * the field. The helper text doesn't move them.
   * @default "center"
   */
  labelAlign?: "center" | "start";
  /**
   * The message under the field. A react-hook-form error replaces it.
   */
  helperText?: ReactNode;
  /**
   * Colours the field, its label and its helper text. A react-hook-form
   * error makes it `error`.
   */
  severity?: FieldSeverity;
  /**
   * Puts the field in a `FormGutter`, whose bar marks it while its value
   * differs from its default, or it has an error, in its severity's colour; a
   * changed field also gets a button beside the info button that resets it
   * (inside the form's `FormProvider`). Set it for every field with the theme's
   * `ForestFormField` default props.
   * @default false
   */
  showDirty?: boolean;
  /**
   * Leaves out the reset button of `showDirty`, keeping the bar.
   * @default false
   */
  hideReset?: boolean;
  /**
   * The side of the field the bar of `showDirty` is on.
   * @default "left"
   */
  gutterPosition?: "left" | "right";
  /**
   * Stops a URL hash of the field's id, or `revealField`, from scrolling
   * to the field, focusing it and highlighting it.
   * @default false
   */
  disableDeepLink?: boolean;
  /**
   * Props for the field's parts: the `InfoLabel`, the `<label>`, the reset
   * button, the `FormGutter` and the `FormHelperText`.
   */
  slotProps?: FormFieldSlotProps;
}

/**
 * Form field props.
 */
export interface FormFieldProps extends FormFieldLayoutProps {
  /**
   * The field's id, on the root. Its parts' ids derive from it
   * ({@link getFieldIds}).
   */
  id: string;
  /**
   * Shows the label in the disabled colour.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indents the helper text to line up with an outlined or filled field's
   * text.
   * @default false
   */
  containedHelperText?: boolean;
  /**
   * The field is a group of inputs, such as a code's boxes: the label is a
   * `<span>` that names the group through `aria-labelledby` and
   * `ids.labelId`, not a `<label>` for one input.
   * @default false
   */
  group?: boolean;
  /**
   * Whether the value differs from its default. With `showDirty`, marks
   * the field.
   * @default false
   */
  dirty?: boolean;
  /**
   * Resets the value. With `showDirty`, a changed field shows a button
   * that calls it.
   */
  onReset?: () => void;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<FormFieldClasses>;
  /**
   * Class added to the root.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The state the root's styles depend on.
 */
interface FormFieldOwnerState {
  /** How the label and info button line up with the field. */
  labelAlign: NonNullable<FormFieldLayoutProps["labelAlign"]>;
  /** Whether the `InfoLabel` shows a label. */
  hasLabel: boolean;
  /** Whether the reset button sits beside the input, without an `InfoLabel`. */
  inlineReset: boolean;
}

/**
 * A highlight that fades out from around the field.
 */
const highlightPulse = keyframes({
  from: {
    backgroundColor: "var(--ForestFormField-highlightBackground)",
    boxShadow: "0 0 0 8px var(--ForestFormField-highlightBackground)",
  },
  to: {
    backgroundColor: "transparent",
    boxShadow: "0 0 0 8px transparent",
  },
});

/**
 * Selects the field's `InfoLabel` root in the given sizes, in the alert
 * variant's stack too.
 *
 * @param sizes - The `InfoLabel` sizes to select.
 * @returns The selector.
 */
const infoLabelSelector = (sizes: ("medium" | "small")[]) =>
  ["& > ", `& > .${formGutterClasses.root} > .${formGutterClasses.content} > `]
    .flatMap((parent) =>
      sizes.flatMap((size) => [
        `${parent}.${infoLabelClasses.root}.${infoLabelClasses[size]}`,
        `${parent}.${infoLabelClasses.stack} > .${infoLabelClasses.root}.${infoLabelClasses[size]}`,
      ])
    )
    .join(", ");

/**
 * Themed root element of the `FormField` component. Colours the field, its
 * labels and its helper text with the severity's palette colour.
 *
 * Where the label sits beside the field, the `InfoLabel` becomes a grid with
 * the helper text in a row of its own, so it doesn't move the label and the
 * info button when it appears.
 */
const FormFieldRoot = styled("div", {
  name: formFieldName,
  slot: "root",
})<{ ownerState: FormFieldOwnerState }>(({ theme, ownerState }) => ({
  "--ForestFormField-highlight": (theme.vars ?? theme).palette.primary.main,
  "--ForestFormField-highlightBackground": theme.alpha(
    (theme.vars ?? theme).palette.primary.main,
    0.2
  ),
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
  [`&.${formFieldClasses.highlighted}`]: {
    animation: `${highlightPulse} ${highlightDuration}ms ease-out`,
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      outline: "2px solid var(--ForestFormField-highlight)",
      outlineOffset: 4,
    },
  },
  ...(ownerState.inlineReset && {
    [`& .${formFieldClasses.input}`]: {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(1),
    },
  }),
  [infoLabelSelector(ownerState.hasLabel ? ["medium"] : ["medium", "small"])]: {
    display: "grid",
    gridTemplateColumns: ownerState.hasLabel
      ? "25% minmax(0, 1fr) auto"
      : "minmax(0, 1fr) auto",
    gridTemplateAreas: ownerState.hasLabel
      ? `"label field info" ". helper ."`
      : `"field info" "helper ."`,
    rowGap: 0,
    alignItems: ownerState.labelAlign,
    [`& > .${infoLabelClasses.label}`]: {
      gridArea: "label",
      width: "auto",
      maxWidth: "none",
    },
    [`& > .${infoLabelClasses.child}`]: { display: "contents" },
    [`& > .${infoLabelClasses.child} > .${formFieldClasses.input}`]: {
      gridArea: "field",
      minWidth: 0,
    },
    [`& > .${infoLabelClasses.child} > .${formFieldClasses.helperText}`]: {
      gridArea: "helper",
      alignSelf: "start",
    },
  },
  ...Object.fromEntries(
    Object.entries(severityClassKeys).map(([severity, classKey]) => {
      /** The severity's colour. */
      const color = (theme.vars ?? theme).palette[severity as FieldSeverity]
        .main;
      return [
        `&.${formFieldClasses[classKey]}`,
        {
          "--ForestFormField-highlight": color,
          "--ForestFormField-highlightBackground": theme.alpha(color, 0.2),
          [`& .${infoLabelClasses.label}, & .MuiInputLabel-root, & .MuiFormControlLabel-label`]:
            { color },
          "& .MuiOutlinedInput-notchedOutline": { borderColor: color },
          "& .MuiInput-underline:before, & .MuiInput-underline:after, & .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after":
            { borderBottomColor: color },
        },
      ];
    })
  ),
}));

/**
 * Wraps the field's input, so it takes one place in the layout.
 */
const FormFieldInput = styled("div", {
  name: formFieldName,
  slot: "input",
})({});

/**
 * Keeps the reset button's place, so the field doesn't move when it shows.
 */
const FormFieldResetSlot = styled("span", {
  name: formFieldName,
  slot: "resetSlot",
})({ flex: "none", width: 40, display: "flex" });

/**
 * Holds the input beside the marker and the reset button, in the space they
 * leave.
 */
const FormFieldControl = styled("div", {
  name: formFieldName,
  slot: "control",
})({ flex: 1, minWidth: 0 });

/** Text read by screen readers only: the reset button's and severity's names. */
const FormFieldHiddenText = styled("span")(visuallyHidden);

/**
 * The `<label>` that names the field's input.
 */
const FormFieldLabel = styled("label", {
  name: formFieldName,
  slot: "label",
})({ cursor: "inherit" });

/**
 * The layout of a form field without react-hook-form: an `InfoLabel` with a
 * `<label>` for the input, the field, and a `FormHelperText` under it, all in
 * the colour of `severity`. `FormController` and the `Form*` fields render one.
 *
 * The field must use the ids from {@link getFieldIds}: `inputId` on its
 * input, and `helperTextId` in its `aria-describedby`.
 */
function FormField(inProps: PropsWithChildren<FormFieldProps>) {
  /** Props merged with theme default props for `formFieldName`. */
  const themedProps = useThemeProps({ props: inProps, name: formFieldName });
  /** The layout props. */
  const {
    children,
    classes: classesProp,
    className,
    containedHelperText = false,
    group = false,
    disabled = false,
    hideInfo = false,
    helperText,
    id,
    info,
    label,
    labelAlign = "center",
    dirty = false,
    disableDeepLink = false,
    gutterPosition = "left",
    hideReset = false,
    onReset,
    ref: refProp,
    severity,
    showDirty = false,
    slotProps,
    sx,
  } = themedProps;
  /** The root element. */
  const rootRef = useRef<HTMLDivElement>(null);
  /** The root ref, forked to the consumer's. */
  const ref = useForkRef(rootRef, refProp);
  /** Whether a deep link highlights the field. */
  const [highlighted, setHighlighted] = useState(false);
  /** Whether the field shows its changed state. */
  const marked = showDirty && dirty;
  /** Whether the field has a reset button's place. */
  const showReset = showDirty && !hideReset;

  useEffect(() => {
    if (disableDeepLink) return;
    /** Ends the highlight. */
    let timer: ReturnType<typeof setTimeout> | undefined;
    /** Scrolls to the field, focuses its input and highlights it. */
    const reveal = () => {
      /** The root. */
      const root = rootRef.current;
      if (!root) return;
      root.scrollIntoView?.({
        block: "center",
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")
          .matches
          ? "auto"
          : "smooth",
      });
      focusFieldInput(root);
      setHighlighted(false);
      requestAnimationFrame(() => setHighlighted(true));
      clearTimeout(timer);
      timer = setTimeout(() => setHighlighted(false), highlightDuration);
    };
    /** Reveals the field when the URL hash is its id. */
    const onHashChange = () => {
      if (decodeURIComponent(window.location.hash.slice(1)) === id) reveal();
    };
    /**
     * Reveals the field when `revealField` names it.
     *
     * @param event - The event, with the field's id as its `detail`.
     */
    const onReveal = (event: Event) => {
      if (event instanceof CustomEvent && event.detail === id) reveal();
    };
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(revealFieldEvent, onReveal);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(revealFieldEvent, onReveal);
    };
  }, [disableDeepLink, id]);
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(formFieldClasses, classesProp);
  /** The ids of the field's parts. */
  const { inputId, labelId, helperTextId, severityId } = getFieldIds(id);
  /** The id of the reset button's text. */
  const resetTextId = `${id}-reset`;

  /** The reset button's place, and the button while the field changed. */
  const reset = showReset && (
    <FormFieldResetSlot className={classes.resetSlot}>
      {marked && onReset && (
        <IconButton
          aria-labelledby={
            slotProps?.reset?.["aria-label"]
              ? undefined
              : hideInfo || label === undefined
                ? resetTextId
                : `${resetTextId} ${labelId}`
          }
          disabled={disabled}
          onClick={onReset}
          size="small"
          {...slotProps?.reset}
          className={[classes.reset, slotProps?.reset?.className]
            .filter(Boolean)
            .join(" ")}
        >
          <RestoreIcon fontSize="small" />
          {!slotProps?.reset?.["aria-label"] && (
            <FormFieldHiddenText id={resetTextId}>Reset</FormFieldHiddenText>
          )}
        </IconButton>
      )}
    </FormFieldResetSlot>
  );

  /** The field and its helper text. */
  const field = (
    <>
      <FormFieldInput className={classes.input}>
        {hideInfo && reset ? (
          <>
            <FormFieldControl className={classes.control}>
              {children}
            </FormFieldControl>
            {reset}
          </>
        ) : (
          children
        )}
      </FormFieldInput>
      {hasHelperText(helperText) && (
        <FormHelperText
          {...slotProps?.helperText}
          className={[classes.helperText, slotProps?.helperText?.className]
            .filter(Boolean)
            .join(" ")}
          contained={containedHelperText}
          id={helperTextId}
          severity={severity}
        >
          {helperText}
        </FormHelperText>
      )}
      {hasHelperText(helperText) && severity && (
        <FormFieldHiddenText id={severityId}>
          {severityNames[severity]}
        </FormFieldHiddenText>
      )}
    </>
  );

  /** The `InfoLabel` around the field, or the field alone. */
  const content = hideInfo ? (
    field
  ) : (
    <InfoLabel
      disabled={disabled}
      {...slotProps?.infoLabel}
      actions={
        reset || slotProps?.infoLabel?.actions ? (
          <>
            {slotProps?.infoLabel?.actions}
            {reset}
          </>
        ) : undefined
      }
      info={info}
      label={
        label !== undefined && (
          <FormFieldLabel
            {...slotProps?.label}
            as={group ? "span" : undefined}
            className={[classes.label, slotProps?.label?.className]
              .filter(Boolean)
              .join(" ")}
            htmlFor={group ? undefined : inputId}
            id={labelId}
          >
            {label}
          </FormFieldLabel>
        )
      }
      severity={severity ?? slotProps?.infoLabel?.severity}
    >
      {field}
    </InfoLabel>
  );

  return (
    <FormFieldRoot
      className={[
        classes.root,
        severity && classes[severityClassKeys[severity]],
        marked && classes.dirty,
        highlighted && classes.highlighted,
        labelAlign === "start"
          ? classes.labelAlignStart
          : classes.labelAlignCenter,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      id={id}
      ownerState={{
        labelAlign,
        hasLabel: label !== undefined,
        inlineReset: hideInfo && showReset,
      }}
      ref={ref}
      sx={sx}
    >
      {showDirty ? (
        <FormGutter
          {...slotProps?.gutter}
          active={marked || severity === "error"}
          className={[classes.gutter, slotProps?.gutter?.className]
            .filter(Boolean)
            .join(" ")}
          position={gutterPosition}
          severity={severity}
        >
          {content}
        </FormGutter>
      ) : (
        content
      )}
    </FormFieldRoot>
  );
}

export default FormField;
