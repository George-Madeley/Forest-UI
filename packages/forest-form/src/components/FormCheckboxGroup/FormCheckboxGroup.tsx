"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import Checkbox, { CheckboxProps } from "@mui/material/Checkbox";
import FormControlLabel, {
  FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import FormGroup, { FormGroupProps } from "@mui/material/FormGroup";
import FormLabel from "@mui/material/FormLabel";
import { styled, useThemeProps } from "@mui/material/styles";
import { ChangeEvent, ReactNode } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { FormOption } from "../../utils/options";
import {
  FieldBindingArgs,
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formCheckboxGroupClasses, {
  formCheckboxGroupName,
} from "./formCheckboxGroupClasses";

/**
 * The `FormGroup` props a `FormCheckboxGroup` passes on.
 */
export type FormCheckboxGroupInputProps = ExplicitOmit<
  FormGroupProps,
  | "children"
  | "classes"
  | "className"
  | "defaultValue"
  | "id"
  | "onChange"
  | "ref"
  | "sx"
>;

/**
 * Props for each option's `Checkbox` and `FormControlLabel`.
 */
export interface FormCheckboxGroupOptionSlotProps {
  /** Props for every `Checkbox`. */
  checkbox?: Partial<CheckboxProps>;
  /** Props for every option's `FormControlLabel`. */
  formControlLabel?: Partial<
    ExplicitOmit<FormControlLabelProps, "control" | "label" | "value">
  >;
}

/**
 * Props for the parts of a `FormCheckboxGroup`: each option's `checkbox` and
 * `formControlLabel`, and the field's `infoLabel`, `label`, `helperText`,
 * `reset` and `gutter`.
 */
export type FormCheckboxGroupSlotProps = FormCheckboxGroupOptionSlotProps &
  FormFieldSlotProps;

/**
 * What `renderCheckboxGroup` renders.
 */
export interface FormCheckboxGroupRenderProps<
  TValue extends EnumValue = EnumValue,
> extends FormCheckboxGroupInputProps {
  /** The options. */
  options: Iterable<FormOption<TValue>>;
  /** The checked values, under `disableController`. */
  value?: readonly TValue[];
  /** Called with the checked values, in the options' order. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: TValue[]) => void;
  /** Props for each option's parts. */
  slotProps?: FormCheckboxGroupOptionSlotProps;
  /** The field's label, shown above the group with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` above the group, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The field's name, under `disableController`. */
  name?: string;
}

/**
 * FormCheckboxGroup props. Other props go to the input.
 */
export interface FormCheckboxGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormCheckboxGroupInputProps {
  /**
   * The options, e.g. a labels collection from `getEnumLabel`.
   */
  options: Iterable<FormOption>;
  /**
   * The checked values, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: readonly EnumValue[];
  /**
   * Called with the checked values, in the options' order, after
   * react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: EnumValue[]) => void;
  /**
   * Props for each option's `checkbox` and `formControlLabel`, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormCheckboxGroupSlotProps;
}

/**
 * Themed root element of the `FormCheckboxGroup` component.
 */
const FormCheckboxGroupRoot = styled(FormField, {
  name: formCheckboxGroupName,
  slot: "root",
})({});

/**
 * Renders a `FormGroup` with a `Checkbox` for each option for a `Form*`
 * field, with the field's ids, severity and binding. The field's label
 * names the group.
 *
 * @param args - The field's render arguments.
 * @param props - The group's props.
 * @returns The group.
 */
export function renderCheckboxGroup<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TValue extends EnumValue = EnumValue,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  props: FormCheckboxGroupRenderProps<TValue>
) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, severity, disabled } = args;
  /** The group's own props. */
  const {
    hideInfo,
    label,
    name,
    onBlur,
    onChange,
    options,
    slotProps,
    value,
    ...groupProps
  } = props;
  /** The options, in order. */
  const optionList = Array.from(options);
  /** The checked values. */
  const checked: readonly TValue[] = (field ? field.value : value) ?? [];

  return (
    <>
      {hideInfo && <FormLabel id={ids.labelId}>{label}</FormLabel>}
      <FormGroup
        {...groupProps}
        aria-describedby={describedBy}
        aria-labelledby={ids.labelId}
        id={ids.inputId}
        onBlur={(event) => {
          field?.onBlur();
          onBlur?.(event);
        }}
        ref={focusFirstInput(field?.ref)}
        role="group"
      >
        {optionList.map((option) => (
          <FormControlLabel
            {...slotProps?.formControlLabel}
            control={
              <Checkbox
                {...slotProps?.checkbox}
                checked={checked.includes(option.value)}
                color={severity}
                name={field?.name ?? name}
                onChange={(event, on) => {
                  /** The checked values, in the options' order. */
                  const next = optionList
                    .map((candidate) => candidate.value)
                    .filter((candidate) =>
                      candidate === option.value
                        ? on
                        : checked.includes(candidate)
                    );
                  field?.onChange(next);
                  onChange?.(event, next);
                }}
              />
            }
            disabled={disabled || option.disabled}
            key={option.key ?? option.value}
            label={option.label}
          />
        ))}
      </FormGroup>
    </>
  );
}

/**
 * MUI's `Checkbox`es in a `FormGroup`, one for each option, bound to a
 * react-hook-form field holding the checked values, in an `InfoLabel` with
 * a helper text under it. The label names the group, and focusing the
 * field focuses the first checked checkbox, else the first.
 *
 * @example
 * ```tsx
 * <FormCheckboxGroup control={control} info={null} label="Alerts" name="alerts" options={AlertLabels} />
 * ```
 */
function FormCheckboxGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormCheckboxGroupProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formCheckboxGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formCheckboxGroupName,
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
    options,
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
      className={[formCheckboxGroupClasses.root, className]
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
          options,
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
      slots={{ root: FormCheckboxGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormCheckboxGroup;
