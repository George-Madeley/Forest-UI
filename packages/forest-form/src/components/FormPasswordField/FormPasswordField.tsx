"use client";

import PasswordField, {
  PasswordFieldProps,
} from "@forest/ui/components/PasswordField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formPasswordFieldClasses, {
  formPasswordFieldName,
} from "./formPasswordFieldClasses";

/**
 * Props for the parts of a `FormPasswordField`: the `TextField`'s slots,
 * and the field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormPasswordFieldSlotProps = NonNullable<
  PasswordFieldProps["slotProps"]
> &
  FormFieldSlotProps;

/**
 * FormPasswordField props. Other props go to `PasswordField`.
 */
export interface FormPasswordFieldProps<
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
      PasswordFieldProps,
      | "classes"
      | "className"
      | "color"
      | "defaultValue"
      | "disabled"
      | "error"
      | "helperText"
      | "id"
      | "inputRef"
      | "label"
      | "name"
      | "onChange"
      | "ref"
      | "slotProps"
      | "sx"
      | "value"
    > {
  /**
   * Makes the field fill its column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The text, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: string;
  /**
   * Called when the password changes, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Props for the `TextField`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormPasswordFieldSlotProps;
}

/**
 * Themed root element of the `FormPasswordField` component.
 */
const FormPasswordFieldRoot = styled(FormField, {
  name: formPasswordFieldName,
  slot: "root",
})({});

/**
 * Forest UI's `PasswordField`, bound to a string react-hook-form field,
 * in an `InfoLabel` with a helper text under it. The strength segments,
 * with `showStrength`, sit between the field and the helper text.
 *
 * Not in the `@forest/form` barrel: `PasswordField` loads `zxcvbn`, an
 * optional peer of `@forest/ui`. Import it from
 * `@forest/form/components/FormPasswordField`.
 *
 * @example
 * ```tsx
 * <FormPasswordField control={control} info={null} label="Password" name="password" />
 * ```
 */
function FormPasswordField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormPasswordFieldProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formPasswordFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formPasswordFieldName,
  });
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
    fullWidth = true,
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
    variant = "outlined",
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
      className={[formPasswordFieldClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      classes={classes}
      containedHelperText={variant !== "standard"}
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
      render={({ field, ids, describedBy, severity, error, disabled }) => (
        <PasswordField
          {...inputProps}
          color={severity}
          disabled={disabled}
          error={error}
          fullWidth={fullWidth}
          helperText={false}
          id={ids.inputId}
          inputRef={field?.ref}
          label={hideInfo ? label : undefined}
          name={field?.name ?? name}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            field?.onChange(event);
            onChange?.(event);
          }}
          slotProps={{
            ...inputSlotProps,
            htmlInput: mergeSlotProps(inputSlotProps.htmlInput, {
              "aria-describedby": describedBy,
            }),
          }}
          value={(field ? field.value : value) ?? ""}
          variant={variant}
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
      slots={{ root: FormPasswordFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormPasswordField;
