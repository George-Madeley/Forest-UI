"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import Checkbox, { CheckboxProps } from "@mui/material/Checkbox";
import FormControlLabel, {
  FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formCheckboxClasses, { formCheckboxName } from "./formCheckboxClasses";

/**
 * Props for the parts of a `FormCheckbox`.
 */
export type FormCheckboxSlotProps = NonNullable<CheckboxProps["slotProps"]> &
  FormFieldSlotProps & {
    /**
     * Props for the `FormControlLabel` that shows `label` with
     * `hideInfo`.
     */
    formControlLabel?: Partial<
      ExplicitOmit<FormControlLabelProps, "control" | "label">
    >;
  };

/**
 * FormCheckbox props. Other props go to MUI's `Checkbox`.
 */
export interface FormCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      CheckboxProps,
      | "checked"
      | "classes"
      | "className"
      | "color"
      | "defaultChecked"
      | "defaultValue"
      | "disabled"
      | "id"
      | "name"
      | "onBlur"
      | "onChange"
      | "ref"
      | "slotProps"
      | "slots"
      | "sx"
      | "value"
    > {
  /**
   * Whether the box is checked, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  checked?: boolean;
  /**
   * Called when the box is checked or cleared, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /**
   * Props for the `Checkbox`'s slots, for the field's `InfoLabel`, `<label>`
   * and `FormHelperText`, and for the `FormControlLabel` that shows `label`
   * with `hideInfo`.
   */
  slotProps?: FormCheckboxSlotProps;
}

/**
 * Themed root element of the `FormCheckbox` component.
 */
const FormCheckboxRoot = styled(FormField, {
  name: formCheckboxName,
  slot: "root",
})({});

/**
 * MUI's `Checkbox`, bound to a boolean react-hook-form field, in an
 * `InfoLabel` with a helper text under it. With `hideInfo`, `label` sits
 * beside the checkbox instead.
 *
 * @example
 * ```tsx
 * <FormCheckbox control={control} label="Accept the terms" name="accepted" />
 * ```
 */
function FormCheckbox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormCheckboxProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formCheckboxName`. */
  const themedProps = useThemeProps({ props: inProps, name: formCheckboxName });
  /** The field's layout and binding props; the rest go to `Checkbox`. */
  const {
    checked,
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
    onChange,
    ref,
    rules,
    severity,
    shouldUnregister,
    showDirty,
    slotProps = {},
    sx,
    ...checkboxProps
  } = themedProps;
  /** The field's slot props, and the `Checkbox`'s. */
  const {
    formControlLabel: formControlLabelProps,
    gutter: gutterSlotProps,
    helperText: helperTextSlotProps,
    infoLabel: infoLabelSlotProps,
    label: labelSlotProps,
    reset: resetSlotProps,
    ...inputSlotProps
  } = slotProps;

  return (
    <FormFieldController
      className={[formCheckboxClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      classes={classes}
      control={control}
      defaultValue={defaultValue}
      disableController={disableController}
      disableDeepLink={disableDeepLink}
      disabled={disabled}
      exact={exact}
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
      render={({ field, ids, describedBy, error, severity, disabled }) => {
        /** The checkbox. */
        const input = (
          <Checkbox
            {...checkboxProps}
            checked={Boolean(field ? field.value : checked)}
            color={severity}
            disabled={disabled}
            id={ids.inputId}
            name={field?.name ?? name}
            onBlur={() => field?.onBlur()}
            onChange={(event, value) => {
              field?.onChange(value);
              onChange?.(event, value);
            }}
            slotProps={{
              ...inputSlotProps,
              input: mergeSlotProps(inputSlotProps.input, {
                "aria-describedby": describedBy,
                "aria-invalid": error || undefined,
                ref: field?.ref,
              }),
            }}
          />
        );
        return hideInfo ? (
          <FormControlLabel
            {...formControlLabelProps}
            control={input}
            disabled={disabled}
            label={label}
          />
        ) : (
          input
        );
      }}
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
      slots={{ root: FormCheckboxRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormCheckbox;
