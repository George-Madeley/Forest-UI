"use client";

import type { EnumDetails, EnumValue } from "@forest/ui/modules/labels";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { AutocompleteValue } from "@mui/material/Autocomplete";
import { styled, useThemeProps } from "@mui/material/styles";
import { SyntheticEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { enumOptions, FormEnumFieldProps } from "../../utils/options";
import {
  FormAutocompleteInputProps,
  FormAutocompleteSlotProps,
  renderAutocomplete,
} from "../FormAutocomplete";
import {
  FormFieldController,
  FormFieldControllerProps,
  mapFieldValue,
} from "../FormController";
import FormField from "../FormField";
import formEnumAutocompleteClasses, {
  formEnumAutocompleteName,
} from "./formEnumAutocompleteClasses";

/**
 * What a `FormEnumAutocomplete` holds: the enum's value or `null`, or with
 * `multiple` a list of its values.
 */
export type FormEnumAutocompleteValue<
  TValue extends EnumValue,
  Multiple extends boolean | undefined,
> = Multiple extends true ? TValue[] : TValue | null;

/**
 * FormEnumAutocomplete props. Other props go to the input.
 */
export interface FormEnumAutocompleteProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      FormAutocompleteInputProps<
        EnumDetails<TValue>,
        Multiple,
        DisableClearable,
        false
      >,
      "freeSolo" | "options"
    >,
    FormEnumFieldProps<TValue> {
  /**
   * Makes the input fill the field's column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The value, under `disableController`. Otherwise react-hook-form's
   * value is shown.
   */
  value?: FormEnumAutocompleteValue<TValue, Multiple>;
  /**
   * Called with the new value, after react-hook-form's `onChange`.
   */
  onChange?: (
    event: SyntheticEvent,
    value: FormEnumAutocompleteValue<TValue, Multiple>
  ) => void;
  /**
   * Props for the `Autocomplete`'s slots, its `textField`, and the field's
   * `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormAutocompleteSlotProps<
    EnumDetails<TValue>,
    Multiple,
    DisableClearable,
    false
  >;
}

/**
 * Themed root element of the `FormEnumAutocomplete` component.
 */
const FormEnumAutocompleteRoot = styled(FormField, {
  name: formEnumAutocompleteName,
  slot: "root",
})({});

/**
 * An `Autocomplete` offering the entries of an enum's labels, bound to a
 * react-hook-form field holding the enum's value or `null`, or with
 * `multiple` a list of its values, in an `InfoLabel` with a helper text
 * under it.
 *
 * @example
 * ```tsx
 * <FormEnumAutocomplete control={control} info={null} label="Region" labels={getEnumLabel(Region)} name="region" />
 * ```
 */
function FormEnumAutocomplete<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  TValue extends EnumValue = EnumValue,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
>(
  inProps: FormEnumAutocompleteProps<
    TFieldValues,
    TName,
    TTransformedValues,
    TValue,
    Multiple,
    DisableClearable
  >
) {
  /** Props merged with theme default props for `formEnumAutocompleteName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formEnumAutocompleteName,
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
    fullWidth = true,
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
  /** The enum's entries, in order. */
  const options = enumOptions(labels, { filter });
  /**
   * The entries of the field's value.
   *
   * @param enumValue - The enum's value, or a list of its values.
   * @returns The entry, or entries.
   */
  const toDetails = (enumValue: unknown) => {
    /**
     * The entry of a value.
     *
     * @param one - The value.
     * @returns Its entry, or `null`.
     */
    const find = (one: unknown) =>
      options.find((option) => option.value === one) ?? null;
    return (
      Array.isArray(enumValue)
        ? enumValue.map(find).filter((detail) => detail !== null)
        : find(enumValue)
    ) as AutocompleteValue<
      EnumDetails<TValue>,
      Multiple,
      DisableClearable,
      false
    >;
  };
  /**
   * The field's value of the chosen entries.
   *
   * @param details - The chosen entry, or entries.
   * @returns The enum's value, or values.
   */
  const toValue = (
    details: AutocompleteValue<
      EnumDetails<TValue>,
      Multiple,
      DisableClearable,
      false
    >
  ) =>
    (Array.isArray(details)
      ? details.map((detail) => detail.value)
      : (details?.value ?? null)) as FormEnumAutocompleteValue<
      TValue,
      Multiple
    >;

  return (
    <FormFieldController
      className={[formEnumAutocompleteClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      classes={classes}
      containedHelperText={inputSlotProps.textField?.variant !== "standard"}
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
      render={(args) =>
        renderAutocomplete(mapFieldValue(args, toDetails, toValue), {
          /** Shows the entry's label. */
          getOptionLabel: (detail) => detail.label,
          /** Matches entries by value. */
          isOptionEqualToValue: (option, chosen) =>
            option.value === chosen.value,
          ...inputProps,
          hideInfo,
          fullWidth,
          label,
          name,
          onBlur,
          /** Calls `onChange` with the enum's value. */
          onChange: (event, details) => onChange?.(event, toValue(details)),
          options,
          slotProps: inputSlotProps,
          value: value === undefined ? undefined : toDetails(value),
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
      slots={{ root: FormEnumAutocompleteRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormEnumAutocomplete;
