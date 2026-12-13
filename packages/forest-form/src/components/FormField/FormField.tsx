"use client";

import InfoLabel, {
  infoLabelClasses,
  InfoLabelProps,
} from "@forest/ui/components/InfoLabel";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { mergeClasses } from "@forest/ui/utils/classes";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ComponentProps, PropsWithChildren, ReactNode, Ref } from "react";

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
}

/**
 * Derives the ids of a field's parts from the field's id.
 *
 * @param id - The field's id, on its root.
 * @returns The ids of its input, label and helper text.
 */
export function getFieldIds(id: string): FieldIds {
  return {
    inputId: `${id}-input`,
    labelId: `${id}-label`,
    helperTextId: `${id}-helper-text`,
  };
}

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
   * field itself with `disableLabel`.
   */
  label?: ReactNode;
  /**
   * The message behind the `InfoLabel`'s info button. Required, so a field
   * isn't left without one by mistake: pass `null` for no button.
   */
  info: ReactNode;
  /**
   * Leaves out the `InfoLabel`: the field shows `label` itself, e.g. as a
   * `TextField`'s floating label.
   * @default false
   */
  disableLabel?: boolean;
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
   * Props for the field's parts: the `InfoLabel`, the `<label>` and the
   * `FormHelperText`.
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
}

/**
 * Selects the field's `InfoLabel` root in the given sizes, in the alert
 * variant's stack too.
 *
 * @param sizes - The `InfoLabel` sizes to select.
 * @returns The selector.
 */
const infoLabelSelector = (sizes: ("medium" | "small")[]) =>
  sizes
    .flatMap((size) => [
      `& > .${infoLabelClasses.root}.${infoLabelClasses[size]}`,
      `& > .${infoLabelClasses.stack} > .${infoLabelClasses.root}.${infoLabelClasses[size]}`,
    ])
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
 * The `<label>` that names the field's input.
 */
const FormFieldLabel = styled("label", {
  name: formFieldName,
  slot: "label",
})({ cursor: "inherit" });

/**
 * The layout of a form field without react-hook-form: an `InfoLabel` with a
 * `<label>` for the input, the field, and a `FormHelperText` under it, all in
 * the colour of `severity`. `Controller` and the `Form*` fields render one.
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
    disableLabel = false,
    helperText,
    id,
    info,
    label,
    labelAlign = "center",
    ref,
    severity,
    slotProps,
    sx,
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(formFieldClasses, classesProp);
  /** The ids of the field's parts. */
  const { inputId, labelId, helperTextId } = getFieldIds(id);

  /** The field and its helper text. */
  const field = (
    <>
      <FormFieldInput className={classes.input}>{children}</FormFieldInput>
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
    </>
  );

  return (
    <FormFieldRoot
      className={[
        classes.root,
        severity && classes[severityClassKeys[severity]],
        labelAlign === "start"
          ? classes.labelAlignStart
          : classes.labelAlignCenter,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      id={id}
      ownerState={{ labelAlign, hasLabel: label !== undefined }}
      ref={ref}
      sx={sx}
    >
      {disableLabel ? (
        field
      ) : (
        <InfoLabel
          disabled={disabled}
          {...slotProps?.infoLabel}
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
      )}
    </FormFieldRoot>
  );
}

export default FormField;
