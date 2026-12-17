"use client";

import PhoneField, { PhoneFieldProps } from "@forest/ui/components/PhoneField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formPhoneFieldClasses, {
  formPhoneFieldName,
} from "./formPhoneFieldClasses";

/**
 * Props for the parts of a `FormPhoneField`: the `TextField`'s slots,
 * and the field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormPhoneFieldSlotProps = NonNullable<
  PhoneFieldProps["slotProps"]
> &
  FormFieldSlotProps;

/**
 * FormPhoneField props. Other props go to `PhoneField`.
 */
export interface FormPhoneFieldProps<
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
      PhoneFieldProps,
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
   * The number, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: string;
  /**
   * Called with the number in E.164 format, e.g. `+447700900123`, after
   * react-hook-form's `onChange`, when the number or the country changes.
   */
  onChange?: PhoneFieldProps["onChange"];
  /**
   * Props for the `TextField`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormPhoneFieldSlotProps;
}

/**
 * Themed root element of the `FormPhoneField` component.
 */
const FormPhoneFieldRoot = styled(FormField, {
  name: formPhoneFieldName,
  slot: "root",
})({});

/**
 * Forest UI's `PhoneField`, bound to a string react-hook-form field that
 * holds the number in E.164 format, in an `InfoLabel` with a helper text
 * under it. Check the number with `isValidPhone` in `rules`.
 *
 * Not in the `@forest/form` barrel: `PhoneField` needs
 * `react-international-phone`, an optional peer of `@forest/ui`. Import it
 * from `@forest/form/components/FormPhoneField`.
 *
 * @example
 * ```tsx
 * <FormPhoneField control={control} info={null} label="Phone" name="phone" />
 * ```
 */
function FormPhoneField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormPhoneFieldProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formPhoneFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formPhoneFieldName,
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
      className={[formPhoneFieldClasses.root, className]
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
        <PhoneField
          {...inputProps}
          color={severity}
          disabled={disabled}
          error={error}
          fullWidth={fullWidth}
          helperText={false}
          id={ids.inputId}
          label={hideInfo ? label : undefined}
          name={field?.name ?? name}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event, text) => {
            field?.onChange(text);
            onChange?.(event, text);
          }}
          ref={field?.ref}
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
      slots={{ root: FormPhoneFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormPhoneField;
