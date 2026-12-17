"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField from "../FormField";
import {
  FormRadioGroupInputProps,
  FormRadioGroupSlotProps,
  renderRadioGroup,
} from "../FormRadioGroup";
import formEnumRadioGroupClasses, {
  formEnumRadioGroupName,
} from "./formEnumRadioGroupClasses";

/**
 * FormEnumRadioGroup props. Other props go to the input.
 */
export interface FormEnumRadioGroupProps<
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
    FormRadioGroupInputProps,
    FormEnumFieldProps<TValue> {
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
   * Props for each option's `radio` and `formControlLabel`, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormRadioGroupSlotProps;
}

/**
 * Themed root element of the `FormEnumRadioGroup` component.
 */
const FormEnumRadioGroupRoot = styled(FormField, {
  name: formEnumRadioGroupName,
  slot: "root",
})({});

/**
 * A `FormRadioGroup` with a radio for each entry of an enum's labels,
 * bound to a react-hook-form field holding the enum's value.
 *
 * @example
 * ```tsx
 * <FormEnumRadioGroup control={control} info={null} label="Band" labels={getEnumLabel(Band)} name="band" />
 * ```
 */
function FormEnumRadioGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
>(
  inProps: FormEnumRadioGroupProps<
    TFieldValues,
    TName,
    TTransformedValues,
    TValue
  >
) {
  /** Props merged with theme default props for `formEnumRadioGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumRadioGroupName,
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
      className={[formEnumRadioGroupClasses.root, className]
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
        renderRadioGroup(args, {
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
      slots={{ root: FormEnumRadioGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumRadioGroup;
