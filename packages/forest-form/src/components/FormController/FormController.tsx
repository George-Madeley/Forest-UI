"use client";

import routerContext from "@forest/ui/contexts/routerContext";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import {
  ComponentType,
  Fragment,
  PropsWithChildren,
  ReactNode,
  Ref,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldPathValue,
  FieldValues,
  RefCallBack,
  useController,
  UseControllerProps,
  useFormContext,
  UseFormReturn,
  UseFormStateReturn,
  Validate,
} from "react-hook-form";

import useFieldSeverity from "../../hooks/useFieldSeverity";
import {
  getFormSeverityStore,
  RegisteredField,
} from "../../utils/formSeverityStore";
import FormField, {
  FieldIds,
  focusFieldInput,
  FormFieldClasses,
  FormFieldLayoutProps,
  FormFieldProps,
  getDescribedBy,
  getFieldIds,
} from "../FormField";
import { FieldSeverity } from "../FormHelperText";
import formControllerClasses, {
  formControllerName,
} from "./formControllerClasses";

/**
 * What a field's `render` gets: the react-hook-form binding, and what the
 * field shows.
 */
export interface FieldRenderArgs<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  /** The field's value and handlers, to spread onto the input. */
  field: ControllerRenderProps<TFieldValues, TName>;
  /** The field's error, and whether it is dirty or touched. */
  fieldState: ControllerFieldState;
  /** The form's state. */
  formState: UseFormStateReturn<TFieldValues>;
  /** The ids of the field's input, label and helper text. */
  ids: FieldIds;
  /**
   * The input's `aria-describedby`: the helper text's id while there is
   * one.
   */
  describedBy?: string;
  /** The field's severity: `error` while it has an error. */
  severity?: FieldSeverity;
  /** Whether the field has an error, for the input's `error` prop. */
  error: boolean;
  /** Whether the field is disabled. */
  disabled: boolean;
  /** The message under the field: its error's, else `helperText`. */
  helperText?: ReactNode;
}

/**
 * Props every `Form*` field shares with `FormController`: the react-hook-form
 * binding, the field's id, and its layout.
 */
export interface FormFieldBaseProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>
  extends
    UseControllerProps<TFieldValues, TName, TTransformedValues>,
    FormFieldLayoutProps {
  /**
   * The field's id, on its root, for deep links such as `#mode`. Its input,
   * label and helper text get ids derived from it.
   * @default `name` with each `.` replaced by `_`, e.g. `wifi_ssid`
   */
  id?: string;
  /**
   * Classes added to the `FormField`'s slots.
   */
  classes?: Partial<FormFieldClasses>;
  /**
   * Class added to the root.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
  /**
   * Throws, rather than logs a warning, when the field differs from the form's
   * field definitions (`useFormErrorNotifier`'s `fields`): it has none, its
   * `label` differs, or it renders on another page than its `route`. Set it for
   * every field in the theme, under `ForestFormController`.
   * @default false
   */
  strictFields?: boolean;
  /**
   * Components used for the field's parts.
   */
  slots?: {
    /**
     * The root, a `FormField` or a styled one. The `Form*` fields pass
     * their own, so their theme's `styleOverrides` apply.
     */
    root?: ComponentType<PropsWithChildren<FormFieldProps>>;
  };
}

/**
 * FormController props.
 */
export interface FormControllerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> extends FormFieldBaseProps<TFieldValues, TName, TTransformedValues> {
  /**
   * Renders the field's input, given its binding, ids and state.
   */
  render: (args: FieldRenderArgs<TFieldValues, TName>) => ReactNode;
  /**
   * Indents the helper text to line up with an outlined or filled field's
   * text.
   * @default false
   */
  containedHelperText?: boolean;
  /**
   * The field is a group of inputs: its label names the group through
   * `ids.labelId`, which the group's `aria-labelledby` must use.
   * @default false
   */
  group?: boolean;
}

/**
 * Themed root element of the `FormController` component.
 */
const FormControllerRoot = styled(FormField, {
  name: formControllerName,
  slot: "root",
})({});

/**
 * The default id of a field.
 *
 * @param name - The field's path, e.g. `wifi.ssid`.
 * @returns The path with each `.` replaced by `_`, e.g. `wifi_ssid`.
 */
export const fieldId = (name: string) => name.replaceAll(".", "_");

/**
 * react-hook-form's `Controller`, with the field's layout: it binds the
 * field, wraps it in an `InfoLabel` and a helper text, and passes its id,
 * error, severity and disabled state down once. An error replaces
 * `helperText` with its message and makes the severity `error`.
 *
 * @example
 * ```tsx
 * <FormController
 *   control={control}
 *   label="PIN"
 *   name="pin"
 *   render={({ field, ids }) => (
 *     <OtpField
 *       id={ids.inputId}
 *       onChange={(_, value) => field.onChange(value)}
 *       value={field.value}
 *     />
 *   )}
 * />
 * ```
 */
