"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormCheckboxGroupInputProps,
  FormCheckboxGroupSlotProps,
  renderCheckboxGroup,
} from "../FormCheckboxGroup";
import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField from "../FormField";
import formEnumCheckboxGroupClasses, {
  formEnumCheckboxGroupName,
} from "./formEnumCheckboxGroupClasses";

/**
 * FormEnumCheckboxGroup props. Other props go to the input.
 */
export interface FormEnumCheckboxGroupProps<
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
    FormCheckboxGroupInputProps,
    FormEnumFieldProps<TValue> {
  /**
   * The checked values, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: readonly TValue[];
  /**
   * Called with the checked values, in the enum's order, after
   * react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: TValue[]) => void;
  /**
   * Props for each option's `checkbox` and `formControlLabel`, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormCheckboxGroupSlotProps;
}

/**
 * Themed root element of the `FormEnumCheckboxGroup` component.
 */
const FormEnumCheckboxGroupRoot = styled(FormField, {
  name: formEnumCheckboxGroupName,
  slot: "root",
})({});

/**
 * A `FormCheckboxGroup` with a checkbox for each entry of an enum's
 * labels, bound to a react-hook-form field holding the checked values, in
 * the enum's order.
 *
 * @example
 * ```tsx
 * <FormEnumCheckboxGroup control={control} info={null} label="Alerts" labels={getEnumLabel(Alert)} name="alerts" />
 * ```
 */
function FormEnumCheckboxGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
>(
  inProps: FormEnumCheckboxGroupProps<
    TFieldValues,
    TName,
    TTransformedValues,
    TValue
  >
) {
  /** Props merged with theme default props for `formEnumCheckboxGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumCheckboxGroupName,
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
      className={[formEnumCheckboxGroupClasses.root, className]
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
      render={(args) =>
        renderCheckboxGroup(args, {
          ...inputProps,
          hideInfo,
          label,
          name,
          onBlur,
          onChange,
          options: enumOptions(labels, { filter }),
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
      slots={{ root: FormEnumCheckboxGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumCheckboxGroup;
