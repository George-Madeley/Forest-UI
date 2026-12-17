"use client";

import type { EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { sliderClasses } from "@mui/material/Slider";
import { styled, useThemeProps } from "@mui/material/styles";
import { FieldPathByValue, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormFieldController,
  FormFieldControllerProps,
  mapFieldValue,
} from "../FormController";
import FormField from "../FormField";
import {
  FormSliderInputProps,
  FormSliderSlotProps,
  renderSlider,
} from "../FormSlider";
import formEnumSliderClasses, {
  formEnumSliderName,
} from "./formEnumSliderClasses";

/**
 * FormEnumSlider props. Other props go to the input. `name` must be a
 * field whose type is the enum's value, not `null` or optional.
 */
export interface FormEnumSliderProps<
  TFieldValues extends FieldValues = FieldValues,
  TValue extends EnumValue = EnumValue,
  TName extends FieldPathByValue<TFieldValues, TValue> = FieldPathByValue<
    TFieldValues,
    TValue
  >,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      FormSliderInputProps,
      "marks" | "max" | "min" | "onChangeCommitted" | "step"
    >,
    FormEnumFieldProps<TValue> {
  /**
   * The value, under `disableController`. Otherwise react-hook-form's
   * value is shown.
   */
  value?: TValue;
  /**
   * Called with the new value, after react-hook-form's `onChange`.
   */
  onChange?: (event: Event, value: TValue) => void;
  /**
   * Hides the labels under the marks.
   * @default false
   */
  hideMarkLabels?: boolean;
  /**
   * Props for the `Slider`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormSliderSlotProps;
}

/**
 * Themed root element of the `FormEnumSlider` component.
 */
const FormEnumSliderRoot = styled(FormField, {
  name: formEnumSliderName,
  slot: "root",
})(({ theme }) => ({
  // Insets the slider so the end marks' labels stay inside the field.
  [`& .${sliderClasses.marked}`]: {
    marginInline: theme.spacing(3),
    width: `calc(100% - ${theme.spacing(6)})`,
  },
}));

/**
 * A `FormSlider` with a step for each entry of an enum's labels, in the
 * enum's order, bound to a react-hook-form field holding the enum's value.
 * The marks and the thumb's value text show the labels. A slider always
 * shows a value, so the field's type must not allow `null`.
 *
 * @example
 * ```tsx
 * <FormEnumSlider control={control} info={null} label="Power" labels={getEnumLabel(Power)} name="power" />
 * ```
 */
function FormEnumSlider<
  TFieldValues extends FieldValues = FieldValues,
  TValue extends EnumValue = EnumValue,
  TName extends FieldPathByValue<TFieldValues, TValue> = FieldPathByValue<
    TFieldValues,
    TValue
  >,
  TTransformedValues = TFieldValues,
>(
  inProps: FormEnumSliderProps<TFieldValues, TValue, TName, TTransformedValues>
) {
  /** Props merged with theme default props for `formEnumSliderName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumSliderName,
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
    hideMarkLabels = false,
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
  /** The enum's entries, in order. */
  const options = enumOptions(labels, { filter });
  /**
   * The step of an enum value.
   *
   * @param enumValue - The enum value.
   * @returns Its index, or `0` for a value not in the enum.
   */
  const toIndex = (enumValue: unknown) =>
    Math.max(
      0,
      options.findIndex((option) => option.value === enumValue)
    );

  return (
    <FormFieldController
      className={[formEnumSliderClasses.root, className]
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
        renderSlider(
          mapFieldValue(args, toIndex, (index: number) => options[index].value),
          {
            /** The thumb's value text: the entry's label. */
            getAriaValueText: (index) => options[index]?.label ?? "",
            /** The value label: the entry's label. */
            valueLabelFormat: (index) => options[index]?.label,
            ...inputProps,
            hideInfo,
            label,
            marks: options.map((option, index) => ({
              value: index,
              label: hideMarkLabels ? undefined : option.label,
            })),
            max: Math.max(0, options.length - 1),
            min: 0,
            name,
            onBlur,
            /** Calls `onChange` with the enum's value. */
            onChange: (event, index) => {
              if (typeof index === "number")
                onChange?.(event, options[index].value);
            },
            slotProps: inputSlotProps,
            step: null,
            value: value === undefined ? undefined : toIndex(value),
          }
        )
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
      slots={{ root: FormEnumSliderRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumSlider;
