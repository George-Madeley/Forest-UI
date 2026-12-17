"use client";

import WeekdayPicker, {
  Weekday,
  WeekdayPickerProps,
} from "@forest/ui/components/WeekdayPicker";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { SyntheticEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField from "../FormField";
import formWeekdayPickerClasses, {
  formWeekdayPickerName,
} from "./formWeekdayPickerClasses";

/**
 * FormWeekdayPicker props. Other props go to `WeekdayPicker`.
 */
export interface FormWeekdayPickerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slots"
    >,
    ExplicitOmit<
      WeekdayPickerProps,
      | "classes"
      | "className"
      | "defaultValue"
      | "disabled"
      | "id"
      | "onChange"
      | "ref"
      | "sx"
      | "value"
    > {
  /**
   * The days, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: Weekday[];
  /**
   * Called with the new days, after react-hook-form's `onChange`.
   */
  onChange?: (event: SyntheticEvent, value: Weekday[]) => void;
}

/**
 * Themed root element of the `FormWeekdayPicker` component.
 */
const FormWeekdayPickerRoot = styled(FormField, {
  name: formWeekdayPickerName,
  slot: "root",
})({});

/**
 * Forest UI's `WeekdayPicker`, bound to a react-hook-form field holding a
 * list of days, in an `InfoLabel` with a helper text under it. The label
 * names the group of days, and focusing the field focuses the first chosen day,
 * else the first.
 * `severity` colours the chosen days.
 *
 * @example
 * ```tsx
 * <FormWeekdayPicker control={control} info={null} label="Days" name="days" />
 * ```
 */
function FormWeekdayPicker<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormWeekdayPickerProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formWeekdayPickerName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formWeekdayPickerName,
  });
  /** The field's layout and binding props; the rest go to `WeekdayPicker`. */
  const {
    classes,
    color,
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
    slotProps,
    sx,
    value,
    ...pickerProps
  } = themedProps;

  return (
    <FormFieldController
      className={[formWeekdayPickerClasses.root, className]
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
      render={({ field, ids, describedBy, severity, disabled }) => (
        <WeekdayPicker
          aria-describedby={describedBy}
          {...(!hideInfo && { "aria-labelledby": ids.labelId })}
          {...pickerProps}
          color={severity ?? color}
          disabled={disabled}
          id={ids.inputId}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event, days) => {
            field?.onChange(days);
            onChange?.(event, days);
          }}
          ref={focusFirstInput(field?.ref)}
          value={(field ? field.value : value) ?? []}
        />
      )}
      rules={rules}
      severity={severity}
      shouldUnregister={shouldUnregister}
      showDirty={showDirty}
      slotProps={slotProps}
      slots={{ root: FormWeekdayPickerRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormWeekdayPicker;
