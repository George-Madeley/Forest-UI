"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import MenuItem from "@mui/material/MenuItem";
import { styled, useThemeProps } from "@mui/material/styles";
import { Children, PropsWithChildren, ReactNode } from "react";
import { FieldPath, FieldValues } from "react-hook-form";

import { FormFieldController } from "../Controller";
import FormField from "../FormField";
import { FormTextFieldProps, renderTextField } from "../FormTextField";
import formSelectClasses, { formSelectName } from "./formSelectClasses";

/**
 * An option of a `FormSelect`. A labels collection's entries
 * (`EnumLabelCollection` from `@forest/ui/modules/labels`) are options.
 */
export interface FormSelectOption {
  /** The value the field takes when the option is chosen. */
  value: string | number;
  /** The option's text. */
  label: ReactNode;
  /** The option's React key. @default `value` */
  key?: string;
  /** Whether the option can't be chosen. */
  disabled?: boolean;
}

/**
 * FormSelect props. Other props go to MUI's `TextField`, which renders the
 * select.
 */
export interface FormSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> extends ExplicitOmit<
  FormTextFieldProps<TFieldValues, TName, TTransformedValues>,
  "select"
> {
  /**
   * The options, e.g. a labels collection. `MenuItem`s passed as
   * `children` follow them.
   */
  options?: Iterable<FormSelectOption>;
}

/**
 * Themed root element of the `FormSelect` component.
 */
const FormSelectRoot = styled(FormField, {
  name: formSelectName,
  slot: "root",
})({});

/**
 * A select bound to a react-hook-form field, in an `InfoLabel` with a
 * helper text under it, taking its options from a labels collection or a
 * list.
 *
 * @example
 * ```tsx
 * <FormSelect control={control} label="Mode" name="mode" options={ModeLabels} />
 * ```
 */
function FormSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  inProps: PropsWithChildren<
    FormSelectProps<TFieldValues, TName, TTransformedValues>
  >
) {
  /** Props merged with theme default props for `formSelectName`. */
  const themedProps = useThemeProps({ props: inProps, name: formSelectName });
  /** The field's layout and binding props; the rest go to `TextField`. */
  const {
    children,
    classes,
    className,
    control,
    defaultValue,
    disableController,
    disabled,
    disableLabel,
    exact,
    fullWidth = true,
    helperText,
    id,
    info,
    label,
    labelAlign,
    name,
    options = [],
    ref,
    rules,
    severity,
    shouldUnregister,
    slotProps = {},
    sx,
    variant = "outlined",
    ...textFieldProps
  } = themedProps;
  /** The field's slot props, and the `TextField`'s. */
  const {
    helperText: helperTextSlotProps,
    infoLabel: infoLabelSlotProps,
    label: labelSlotProps,
    ...textFieldSlotProps
  } = slotProps;

  return (
    <FormFieldController
      className={[formSelectClasses.root, className].filter(Boolean).join(" ")}
      classes={classes}
      containedHelperText={variant !== "standard"}
      control={control}
      defaultValue={defaultValue}
      disableController={disableController}
      disableLabel={disableLabel}
      disabled={disabled}
      exact={exact}
      helperText={helperText}
      id={id}
      info={info}
      label={label}
      labelAlign={labelAlign}
      name={name}
      ref={ref}
      render={(args) =>
        renderTextField(args, {
          ...textFieldProps,
          children: [
            ...Array.from(options, (option) => (
              <MenuItem
                disabled={option.disabled}
                key={option.key ?? option.value}
                value={option.value}
              >
                {option.label}
              </MenuItem>
            )),
            ...Children.toArray(children),
          ],
          disableLabel,
          fullWidth,
          label,
          name,
          select: true,
          slotProps: textFieldSlotProps,
          variant,
        })
      }
      rules={rules}
      severity={severity}
      shouldUnregister={shouldUnregister}
      slotProps={{
        helperText: helperTextSlotProps,
        infoLabel: infoLabelSlotProps,
        label: labelSlotProps,
      }}
      slots={{ root: FormSelectRoot }}
      sx={sx}
    />
  );
}

export default FormSelect;
