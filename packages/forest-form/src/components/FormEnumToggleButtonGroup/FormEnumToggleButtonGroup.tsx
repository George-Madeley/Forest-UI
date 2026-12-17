"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { MouseEvent } from "react";
import { FieldPathByValue, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField from "../FormField";
import {
  FormToggleButtonGroupInputProps,
  FormToggleButtonGroupSlotProps,
  renderToggleButtonGroup,
} from "../FormToggleButtonGroup";
import formEnumToggleButtonGroupClasses, {
  formEnumToggleButtonGroupName,
} from "./formEnumToggleButtonGroupClasses";

/**
 * What a `FormEnumToggleButtonGroup` holds: one of the enum's values, or
 * with `exclusive={false}` a list of them.
 */
export type FormEnumToggleButtonGroupValue<
  TValue extends EnumValue,
  Exclusive extends boolean,
> = Exclusive extends false ? TValue[] : TValue;

/**
 * FormEnumToggleButtonGroup props. Other props go to the input. `name`
 * must be a field whose type is the enum's value (or a list of them with
 * `exclusive={false}`), not `null` or optional.
 */
export interface FormEnumToggleButtonGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TValue extends EnumValue = EnumValue,
  Exclusive extends boolean = true,
  TName extends FieldPathByValue<
    TFieldValues,
    FormEnumToggleButtonGroupValue<TValue, Exclusive>
  > = FieldPathByValue<
    TFieldValues,
    FormEnumToggleButtonGroupValue<TValue, Exclusive>
  >,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<FormToggleButtonGroupInputProps, "exclusive">,
    FormEnumFieldProps<TValue> {
  /**
   * Lets several buttons be pressed: the field then holds a list.
   * @default true
   */
  exclusive?: Exclusive;
  /**
   * The chosen value, or values, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: FormEnumToggleButtonGroupValue<TValue, Exclusive>;
  /**
   * Called with the chosen value, or values, after react-hook-form's
   * `onChange`.
   */
  onChange?: (
    event: MouseEvent<HTMLElement>,
    value: FormEnumToggleButtonGroupValue<TValue, Exclusive>
  ) => void;
  /**
   * Props for each option's `toggleButton`, and for the field's
   * `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormToggleButtonGroupSlotProps;
}

/**
 * Themed root element of the `FormEnumToggleButtonGroup` component.
 */
const FormEnumToggleButtonGroupRoot = styled(FormField, {
  name: formEnumToggleButtonGroupName,
  slot: "root",
})({});

/**
 * A `FormToggleButtonGroup` with a button for each entry of an enum's
 * labels, bound to a react-hook-form field holding the enum's value, or
 * with `exclusive={false}` its values. Pressing the chosen button again
 * keeps it, so the field never holds `null`; its type must say so too.
 *
 * @example
 * ```tsx
 * <FormEnumToggleButtonGroup control={control} info={null} label="Units" labels={getEnumLabel(Unit)} name="units" />
 * ```
 */
function FormEnumToggleButtonGroup<
  TFieldValues extends FieldValues = FieldValues,
  TValue extends EnumValue = EnumValue,
  Exclusive extends boolean = true,
  TName extends FieldPathByValue<
    TFieldValues,
    FormEnumToggleButtonGroupValue<TValue, Exclusive>
  > = FieldPathByValue<
    TFieldValues,
    FormEnumToggleButtonGroupValue<TValue, Exclusive>
  >,
  TTransformedValues = TFieldValues,
>(
  inProps: FormEnumToggleButtonGroupProps<
    TFieldValues,
    TValue,
    Exclusive,
    TName,
    TTransformedValues
  >
) {
  /** Props merged with theme default props for `formEnumToggleButtonGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumToggleButtonGroupName,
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
    exclusive,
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
      className={[formEnumToggleButtonGroupClasses.root, className]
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
        renderToggleButtonGroup(args, {
          ...inputProps,
          disableDeselect: true,
          hideInfo,
          exclusive,
          label,
          name,
          onBlur,
          /** Calls `onChange` with the enum's value, or values. */
          onChange: (event, next) => {
            if (next !== null)
              onChange?.(
                event,
                next as FormEnumToggleButtonGroupValue<TValue, Exclusive>
              );
          },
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
      slots={{ root: FormEnumToggleButtonGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumToggleButtonGroup;
