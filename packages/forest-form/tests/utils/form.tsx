import { RenderWithProvidersOptions } from "@forest/ui/testing/renderWithProviders";
import { ReactNode, useEffect } from "react";
import {
  Control,
  FieldValues,
  FormProvider,
  useForm,
  UseFormProps,
  UseFormReturn,
} from "react-hook-form";

import { renderWithProviders } from "./render";

/** The form's methods, set after each render of `renderForm`'s form. */
interface FormRef<TFieldValues extends FieldValues> {
  /** The form's methods, once rendered. */
  current?: UseFormReturn<TFieldValues>;
}

/**
 * Renders fields in a react-hook-form form and its `FormProvider`, with the
 * theme.
 *
 * @param fields - Renders the fields, given the form's `control`.
 * @param options - `useForm`'s options, e.g. `defaultValues`.
 * @param renderOptions - The render's options, e.g. `theme`.
 * @returns The render result, and `form()` to read and drive the form.
 */
export function renderForm<TFieldValues extends FieldValues>(
  fields: (control: Control<TFieldValues>) => ReactNode,
  options?: UseFormProps<TFieldValues>,
  renderOptions?: RenderWithProvidersOptions
) {
  /** The form's methods. */
  const formRef: FormRef<TFieldValues> = {};

  /**
   * The form under test.
   *
   * @returns The fields.
   */
  function Form() {
    /** The form's methods. */
    const methods = useForm<TFieldValues>(options);
    useEffect(() => {
      formRef.current = methods;
    });
    return (
      <FormProvider {...methods}>
        <form aria-label="Form">{fields(methods.control)}</form>
      </FormProvider>
    );
  }

  return {
    ...renderWithProviders(<Form />, renderOptions),
    /** The form's methods. */
    form: () => formRef.current!,
  };
}
