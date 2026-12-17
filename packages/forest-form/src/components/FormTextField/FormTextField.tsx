"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, {
  BaseTextFieldProps,
  TextFieldProps,
  TextFieldVariants,
} from "@mui/material/TextField";
import { mergeSlotProps } from "@mui/material/utils";
import {
  ChangeEvent,
  FocusEvent,
  FocusEventHandler,
  PropsWithChildren,
  ReactNode,
} from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FieldBindingArgs,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formTextFieldClasses, {
  formTextFieldName,
} from "./formTextFieldClasses";

/**
 * The `TextField` props a `Form*` text field passes on. The field's layout
 * and binding replace the rest.
 */
export type FormTextFieldInputProps = ExplicitOmit<
  BaseTextFieldProps,
  | "children"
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
  | "ref"
  | "select"
  | "sx"
  | "value"
>;

/**
 * Props for the parts of a `Form*` text field: the `TextField`'s slots,
 * and the field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormTextFieldSlotProps = NonNullable<TextFieldProps["slotProps"]> &
  FormFieldSlotProps;

/**
 * FormTextField props. Other props go to MUI's `TextField`.
 */
export interface FormTextFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "render" | "slotProps" | "slots"
    >,
    FormTextFieldInputProps {
  /**
   * Makes the `TextField` fill the field's column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The variant of the `TextField`.
   * @default "outlined"
   */
  variant?: TextFieldVariants;
  /**
   * The value, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: unknown;
  /**
   * Called when the value changes, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Called when the input loses focus, after react-hook-form's `onBlur`.
   */
  onBlur?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  /**
   * Props for the `TextField`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormTextFieldSlotProps;
  /**
   * Components for the `TextField`'s slots.
   */
  slots?: TextFieldProps["slots"];
  /**
   * Shows a select instead of a text input.
   * @default false
   */
  select?: boolean;
}

/**
 * Themed root element of the `FormTextField` component.
 */
const FormTextFieldRoot = styled(FormField, {
  name: formTextFieldName,
  slot: "root",
})({});

/**
 * Renders a `TextField` for a `Form*` field, with the field's ids, error,
 * severity and binding.
 *
 * @param args - The field's render arguments.
 * @param props - The `TextField`'s props from the field.
 * @returns The `TextField`.
 */
export function renderTextField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  props: PropsWithChildren<
    ExplicitOmit<FormTextFieldInputProps, "variant"> & {
      hideInfo?: boolean;
      label?: ReactNode;
      name?: string;
      onBlur?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
      onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
      select?: boolean;
      slotProps?: TextFieldProps["slotProps"];
      slots?: TextFieldProps["slots"];
      value?: unknown;
      variant?: TextFieldVariants;
    }
  >
) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, severity, error, disabled } = args;
  /** The `TextField`'s own props. */
  const {
    hideInfo,
    label,
    name,
    onBlur,
    onChange,
    select = false,
    slotProps,
    value,
    ...textFieldProps
  } = props;

  return (
    <TextField
      {...textFieldProps}
      color={severity}
      disabled={disabled}
      error={error}
      id={ids.inputId}
      inputRef={field?.ref}
      label={hideInfo ? label : undefined}
      name={field?.name ?? name}
      onBlur={(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        field?.onBlur();
        onBlur?.(event);
      }}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        field?.onChange(event);
        onChange?.(event);
      }}
      select={select}
      slotProps={{
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, {
          "aria-describedby": select ? undefined : describedBy,
        }),
        inputLabel: mergeSlotProps(slotProps?.inputLabel, {
          id: ids.labelId,
        }),
        select: mergeSlotProps(slotProps?.select, {
          "aria-describedby": describedBy,
          labelId: ids.labelId,
        }),
      }}
      value={(field ? field.value : value) ?? ""}
    />
  );
}

/**
 * MUI's `TextField`, bound to a react-hook-form field, in an `InfoLabel`
 * with a helper text under it. An error colours it and shows its message;
 * `severity` colours it as a warning, a note or a confirmation.
 *
 * @example
 * ```tsx
 * <FormTextField control={control} name="hostname" label="Hostname" />
 * ```
 */
function FormTextField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  inProps: PropsWithChildren<
    FormTextFieldProps<TFieldValues, TName, TTransformedValues>
  >
) {
  /** Props merged with theme default props for `formTextFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formTextFieldName,
  });
  /** The field's layout and binding props; the rest go to `TextField`. */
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
    ref,
    rules,
    severity,
    shouldUnregister,
    showDirty,
    slotProps = {},
    sx,
    variant = "outlined",
    ...textFieldProps
  } = themedProps;
  /** The field's slot props, and the `TextField`'s. */
  const {
    gutter: gutterSlotProps,
    helperText: helperTextSlotProps,
    infoLabel: infoLabelSlotProps,
    label: labelSlotProps,
    reset: resetSlotProps,
    ...textFieldSlotProps
  } = slotProps;

  return (
    <FormFieldController
      className={[formTextFieldClasses.root, className]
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
      render={(args) =>
        renderTextField(args, {
          ...textFieldProps,
          hideInfo,
          fullWidth,
          label,
          name,
          slotProps: textFieldSlotProps,
          variant,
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
      slots={{ root: FormTextFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormTextField;
