"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import FormLabel from "@mui/material/FormLabel";
import Rating, { RatingProps } from "@mui/material/Rating";
import { styled, useThemeProps } from "@mui/material/styles";
import { ReactNode, SyntheticEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FieldBindingArgs,
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formRatingClasses, { formRatingName } from "./formRatingClasses";

/**
 * The `Rating` props a `FormRating` passes on.
 */
export type FormRatingInputProps = ExplicitOmit<
  RatingProps,
  | "classes"
  | "className"
  | "defaultValue"
  | "disabled"
  | "id"
  | "name"
  | "onChange"
  | "ref"
  | "slotProps"
  | "sx"
  | "value"
>;

/**
 * Props for the parts of a `FormRating`: the `Rating`'s slots, and the
 * field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormRatingSlotProps = NonNullable<RatingProps["slotProps"]> &
  FormFieldSlotProps;

/**
 * What `renderRating` renders.
 */
export interface FormRatingRenderProps extends FormRatingInputProps {
  /** The rating, under `disableController`. */
  value?: number | null;
  /** Called with the new rating, or `null` when it's cleared. */
  onChange?: (event: SyntheticEvent, value: number | null) => void;
  /** Props for the `Rating`'s slots. */
  slotProps?: RatingProps["slotProps"];
  /** The field's label, shown above the input with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` above the input, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The field's name, under `disableController`. */
  name?: string;
}

/**
 * FormRating props. Other props go to the input.
 */
export interface FormRatingProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormRatingInputProps {
  /**
   * The rating, under `disableController`. Otherwise react-hook-form's
   * value is shown.
   */
  value?: number | null;
  /**
   * Called with the new rating, or `null` when it's cleared, after
   * react-hook-form's `onChange`.
   */
  onChange?: (event: SyntheticEvent, value: number | null) => void;
  /**
   * Props for the `Rating`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormRatingSlotProps;
}

/**
 * Themed root element of the `FormRating` component.
 */
const FormRatingRoot = styled(FormField, {
  name: formRatingName,
  slot: "root",
})({});

/**
 * Renders a `Rating` for a `Form*` field, with the field's ids and
 * binding. The field's label names the group of stars.
 *
 * @param args - The field's render arguments.
 * @param props - The rating's props.
 * @returns The rating.
 */
export function renderRating<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(args: FieldBindingArgs<TFieldValues, TName>, props: FormRatingRenderProps) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, disabled, severity } = args;
  /** The rating's own props. */
  const {
    hideInfo,
    label,
    name,
    onBlur,
    onChange,
    readOnly,
    value,
    ...ratingProps
  } = props;

  return (
    <>
      {hideInfo && <FormLabel id={ids.labelId}>{label}</FormLabel>}
      <Rating
        {...ratingProps}
        aria-describedby={describedBy}
        aria-invalid={(!readOnly && severity === "error") || undefined}
        aria-labelledby={ids.labelId}
        disabled={disabled}
        id={ids.inputId}
        name={field?.name ?? name ?? ids.inputId}
        onBlur={(event) => {
          field?.onBlur();
          onBlur?.(event);
        }}
        onChange={(event, next) => {
          field?.onChange(next);
          onChange?.(event, next);
        }}
        readOnly={readOnly}
        ref={focusFirstInput(field?.ref)}
        role={readOnly ? undefined : "radiogroup"}
        value={(field ? field.value : value) ?? null}
      />
    </>
  );
}

/**
 * MUI's `Rating`, bound to a react-hook-form field holding a number or
 * `null`, in an `InfoLabel` with a helper text under it. The label names
 * the group of stars, and focusing the field focuses the checked radio,
 * as Tab does.
 *
 * @example
 * ```tsx
 * <FormRating control={control} info={null} label="Signal" name="signal" />
 * ```
 */
function FormRating<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormRatingProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formRatingName`. */
  const themedProps = useThemeProps({ props: inProps, name: formRatingName });
  /** The field's layout and binding props; the rest go to the input. */
  const {
    classes,
    className,
    control,
    defaultValue,
    disableController,
    disableDeepLink,
    disabled,
    hideInfo,
    exact,
    gutterPosition,
    helperText,
    hideReset,
    strictFields,
    id,
    info,
    label,
    labelAlign,
    name,
    onBlur,
    onChange,
    ref,
    rules,
    severity,
    shouldUnregister,
    showDirty,
    slotProps = {},
    sx,
    value,
    ...inputProps
  } = themedProps;
  /** The field's slot props, and the input's. */
  const {
    gutter: gutterSlotProps,
    helperText: helperTextSlotProps,
    infoLabel: infoLabelSlotProps,
    label: labelSlotProps,
    reset: resetSlotProps,
    ...inputSlotProps
  } = slotProps;

  return (
    <FormFieldController
      className={[formRatingClasses.root, className].filter(Boolean).join(" ")}
      classes={classes}
      control={control}
      defaultValue={defaultValue}
      disableController={disableController}
      disableDeepLink={disableDeepLink}
      disabled={disabled}
      exact={exact}
      group
      gutterPosition={gutterPosition}
      helperText={helperText}
      hideInfo={hideInfo}
      hideReset={hideReset}
      id={id}
      info={info}
      label={label}
      labelAlign={labelAlign}
      name={name}
      ref={ref}
      render={(args) =>
        renderRating(args, {
          ...inputProps,
          hideInfo,
          label,
          name,
          onBlur,
          onChange,
          slotProps: inputSlotProps,
          value,
        })
      }
      rules={rules}
      severity={severity}
      shouldUnregister={shouldUnregister}
      showDirty={showDirty}
      slotProps={{
        gutter: gutterSlotProps,
        helperText: helperTextSlotProps,
        infoLabel: infoLabelSlotProps,
        label: labelSlotProps,
        reset: resetSlotProps,
      }}
      slots={{ root: FormRatingRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormRating;
