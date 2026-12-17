"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import FormControlLabel, {
  FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import { styled, useThemeProps } from "@mui/material/styles";
import Switch, { SwitchProps } from "@mui/material/Switch";
import { mergeSlotProps } from "@mui/material/utils";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formSwitchClasses, { formSwitchName } from "./formSwitchClasses";

/**
 * Props for the parts of a `FormSwitch`.
 */
export type FormSwitchSlotProps = NonNullable<SwitchProps["slotProps"]> &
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
 * FormSwitch props. Other props go to MUI's `Switch`.
 */
export interface FormSwitchProps<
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
      SwitchProps,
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
   * Whether the switch is on, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  checked?: boolean;
  /**
   * Called when the switch is toggled, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /**
   * Props for the `Switch`'s slots, for the field's `InfoLabel`, `<label>`
   * and `FormHelperText`, and for the `FormControlLabel` that shows `label`
   * with `hideInfo`.
   */
  slotProps?: FormSwitchSlotProps;
}

/**
 * Themed root element of the `FormSwitch` component.
 */
const FormSwitchRoot = styled(FormField, {
  name: formSwitchName,
  slot: "root",
})({});

/**
 * MUI's `Switch`, bound to a boolean react-hook-form field, in an
 * `InfoLabel` with a helper text under it. With `hideInfo`, `label` sits
 * beside the switch instead.
 *
 * @example
 * ```tsx
 * <FormSwitch control={control} label="Enabled" name="enabled" />
 * ```
 */
function FormSwitch<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormSwitchProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formSwitchName`. */
  const themedProps = useThemeProps({ props: inProps, name: formSwitchName });
  /** The field's layout and binding props; the rest go to `Switch`. */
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
    ...switchProps
  } = themedProps;
  /** The field's slot props, and the `Switch`'s. */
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
      className={[formSwitchClasses.root, className].filter(Boolean).join(" ")}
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
        /** The switch. */
        const input = (
          <Switch
            {...switchProps}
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
      slots={{ root: FormSwitchRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormSwitch;
