"use client";

import CoordinateField, {
  CoordinateFieldProps,
} from "@forest/ui/components/CoordinateField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import type {
  CoordinateFormat,
  CoordinateFormatType,
} from "@forest/ui/utils/coordinates";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  focusFirstInput,
  FormFieldController,
  FormFieldControllerProps,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formCoordinateFieldClasses, {
  formCoordinateFieldName,
} from "./formCoordinateFieldClasses";

/**
 * Props for the parts of a `FormCoordinateField`: the `TextField`'s slots
 * (decimal format only), and the field's `infoLabel`, `label`, `helperText`,
 * `reset` and `gutter`.
 */
export type FormCoordinateFieldSlotProps = NonNullable<
  CoordinateFieldProps<"decimal">["slotProps"]
> &
  FormFieldSlotProps;

/**
 * FormCoordinateField props. Other props go to `CoordinateField`.
 */
export interface FormCoordinateFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  Format extends CoordinateFormat = "decimal",
>
  extends
    ExplicitOmit<
      FormFieldControllerProps<TFieldValues, TName, TTransformedValues>,
      "containedHelperText" | "group" | "render" | "slotProps" | "slots"
    >,
    ExplicitOmit<
      CoordinateFieldProps<Format>,
      | "classes"
      | "className"
      | "color"
      | "defaultValue"
      | "disabled"
      | "error"
      | "helperText"
      | "id"
      | "inputRef"
      | "label"
      | "name"
      | "onChange"
      | "ref"
      | "slotProps"
      | "sx"
      | "value"
    > {
  /**
   * Makes the input fill the field's column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The coordinate, under `disableController`. Otherwise react-hook-form's
   * value is shown.
   */
  value?: CoordinateFormatType<Format>;
  /**
   * Called with the new coordinate, after react-hook-form's `onChange`.
   */
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: CoordinateFormatType<Format>
  ) => void;
  /**
   * Props for the `TextField`'s slots in the decimal format, and for the
   * field's `InfoLabel`, `<label>` and `FormHelperText`.
   */
  slotProps?: FormCoordinateFieldSlotProps;
}

/**
 * Themed root element of the `FormCoordinateField` component.
 */
const FormCoordinateFieldRoot = styled(FormField, {
  name: formCoordinateFieldName,
  slot: "root",
})({});

/**
 * The group around the inputs of the `DMS` and `DDM` formats.
 */
const FormCoordinateFieldGroup = styled("div", {
  name: formCoordinateFieldName,
  slot: "group",
})({});

/**
 * Forest UI's `CoordinateField`, bound to a react-hook-form field holding
 * a coordinate in `format`, in an `InfoLabel` with a helper text under it.
 * In the `DMS` and `DDM` formats the label names the group of inputs, and
 * focusing the field focuses the degrees.
 *
 * @example
 * ```tsx
 * <FormCoordinateField control={control} direction="lat" info={null} label="Latitude" name="lat" />
 * ```
 */
function FormCoordinateField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
  Format extends CoordinateFormat = "decimal",
>(
  inProps: FormCoordinateFieldProps<
    TFieldValues,
    TName,
    TTransformedValues,
    Format
  >
) {
  /** Props merged with theme default props for `formCoordinateFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formCoordinateFieldName,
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
    format,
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
    variant = "outlined",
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
  /** Whether the format has several inputs. */
  const group = format !== undefined && format !== "decimal";

  return (
    <FormFieldController
      className={[formCoordinateFieldClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      classes={classes}
      containedHelperText={variant !== "standard"}
      control={control}
      defaultValue={defaultValue}
      disableController={disableController}
      disableDeepLink={disableDeepLink}
      disabled={disabled}
      exact={exact}
      group={group}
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
      render={({ field, ids, describedBy, severity, error, disabled }) => {
        /** The coordinate input. */
        const input = (
          <CoordinateField<Format>
            {...inputProps}
            color={severity}
            disabled={disabled}
            error={error}
            format={format}
            fullWidth={fullWidth}
            id={ids.inputId}
            inputRef={group ? undefined : field?.ref}
            label={hideInfo ? label : undefined}
            name={field?.name ?? name}
            onBlur={(event) => {
              field?.onBlur();
              onBlur?.(event);
            }}
            onChange={(event, coordinate) => {
              field?.onChange(coordinate);
              onChange?.(event, coordinate);
            }}
            slotProps={{
              ...inputSlotProps,
              htmlInput: mergeSlotProps(inputSlotProps.htmlInput, {
                "aria-describedby": describedBy,
              }),
            }}
            value={field ? field.value : value}
            variant={variant}
          />
        );
        return group ? (
          <FormCoordinateFieldGroup
            aria-describedby={describedBy}
            aria-labelledby={hideInfo ? undefined : ids.labelId}
            className={formCoordinateFieldClasses.group}
            ref={focusFirstInput(field?.ref)}
            role="group"
          >
            {input}
          </FormCoordinateFieldGroup>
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
      slots={{ root: FormCoordinateFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormCoordinateField;