function FormController<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormControllerProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formControllerName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formControllerName,
  });
  /** The binding props, and the layout props for the `FormField`. */
  const {
    control,
    defaultValue,
    disabled: disabledProp,
    exact,
    helperText: helperTextProp,
    id = fieldId(themedProps.name),
    name,
    render,
    rules,
    severity: severityProp,
    shouldUnregister,
    slots,
    strictFields,
    ...layoutProps
  } = themedProps;
  /** The root component. */
  const Root = slots?.root ?? FormControllerRoot;
  /** The field's binding and state. */
  const { field, fieldState, formState } = useController({
    control,
    defaultValue,
    disabled: disabledProp,
    exact,
    name,
    rules,
    shouldUnregister,
  });
  /** The form, when the field is inside its `FormProvider`. */
  const form: UseFormReturn<TFieldValues, unknown, TTransformedValues> | null =
    useFormContext();
  /** The form's control. */
  const formControl = control ?? form?.control;
  /** The field's severity from the form's severity store. */
  const fieldSeverity = useFieldSeverity(name, formControl);
  useRegisterField(formControl, name, {
    id,
    label: layoutProps.label,
    strict: strictFields,
  });
  /** The field's severity. */
  const severity = fieldState.invalid
    ? "error"
    : (fieldSeverity?.severity ?? severityProp);
  /** Whether the field has an error. */
  const error = severity === "error";
  /** The message under the field. */
  const helperText =
    (fieldState.invalid ? fieldState.error?.message : fieldSeverity?.message) ||
    helperTextProp;
  /** Whether the field is disabled. */
  const disabled = field.disabled ?? false;
  /** The ids of the field's parts. */
  const ids = getFieldIds(id);
  /** Whether to focus the remounted input. */
  const focusAfterReset = useRef(false);
  /** Counts the resets, to remount inputs that keep state of their own. */
  const [resets, setResets] = useState(0);
  /** Resets the field to its default value and focuses it. */
  const onReset =
    form && (!control || control === form.control)
      ? () => {
          form.resetField(name);
          setResets((count) => count + 1);
          focusAfterReset.current = true;
        }
      : undefined;

  useEffect(() => {
    if (!focusAfterReset.current) return;
    focusAfterReset.current = false;
    form?.setFocus(name);
    /** The field, whose input `setFocus` can't reach without a ref. */
    const root = document.getElementById(id);
    if (root && !root.contains(document.activeElement)) focusFieldInput(root);
  });

  return (
    <Root
      {...layoutProps}
      className={[formControllerClasses.root, layoutProps.className]
        .filter(Boolean)
        .join(" ")}
      dirty={fieldState.isDirty}
      disabled={disabled}
      helperText={helperText}
      id={id}
      onReset={onReset}
      severity={severity}
    >
      <Fragment key={resets}>
        {render({
          field,
          fieldState,
          formState,
          ids,
          describedBy: getDescribedBy(ids, helperText, severity),
          severity,
          error,
          disabled,
          helperText,
        })}
      </Fragment>
    </Root>
  );
}

/**
 * Records a field's id, label and page in its form's store, for
 * notifications about it, and checks it against the form's definitions.
 *
 * @param control - The form's `control`, if any.
 * @param name - The field's name.
 * @param field - The field's id and label, and whether it is strict.
 */
function useRegisterField<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues,
>(
  control: Control<TFieldValues, TContext, TTransformedValues> | undefined,
  name: string,
  field: ExplicitOmit<RegisteredField, "pathname">
) {
  /** The app's router, if any. */
  const router = useContext(routerContext);
  useEffect(() => {
    if (!control) return;
    getFormSeverityStore(control).registerField(name, {
      ...field,
      pathname: router?.pathname ?? window.location.pathname,
    });
  });
}

/**
 * What a `FormFieldController`'s `render` gets: a `FormController`'s arguments,
 * without the react-hook-form binding under `disableController`.
 */
export interface FieldBindingArgs<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends ExplicitOmit<
  FieldRenderArgs<TFieldValues, TName>,
  "field" | "fieldState" | "formState"
> {
  /** The binding, unless `disableController` is set. */
  field?: ControllerRenderProps<TFieldValues, TName>;
}

/**
 * FormFieldController props.
 */
export interface FormFieldControllerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> extends FormFieldBaseProps<TFieldValues, TName, TTransformedValues> {
  /**
   * Leaves react-hook-form out: the field keeps its layout, and takes its
   * value, `severity` and `helperText` from its props.
   * @default false
   */
  disableController?: boolean;
  /**
   * Renders the field's input.
   */
  render: (args: FieldBindingArgs<TFieldValues, TName>) => ReactNode;
  /**
   * Indents the helper text to line up with an outlined or filled field's
   * text.
   * @default false
   */
  containedHelperText?: boolean;
  /**
   * The field is a group of inputs: its label names the group through
   * `ids.labelId`, which the group's `aria-labelledby` must use.
   * @default false
   */
  group?: boolean;
}

/**
 * Renders a field through `FormController`, or, with `disableController`, in a
 * `FormField` that takes its state from props. Every `Form*` field is built
 * on it; use it to make your own.
 */
