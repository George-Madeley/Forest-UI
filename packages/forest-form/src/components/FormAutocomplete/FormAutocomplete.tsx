"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import Autocomplete, {
  AutocompleteProps,
  AutocompleteValue,
} from "@mui/material/Autocomplete";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ReactNode } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FieldBindingArgs,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formAutocompleteClasses, {
  formAutocompleteName,
} from "./formAutocompleteClasses";

/**
 * The `Autocomplete` props a `FormAutocomplete` passes on.
 */
export type FormAutocompleteInputProps<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
> = ExplicitOmit<
  AutocompleteProps<Value, Multiple, DisableClearable, FreeSolo>,
  | "classes"
  | "className"
  | "defaultValue"
  | "disabled"
  | "id"
  | "onChange"
  | "ref"
  | "renderInput"
  | "slotProps"
  | "sx"
  | "value"
>;

/**
 * Props for the `Autocomplete`'s slots and its `textField`.
 */
export type FormAutocompleteInputSlotProps<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
> = NonNullable<
  AutocompleteProps<Value, Multiple, DisableClearable, FreeSolo>["slotProps"]
> & {
  /** Props for the `TextField` holding the input. */
  textField?: Partial<TextFieldProps>;
};

/**
 * Props for the parts of a `FormAutocomplete`: the `Autocomplete`'s slots,
 * its `textField`, and the field's `infoLabel`, `label`, `helperText`,
 * `reset` and `gutter`.
 */
export type FormAutocompleteSlotProps<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
> = FormAutocompleteInputSlotProps<
  Value,
  Multiple,
  DisableClearable,
  FreeSolo
> &
  FormFieldSlotProps;

/**
 * What `renderAutocomplete` renders.
 */
export interface FormAutocompleteRenderProps<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
> extends FormAutocompleteInputProps<
  Value,
  Multiple,
  DisableClearable,
  FreeSolo
> {
  /** The value, under `disableController`. */
  value?: AutocompleteValue<Value, Multiple, DisableClearable, FreeSolo>;
  /** Called with the new value. */
  onChange?: AutocompleteProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo
  >["onChange"];
  /** Props for the `Autocomplete`'s slots and its `textField`. */
  slotProps?: FormAutocompleteInputSlotProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo
  >;
  /** The field's label, shown in the `TextField` with `hideInfo`. */
  label?: ReactNode;
  /** Shows `label` in the `TextField`, as there is no `InfoLabel`. */
  hideInfo?: boolean;
  /** The input's name, under `disableController`. */
  name?: string;
}

/**
 * Renders an `Autocomplete` for a `Form*` field, with the field's ids,
 * severity and binding.
 *
 * @param args - The field's render arguments.
 * @param props - The `Autocomplete`'s props.
 * @returns The `Autocomplete`.
 */
export function renderAutocomplete<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  props: FormAutocompleteRenderProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo
  >
) {
  /** The field's binding, ids and state. */
  const { field, ids, describedBy, severity, error, disabled } = args;
  /** The `Autocomplete`'s own props. */
  const {
    hideInfo,
    label,
    multiple,
    name,
    onBlur,
    onChange,
    slotProps = {},
    value,
    ...autocompleteProps
  } = props;
  /** The `TextField`'s props, and the `Autocomplete`'s slots. */
  const { textField, ...autocompleteSlotProps } = slotProps;
  return (
    <Autocomplete<Value, Multiple, DisableClearable, FreeSolo>
      {...autocompleteProps}
      disabled={disabled}
      id={ids.inputId}
      multiple={multiple}
      onBlur={(event) => {
        field?.onBlur();
        onBlur?.(event);
      }}
      onChange={(event, next, reason, details) => {
        field?.onChange(next);
        onChange?.(event, next, reason, details);
      }}
      renderInput={(params) => (
        <TextField
          {...textField}
          {...params}
          color={severity}
          error={error}
          inputRef={field?.ref}
          label={hideInfo ? label : undefined}
          name={field?.name ?? name}
          slotProps={{
            ...textField?.slotProps,
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              "aria-describedby": describedBy,
            },
          }}
        />
      )}
      slotProps={autocompleteSlotProps}
      value={
        ((field ? field.value : value) ??
          (multiple ? [] : null)) as AutocompleteValue<
          Value,
          Multiple,
          DisableClearable,
          FreeSolo
        >
      }
    />
  );
}

/**
 * FormAutocomplete props. Other props go to MUI's `Autocomplete`.
 */
export interface FormAutocompleteProps<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    FormAutocompleteInputProps<Value, Multiple, DisableClearable, FreeSolo> {
  /**
   * Makes the input fill the field's column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The value, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: AutocompleteValue<Value, Multiple, DisableClearable, FreeSolo>;
  /**
   * Called with the new value, after react-hook-form's `onChange`.
   */
  onChange?: AutocompleteProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo
  >["onChange"];
  /**
   * Props for the `Autocomplete`'s slots, its `textField`, and the field's
   * `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormAutocompleteSlotProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo
  >;
}

/**
 * Themed root element of the `FormAutocomplete` component.
 */
const FormAutocompleteRoot = styled(FormField, {
  name: formAutocompleteName,
  slot: "root",
})({});

/**
 * MUI's `Autocomplete`, bound to a react-hook-form field, in an
 * `InfoLabel` with a helper text under it. The field holds the chosen
 * option, `null`, or with `multiple` a list of options.
 *
 * @example
 * ```tsx
 * <FormAutocomplete control={control} info={null} label="Site" name="site" options={sites} />
 * ```
 */
function FormAutocomplete<
  Value,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  inProps: FormAutocompleteProps<
    Value,
    Multiple,
    DisableClearable,
    FreeSolo,
    TFieldValues,
    TName,
    TTransformedValues
  >
) {
  /** Props merged with theme default props for `formAutocompleteName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formAutocompleteName,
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

  return (
    <FormFieldController
      className={[formAutocompleteClasses.root, className]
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
        renderAutocomplete(args, {
          ...inputProps,
          hideInfo,
          fullWidth,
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
      slots={{ root: FormAutocompleteRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormAutocomplete;
