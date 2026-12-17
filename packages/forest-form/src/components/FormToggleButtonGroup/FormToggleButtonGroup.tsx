"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import FormLabel from "@mui/material/FormLabel";
import { styled, useThemeProps } from "@mui/material/styles";
import ToggleButton, { ToggleButtonProps } from "@mui/material/ToggleButton";
import ToggleButtonGroup, {
  ToggleButtonGroupProps,
} from "@mui/material/ToggleButtonGroup";
import { MouseEvent, ReactNode } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { FormOption } from "../../utils/options";
import {
  FieldBindingArgs,
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formToggleButtonGroupClasses, {
  formToggleButtonGroupName,
} from "./formToggleButtonGroupClasses";

/**
 * The `ToggleButtonGroup` props a `FormToggleButtonGroup` passes on.
 */
export type FormToggleButtonGroupInputProps = ExplicitOmit<
  ToggleButtonGroupProps,
  | "children"
  | "classes"
  | "className"
  | "defaultValue"
  | "id"
  | "onChange"
  | "ref"
  | "sx"
  | "value"
>;

/**
 * Props for each option's `ToggleButton`.
 */
export interface FormToggleButtonGroupOptionSlotProps {
  /** Props for every `ToggleButton`. */
  toggleButton?: Partial<ExplicitOmit<ToggleButtonProps, "value">>;
}

/**
 * Props for the parts of a `FormToggleButtonGroup`: each option's
 * `toggleButton`, and the field's `infoLabel`, `label`, `helperText`,
 * `reset` and `gutter`.
 */
export type FormToggleButtonGroupSlotProps =
  FormToggleButtonGroupOptionSlotProps & FormFieldSlotProps;

/**
 * What `renderToggleButtonGroup` renders.
 */
export interface FormToggleButtonGroupRenderProps<
  TValue extends EnumValue = EnumValue,
> extends FormToggleButtonGroupInputProps {
  /** The options. */
  options: Iterable<FormOption<TValue>>;
  /**
   * The chosen value, or with `exclusive={false}` the chosen values,
   * under `disableController`.
   */
  value?: TValue | readonly TValue[] | null;
  /** Called with the chosen value, or values. */
  onChange?: (
    event: MouseEvent<HTMLElement>,
    value: TValue | TValue[] | null
  ) => void;
  /**
   * Keeps an exclusive group's value when its chosen button is pressed
   * again, so the field always has a value.
   * @default false
   */
  disableDeselect?: boolean;
  /** Props for each option's parts. */
  slotProps?: FormToggleButtonGroupOptionSlotProps;
  /** The field's label, shown above the group with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` above the group, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The field's name, under `disableController`. */
  name?: string;
}

/**
 * FormToggleButtonGroup props. Other props go to the input.
 */
export interface FormToggleButtonGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormToggleButtonGroupInputProps {
  /**
   * The options, e.g. a labels collection from `getEnumLabel`.
   */
  options: Iterable<FormOption>;
  /**
   * The chosen value, or values, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: EnumValue | readonly EnumValue[] | null;
  /**
   * Called with the chosen value, or values, after react-hook-form's
   * `onChange`.
   */
  onChange?: (
    event: MouseEvent<HTMLElement>,
    value: EnumValue | EnumValue[] | null
  ) => void;
  /**
   * Keeps an exclusive group's value when its chosen button is pressed
   * again, so the field always has a value.
   * @default false
   */
  disableDeselect?: boolean;
  /**
   * Props for each option's `toggleButton`, and for the field's
   * `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormToggleButtonGroupSlotProps;
}

/**
 * Themed root element of the `FormToggleButtonGroup` component.
 */
const FormToggleButtonGroupRoot = styled(FormField, {
  name: formToggleButtonGroupName,
  slot: "root",
})({});

/**
 * Renders a `ToggleButtonGroup` of options for a `Form*` field, with the
 * field's ids, severity and binding. The field's label names the group.
 *
 * @param args - The field's render arguments.
 * @param props - The group's props.
 * @returns The group.
 */
export function renderToggleButtonGroup<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TValue extends EnumValue = EnumValue,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  props: FormToggleButtonGroupRenderProps<TValue>
) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, severity, disabled } = args;
  /** The group's own props. */
  const {
    color,
    disableDeselect = false,
    hideInfo,
    exclusive = true,
    label,
    name,
    onBlur,
    onChange,
    options,
    slotProps,
    value,
    ...groupProps
  } = props;
  /** The chosen value or values. */
  const current = field ? field.value : value;

  return (
    <>
      {hideInfo && <FormLabel id={ids.labelId}>{label}</FormLabel>}
      <ToggleButtonGroup
        {...groupProps}
        aria-describedby={describedBy}
        aria-labelledby={ids.labelId}
        color={severity ?? color}
        disabled={disabled}
        exclusive={exclusive}
        id={ids.inputId}
        onBlur={(event) => {
          field?.onBlur();
          onBlur?.(event);
        }}
        onChange={(event, next: TValue | TValue[] | null) => {
          if (exclusive && disableDeselect && next === null) return;
          field?.onChange(next);
          onChange?.(event, next);
        }}
        ref={focusFirstInput(field?.ref)}
        value={current ?? (exclusive ? null : [])}
      >
        {Array.from(options, (option) => (
          <ToggleButton
            {...slotProps?.toggleButton}
            disabled={option.disabled}
            key={option.key ?? option.value}
            name={field?.name ?? name}
            value={option.value}
          >
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </>
  );
}

/**
 * MUI's `ToggleButtonGroup`, bound to a react-hook-form field, with a
 * `ToggleButton` for each option, in an `InfoLabel` with a helper text
 * under it. Exclusive by default: the field takes the chosen option's
 * value, or `null`; with `exclusive={false}`, the chosen values.
 *
 * @example
 * ```tsx
 * <FormToggleButtonGroup control={control} info={null} label="Units" name="units" options={UnitLabels} />
 * ```
 */
function FormToggleButtonGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  inProps: FormToggleButtonGroupProps<TFieldValues, TName, TTransformedValues>
) {
  /** Props merged with theme default props for `formToggleButtonGroupName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formToggleButtonGroupName,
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
    disableDeselect,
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
      className={[formToggleButtonGroupClasses.root, className]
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
          disableDeselect,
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
      slots={{ root: FormToggleButtonGroupRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormToggleButtonGroup;
