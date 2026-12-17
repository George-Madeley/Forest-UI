"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import MenuItem from "@mui/material/MenuItem";
import { styled, useThemeProps } from "@mui/material/styles";
import { TextFieldProps, TextFieldVariants } from "@mui/material/TextField";
import { ChangeEvent, FocusEventHandler } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField from "../FormField";
import {
  FormTextFieldInputProps,
  FormTextFieldSlotProps,
  renderTextField,
} from "../FormTextField";
import formEnumSelectClasses, {
  formEnumSelectName,
} from "./formEnumSelectClasses";

/**
 * FormEnumSelect props. Other props go to the input.
 */
export interface FormEnumSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormTextFieldInputProps,
    FormEnumFieldProps<TValue> {
  /**
   * Makes the select fill the field's column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The variant of the `TextField`.
   * @default "outlined"
   */
  variant?: TextFieldVariants;
  /**
   * The chosen value, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: TValue | null;
  /**
   * Called with the chosen value, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: TValue) => void;
  /**
   * Called when the select loses focus, after react-hook-form's `onBlur`.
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
}

/**
 * Themed root element of the `FormEnumSelect` component.
 */
const FormEnumSelectRoot = styled(FormField, {
  name: formEnumSelectName,
  slot: "root",
})({});

/**
 * A select with an option for each entry of an enum's labels, bound to a
 * react-hook-form field holding the enum's value, in an `InfoLabel` with a
 * helper text under it.
 *
 * @example
 * ```tsx
 * <FormEnumSelect control={control} info={null} label="Mode" labels={getEnumLabel(Mode)} name="mode" />
 * ```
 */
function FormEnumSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
>(
  inProps: FormEnumSelectProps<TFieldValues, TName, TTransformedValues, TValue>
) {
  /** Props merged with theme default props for `formEnumSelectName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumSelectName,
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
    filter,
    fullWidth = true,
    helperText,
    hideReset,
    strictFields,
    id,
    info,
    label,
    labelAlign,
    labels,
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
  /** The enum's entries, in order. */
  const options = enumOptions(labels, { filter });

  return (
    <FormFieldController
      className={[formEnumSelectClasses.root, className]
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
          ...inputProps,
          children: options.map((option) => (
            <MenuItem key={option.key} value={option.value}>
              {option.label}
            </MenuItem>
          )),
          hideInfo,
          fullWidth,
          label,
          name,
          onBlur,
          /** Calls `onChange` with the enum's value. */
          onChange: (event) => {
            /** The option chosen. */
            const option = options.find(
              (candidate) =>
                String(candidate.value) === String(event.target.value)
            );
            if (option) onChange?.(event, option.value);
          },
          select: true,
          slotProps: inputSlotProps,
          value,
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
      slots={{ root: FormEnumSelectRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumSelect;
