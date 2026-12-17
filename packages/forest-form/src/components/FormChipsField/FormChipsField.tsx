"use client";

import ChipsField, {
  ChipsFieldProps,
  ChipsFieldSlotProps,
} from "@forest/ui/components/ChipsField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { SyntheticEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formChipsFieldClasses, {
  formChipsFieldName,
} from "./formChipsFieldClasses";

/**
 * Props for the parts of a `FormChipsField`: the `ChipsField`'s `textField` and
 * `chip`, and the field's `infoLabel`, `label`, `helperText`, `reset` and
 * `gutter`.
 */
export type FormChipsFieldSlotProps = ChipsFieldSlotProps & FormFieldSlotProps;

/**
 * FormChipsField props. Other props go to `ChipsField`.
 */
export interface FormChipsFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      ChipsFieldProps,
      | "classes"
      | "className"
      | "defaultValue"
      | "disabled"
      | "error"
      | "helperText"
      | "id"
      | "label"
      | "onChange"
      | "ref"
      | "slotProps"
      | "sx"
      | "value"
    > {
  /**
   * Makes the field fill its column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The entries, under `disableController`. Otherwise react-hook-form's
   * value is shown.
   */
  value?: string[];
  /**
   * Called with the new entries, after react-hook-form's `onChange`.
   */
  onChange?: (event: SyntheticEvent, value: string[]) => void;
  /**
   * Props for the `ChipsField`'s `textField` and `chip`, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormChipsFieldSlotProps;
}

/**
 * Themed root element of the `FormChipsField` component.
 */
const FormChipsFieldRoot = styled(FormField, {
  name: formChipsFieldName,
  slot: "root",
})({});

/**
 * Forest UI's `ChipsField`, bound to a react-hook-form field holding a
 * list of strings, in an `InfoLabel` with a helper text under it. The
 * message for a typed entry that `validate` rejects stays in the field,
 * as it is about the text being typed, not the field's value.
 *
 * @example
 * ```tsx
 * <FormChipsField control={control} info={null} label="Tags" name="tags" />
 * ```
 */
function FormChipsField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormChipsFieldProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formChipsFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formChipsFieldName,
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
    fullWidth = true,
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
  /** The `TextField`'s props. */
  const textFieldProps = inputSlotProps.textField;

  return (
    <FormFieldController
      className={[formChipsFieldClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      classes={classes}
      containedHelperText={textFieldProps?.variant !== "standard"}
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
      render={({ field, ids, describedBy, severity, error, disabled }) => (
        <ChipsField
          {...inputProps}
          disabled={disabled}
          error={error}
          fullWidth={fullWidth}
          helperText={false}
          id={ids.inputId}
          label={hideInfo ? label : undefined}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event, entries) => {
            field?.onChange(entries);
            onChange?.(event, entries);
          }}
          slotProps={{
            ...inputSlotProps,
            textField: {
              color: severity,
              ...textFieldProps,
              inputRef: field?.ref,
              name: field?.name ?? name,
              slotProps: {
                ...textFieldProps?.slotProps,
                htmlInput: mergeSlotProps(
                  textFieldProps?.slotProps?.htmlInput,
                  { "aria-describedby": describedBy }
                ),
              },
            },
          }}
          value={(field ? field.value : value) ?? []}
        />
      )}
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
      slots={{ root: FormChipsFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormChipsField;
