"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import FormControlLabel, {
  FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Radio, { RadioProps } from "@mui/material/Radio";
import RadioGroup, { RadioGroupProps } from "@mui/material/RadioGroup";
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
import formRadioGroupClasses, {
  formRadioGroupName,
} from "./formRadioGroupClasses";

/**
 * The `RadioGroup` props a `FormRadioGroup` passes on.
 */
export type FormRadioGroupInputProps = ExplicitOmit<
  RadioGroupProps,
  | "children"
  | "classes"
  | "className"
  | "defaultValue"
  | "id"
  | "name"
  | "onChange"
  | "ref"
  | "sx"
  | "value"
>;

/**
 * Props for each option's `Radio` and `FormControlLabel`.
 */
export interface FormRadioGroupOptionSlotProps {
  /** Props for every `Radio`. */
  radio?: Partial<RadioProps>;
  /** Props for every option's `FormControlLabel`. */
  formControlLabel?: Partial<
    ExplicitOmit<FormControlLabelProps, "control" | "label" | "value">
  >;
}

/**
 * Props for the parts of a `FormRadioGroup`: each option's `radio` and
 * `formControlLabel`, and the field's `infoLabel`, `label`, `helperText`,
 * `reset` and `gutter`.
 */
export type FormRadioGroupSlotProps = FormRadioGroupOptionSlotProps &
  FormFieldSlotProps;

/**
 * What `renderRadioGroup` renders.
 */
export interface FormRadioGroupRenderProps<
  TValue extends EnumValue = EnumValue,
> extends FormRadioGroupInputProps {
  /** The options. */
  options: Iterable<FormOption<TValue>>;
  /** The chosen value, under `disableController`. */
  value?: TValue | null;
  /** Called with the chosen option's value. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: TValue) => void;
  /** Props for each option's parts. */
  slotProps?: FormRadioGroupOptionSlotProps;
  /** The field's label, shown above the group with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` above the group, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The field's name, under `disableController`. */
  name?: string;
}

/**
 * FormRadioGroup props. Other props go to the input.
 */
export interface FormRadioGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormRadioGroupInputProps {
  /**
   * The options, e.g. a labels collection from `getEnumLabel`.
   */
  options: Iterable<FormOption>;
  /**
   * The chosen value, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: EnumValue | null;
  /**
   * Called with the chosen option's value, after react-hook-form's
   * `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: EnumValue) => void;
  /**
   * Props for each option's `radio` and `formControlLabel`, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormRadioGroupSlotProps;
}

/**
 * Themed root element of the `FormRadioGroup` component.
 */
const FormRadioGroupRoot = styled(FormField, {
  name: formRadioGroupName,
  slot: "root",
})({});

/**
 * Renders a `RadioGroup` of options for a `Form*` field, with the field's
 * ids, severity and binding. The field's label names the group.
 *
 * @param args - The field's render arguments.
 * @param props - The group's props.
 * @returns The group.
 */
export function renderRadioGroup<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TValue extends EnumValue = EnumValue,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  props: FormRadioGroupRenderProps<TValue>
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
  /** The chosen value. */
  const current = field ? field.value : value;

  return (
    <>
      {hideInfo && <FormLabel id={ids.labelId}>{label}</FormLabel>}
      <RadioGroup
        {...groupProps}
        aria-describedby={describedBy}
        aria-invalid={severity === "error" || undefined}
        aria-labelledby={ids.labelId}
        id={ids.inputId}
        name={field?.name ?? name}
        onBlur={(event) => {
          field?.onBlur();
          onBlur?.(event);
        }}
        onChange={(event, text) => {
          /** The option chosen. */
          const option = optionList.find(
            (candidate) => String(candidate.value) === text
          );
          if (!option) return;
          field?.onChange(option.value);
          onChange?.(event, option.value);
        }}
        ref={focusFirstInput(field?.ref)}
        value={current === undefined || current === null ? "" : String(current)}
      >
        {optionList.map((option) => (
          <FormControlLabel
            {...slotProps?.formControlLabel}
            control={<Radio color={severity} {...slotProps?.radio} />}
            disabled={disabled || option.disabled}
            key={option.key ?? option.value}
            label={option.label}
            value={String(option.value)}
          />
        ))}
      </RadioGroup>
    </>
  );
}

/**
 * MUI's `RadioGroup`, bound to a react-hook-form field, with a `Radio`
 * for each option, in an `InfoLabel` with a helper text under it. The
 * label names the group, and focusing the field focuses the chosen radio, else
 * the first.
 * The field takes the chosen option's `value`, a number or a string.
 *
 * @example
 * ```tsx
 * <FormRadioGroup control={control} info={null} label="Band" name="band" options={BandLabels} />
 * ```
 */
function FormRadioGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormRadioGroupProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formRadioGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formRadioGroupName,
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
      className={[formRadioGroupClasses.root, className]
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
      slots={{ root: FormRadioGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormRadioGroup;
