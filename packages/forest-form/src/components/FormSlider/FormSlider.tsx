"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import FormLabel from "@mui/material/FormLabel";
import Slider, { sliderClasses, SliderProps } from "@mui/material/Slider";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { ReactNode } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FieldBindingArgs,
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formSliderClasses, { formSliderName } from "./formSliderClasses";

/**
 * The `Slider` props a `FormSlider` passes on.
 */
export type FormSliderInputProps = ExplicitOmit<
  SliderProps,
  | "classes"
  | "className"
  | "color"
  | "defaultValue"
  | "disabled"
  | "id"
  | "name"
  | "onChange"
  | "ref"
  | "slotProps"
  | "sx"
  | "value"
>;

/**
 * Props for the parts of a `FormSlider`: the `Slider`'s slots, and the
 * field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormSliderSlotProps = NonNullable<SliderProps["slotProps"]> &
  FormFieldSlotProps;

/**
 * What `renderSlider` renders.
 */
export interface FormSliderRenderProps extends FormSliderInputProps {
  /** The value, or a range's values, under `disableController`. */
  value?: number | readonly number[] | null;
  /** Called with the new value, or values. */
  onChange?: SliderProps["onChange"];
  /** Props for the `Slider`'s slots. */
  slotProps?: SliderProps["slotProps"];
  /** The field's label, shown above the input with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` above the input, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The field's name, under `disableController`. */
  name?: string;
}

/**
 * FormSlider props. Other props go to the input.
 */
export interface FormSliderProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormSliderInputProps {
  /**
   * The value, or a range's values, under `disableController`. Otherwise
   * react-hook-form's value is shown.
   */
  value?: number | readonly number[] | null;
  /**
   * Called with the new value, or values, after react-hook-form's
   * `onChange`.
   */
  onChange?: SliderProps["onChange"];
  /**
   * Props for the `Slider`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormSliderSlotProps;
}

/**
 * Themed root element of the `FormSlider` component.
 */
const FormSliderRoot = styled(FormField, {
  name: formSliderName,
  slot: "root",
})(({ theme }) => ({
  // Insets the slider so the end marks' labels stay inside the field.
  [`& .${sliderClasses.marked}`]: {
    marginInline: theme.spacing(3),
    width: `calc(100% - ${theme.spacing(6)})`,
  },
}));

/**
 * Renders a `Slider` for a `Form*` field, with the field's ids, severity
 * and binding. The field's label names its thumbs.
 *
 * @param args - The field's render arguments.
 * @param props - The slider's props.
 * @returns The slider.
 */
export function renderSlider<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(args: FieldBindingArgs<TFieldValues, TName>, props: FormSliderRenderProps) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, severity, disabled } = args;
  /** The slider's own props. */
  const {
    hideInfo,
    label,
    min = 0,
    name,
    onBlur,
    onChange,
    slotProps,
    value,
    ...sliderProps
  } = props;
  /** The value, or values. */
  const current: number | readonly number[] | null | undefined = field
    ? field.value
    : value;

  return (
    <>
      {hideInfo && <FormLabel id={ids.labelId}>{label}</FormLabel>}
      <Slider
        {...sliderProps}
        aria-labelledby={ids.labelId}
        color={severity}
        disabled={disabled}
        id={ids.inputId}
        min={min}
        name={field?.name ?? name}
        onBlur={(event) => {
          field?.onBlur();
          onBlur?.(event);
        }}
        onChange={(event, next, activeThumb) => {
          field?.onChange(next);
          onChange?.(event, next, activeThumb);
        }}
        ref={focusFirstInput(field?.ref)}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input, {
            "aria-describedby": describedBy,
          }),
        }}
        value={
          typeof current === "number"
            ? current
            : Array.isArray(current)
              ? [...current]
              : min
        }
      />
    </>
  );
}

/**
 * MUI's `Slider`, bound to a react-hook-form field holding a number, or a
 * range's numbers, in an `InfoLabel` with a helper text under it. The
 * label names the thumbs, and focusing the field focuses the first one.
 * `severity` colours the slider.
 *
 * @example
 * ```tsx
 * <FormSlider control={control} info={null} label="Volume" max={10} name="volume" />
 * ```
 */
function FormSlider<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormSliderProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formSliderName`. */
  const themedProps = useThemeProps({ props: inProps, name: formSliderName });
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
      className={[formSliderClasses.root, className].filter(Boolean).join(" ")}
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
        renderSlider(args, {
          ...inputProps,
          hideInfo,
          label,
          name,
          onBlur,
          onChange,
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
      slots={{ root: FormSliderRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormSlider;
