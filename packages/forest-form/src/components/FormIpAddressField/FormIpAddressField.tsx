"use client";

import IpAddressField, {
  defaultIpAddressFieldLabels,
  IpAddressFieldProps,
} from "@forest/ui/components/IpAddressField";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { isCidr, isIpv4, isIpv6 } from "@forest/ui/utils/network";
import { styled, useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { ChangeEvent } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import {
  FormFieldController,
  FormFieldControllerProps,
  withValidate,
} from "../FormController";
import FormField, { FormFieldSlotProps } from "../FormField";
import formIpAddressFieldClasses, {
  formIpAddressFieldName,
} from "./formIpAddressFieldClasses";

/**
 * Props for the parts of a `FormIpAddressField`: the `TextField`'s slots,
 * and the field's `infoLabel`, `label`, `helperText`, `reset` and `gutter`.
 */
export type FormIpAddressFieldSlotProps = NonNullable<
  IpAddressFieldProps["slotProps"]
> &
  FormFieldSlotProps;

/**
 * FormIpAddressField props. Other props go to `IpAddressField`.
 */
export interface FormIpAddressFieldProps<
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
      IpAddressFieldProps,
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
   * Makes the field fill its column.
   * @default true
   */
  fullWidth?: boolean;
  /**
   * The text, under `disableController`. Otherwise react-hook-form's value
   * is shown.
   */
  value?: string;
  /**
   * Called with the new text, after react-hook-form's `onChange`.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;
  /**
   * Props for the `TextField`'s slots, and for the field's `InfoLabel`,
   * `<label>` and `FormHelperText`.
   */
  slotProps?: FormIpAddressFieldSlotProps;
}

/**
 * Themed root element of the `FormIpAddressField` component.
 */
const FormIpAddressFieldRoot = styled(FormField, {
  name: formIpAddressFieldName,
  slot: "root",
})({});

/**
 * Forest UI's `IpAddressField`, bound to a string react-hook-form field,
 * in an `InfoLabel` with a helper text under it. A text that isn't a valid
 * address, or block with `allowCidr`, fails validation with the field's
 * `labels` message; leave it empty unless `rules` has `required`.
 *
 * @example
 * ```tsx
 * <FormIpAddressField control={control} info={null} label="Gateway" name="gateway" />
 * ```
 */
function FormIpAddressField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormIpAddressFieldProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formIpAddressFieldName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formIpAddressFieldName,
  });
  /** The field's layout and binding props; the rest go to the input. */
  const {
    allowCidr = false,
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
    ipv6 = false,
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
  /** The message of a text that isn't an address. */
  const invalid = { ...defaultIpAddressFieldLabels, ...labels }[
    ipv6
      ? allowCidr
        ? "invalidIpv6Cidr"
        : "invalidIpv6"
      : allowCidr
        ? "invalidCidr"
        : "invalid"
  ];

  return (
    <FormFieldController
      className={[formIpAddressFieldClasses.root, className]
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
        <IpAddressField
          {...inputProps}
          allowCidr={allowCidr}
          color={severity}
          disabled={disabled}
          error={error}
          fullWidth={fullWidth}
          helperText={false}
          id={ids.inputId}
          inputRef={field?.ref}
          ipv6={ipv6}
          label={hideInfo ? label : undefined}
          labels={labels}
          name={field?.name ?? name}
          onBlur={(event) => {
            field?.onBlur();
            onBlur?.(event);
          }}
          onChange={(event, text) => {
            field?.onChange(text);
            onChange?.(event, text);
          }}
          slotProps={{
            ...inputSlotProps,
            htmlInput: mergeSlotProps(inputSlotProps.htmlInput, {
              "aria-describedby": describedBy,
            }),
          }}
          value={(field ? field.value : value) ?? ""}
          variant={variant}
        />
      )}
      rules={withValidate<TFieldValues, TName>(
        rules,
        "format",
        (text) =>
          typeof text !== "string" ||
          text === "" ||
          (ipv6
            ? allowCidr
              ? isCidr(text, 6)
              : isIpv6(text)
            : allowCidr
              ? isCidr(text)
              : isIpv4(text)) ||
          invalid
      )}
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
      slots={{ root: FormIpAddressFieldRoot }}
      strictFields={strictFields}
      sx={sx}
    />
  );
}

export default FormIpAddressField;
