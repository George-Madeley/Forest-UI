"use client";

import OtpField, { OtpFieldProps } from "@forest/ui/components/OtpField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { SyntheticEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formOtpFieldClasses, { formOtpFieldName } from "./formOtpFieldClasses";

/**
 * Props for the parts of a `FormOtpField`: the `OtpField`'s `input`, and
 * the field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormOtpFieldSlotProps = NonNullable<OtpFieldProps["slotProps"]> &
  FormFieldSlotProps;

/**
 * FormOtpField props. Other props go to `OtpField`.
 */
export interface FormOtpFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      OtpFieldProps,
      | "classes"
      | "className"
      | "defaultValue"
      | "disabled"
      | "error"
      | "helperText"
      | "id"
      | "label"
      | "onChange"
      | "ref"
      | "slotProps"
      | "sx"
      | "value"
    > {
  /**
   * The code, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: string;
  /**
   * Called with the new code, after react-hook-form's `onChange`.
   */
  onChange?: (event: SyntheticEvent, value: string) => void;
  /**
   * Props for the `OtpField`'s boxes, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormOtpFieldSlotProps;
}

/**
 * Themed root element of the `FormOtpField` component.
 */
const FormOtpFieldRoot = styled(FormField, {
  name: formOtpFieldName,
  slot: "root",
})({});

/**
 * Forest UI's `OtpField`, bound to a string react-hook-form field, in an
 * `InfoLabel` with a helper text under it. The label names the group of
 * boxes, and focusing the field focuses the first box.
 *
 * @example
 * ```tsx
 * <FormOtpField control={control} info={null} label="Code" name="code" />
 * ```
 */
function FormOtpField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormOtpFieldProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formOtpFieldName`. */
  const themedProps = useThemeProps({ props: inProps, name: formOtpFieldName });
  /** The field's layout and binding props; the rest go to `OtpField`. */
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
    ...otpProps
  } = themedProps;
  /** The field's slot props, and the `OtpField`'s. */
  const {
    gutter: gutterSlotProps,
    helperText: helperTextSlotProps,
    infoLabel: infoLabelSlotProps,
    label: labelSlotProps,
    reset: resetSlotProps,
    ...otpSlotProps
  } = slotProps;

  return (
    <FormFieldController
      className={[formOtpFieldClasses.root, className]
        .filter(Boolean)
        .join(" ")}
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
      render={({ field, ids, describedBy, severity, error, disabled }) => (
        <OtpField
          aria-describedby={describedBy}
          {...(!hideInfo && { "aria-labelledby": ids.labelId })}
          {...otpProps}
          disabled={disabled}
          error={error}
          id={ids.inputId}
          label={hideInfo ? label : undefined}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event, code) => {
            field?.onChange(code);
            onChange?.(event, code);
          }}
          ref={focusFirstInput(field?.ref)}
          slotProps={{
            ...otpSlotProps,
            input: { color: severity, ...otpSlotProps.input },
          }}
          value={(field ? field.value : value) ?? ""}
        />
      )}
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
      slots={{ root: FormOtpFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormOtpField;