export function FormFieldController<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(props: FormFieldControllerProps<TFieldValues, TName, TTransformedValues>) {
  return props.disableController ? (
    <PropsField {...props} />
  ) : (
    <FormController {...props} />
  );
}

/**
 * A `FormFieldController` under `disableController`: a `FormField` that
 * takes its state from props, and from the form's severity store when
 * given its `control` or inside its `FormProvider`.
 */
function PropsField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(inProps: FormFieldControllerProps<TFieldValues, TName, TTransformedValues>) {
  /** Props merged with theme default props for `formControllerName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formControllerName,
  });
  /** The layout props; the binding props go unused. */
  const {
    classes,
    className,
    containedHelperText,
    disabled = false,
    group,
    disableDeepLink,
    hideInfo,
    gutterPosition,
    helperText: helperTextProp,
    hideReset,
    id = fieldId(themedProps.name),
    info,
    label,
    labelAlign,
    ref,
    render,
    severity: severityProp,
    showDirty,
    slotProps,
    slots,
    sx,
  } = themedProps;
  /** The form, when the field is inside its `FormProvider`. */
  const form: UseFormReturn<TFieldValues, unknown, TTransformedValues> | null =
    useFormContext();
  /** The form's control. */
  const control = themedProps.control ?? form?.control;
  /** The field's severity from the form's severity store. */
  const fieldSeverity = useFieldSeverity(themedProps.name, control);
  useRegisterField(control, themedProps.name, {
    id,
    label,
    strict: themedProps.strictFields,
  });
  /** The field's severity. */
  const severity = fieldSeverity?.severity ?? severityProp;
  /** The message under the field. */
  const helperText = fieldSeverity?.message || helperTextProp;
  /** The root component. */
  const Root = slots?.root ?? FormField;
  /** The ids of the field's parts. */
  const ids = getFieldIds(id);
  return (
    <Root
      className={className}
      classes={classes}
      containedHelperText={containedHelperText}
      disableDeepLink={disableDeepLink}
      disabled={disabled}
      group={group}
      gutterPosition={gutterPosition}
      helperText={helperText}
      hideInfo={hideInfo}
      hideReset={hideReset}
      id={id}
      info={info}
      label={label}
      labelAlign={labelAlign}
      ref={ref}
      severity={severity}
      showDirty={showDirty}
      slotProps={slotProps}
      sx={sx}
    >
      {render({
        ids,
        describedBy: getDescribedBy(ids, helperText, severity),
        severity,
        error: severity === "error",
        disabled,
        helperText,
      })}
    </Root>
  );
}

/**
 * Gives react-hook-form a field's element to focus when it is a group, such
 * as a code's boxes: focusing the field focuses the group's checked or pressed
 * option, else its first input.
 *
 * @param ref - The field's `field.ref`.
 * @returns A ref for the group's root element.
 */
export const focusFirstInput =
  (ref?: RefCallBack) => (element: HTMLElement | null) =>
    ref?.(
      element && {
        /** Focuses the group's selected option, else its first input. */
        focus: () => {
          /** The group's inputs. */
          const inputs = "input, button, select, textarea";
          (
            element.querySelector<HTMLElement>(
              `:is(${inputs}):is(:checked, [aria-checked="true"], [aria-pressed="true"])`
            ) ?? element.querySelector<HTMLElement>(inputs)
          )?.focus();
        },
      }
    );

/**
 * Converts a field's value for an input that holds it in another form,
 * e.g. an enum value as a slider's index, and the input's back.
 *
 * @param args - The field's render arguments.
 * @param toInput - Converts the field's value to the input's.
 * @param fromInput - Converts the input's value to the field's.
 * @returns The render arguments, bound to the input's form of the value.
 */
export function mapFieldValue<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TInput,
>(
  args: FieldBindingArgs<TFieldValues, TName>,
  toInput: (value: FieldPathValue<TFieldValues, TName>) => TInput,
  fromInput: (value: TInput) => unknown
): FieldBindingArgs {
  /** The binding. */
  const { field } = args;
  return {
    ...args,
    field: field && {
      ...field,
      value: toInput(field.value),
      /**
       * Sends the input's value to the field.
       *
       * @param value - The input's value.
       */
      onChange: (value: TInput) => field.onChange(fromInput(value)),
    },
  };
}

/**
 * Adds a validation to a field's `rules`, before its own `validate`, e.g.
 * the format check a `Form*` field brings.
 *
 * @param rules - The field's rules.
 * @param key - The validation's name, e.g. `format`.
 * @param validate - Returns `true`, or the error's message.
 * @returns The rules with the validation added.
 */
export function withValidate<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  rules: UseControllerProps<TFieldValues, TName>["rules"],
  key: string,
  validate: (value: unknown) => true | string
): UseControllerProps<TFieldValues, TName>["rules"] {
  /** The field's own validation. */
  const own = rules?.validate;
  return {
    ...rules,
    validate: {
      [key]: validate satisfies Validate<unknown, TFieldValues>,
      ...(typeof own === "function" ? { rules: own } : own),
    },
  };
}

export default FormController;
