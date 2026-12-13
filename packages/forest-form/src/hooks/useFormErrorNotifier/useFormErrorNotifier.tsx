"use client";

import type { NotiContentOptions } from "@forest/ui/contexts/notiContext";
import useNoti from "@forest/ui/hooks/useNoti";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import Link from "@mui/material/Link";
import { styled } from "@mui/material/styles";
import { ReactNode, useCallback, useContext, useEffect, useRef } from "react";
import {
  Control,
  FieldErrors,
  FieldValues,
  useFormContext,
  useFormState,
} from "react-hook-form";

import { fieldId } from "../../components/Controller";
import { revealField } from "../../components/FormField";
import { FieldSeverity } from "../../components/FormHelperText";
import { formSeverityContext } from "../../providers/FormSeverityProvider";
import { flattenFormErrors } from "../../utils/errors";

/**
 * A field listed in a notification.
 */
export interface FormNotifierEntry {
  /** The field's name; the form's own errors start with `root`. */
  name: string;
  /** The message to show beside the field's label. */
  message?: ReactNode;
}

/**
 * useFormErrorNotifier options.
 */
export interface UseFormErrorNotifierOptions<
  TFieldValues extends FieldValues = FieldValues,
> {
  /**
   * The form's `control`, as its fields take it. Needed outside the form's
   * `FormProvider`, e.g. in the component that calls `useForm`.
   * @default the `FormProvider`'s
   */
  control?: Control<TFieldValues>;
  /**
   * The severities from the `FormSeverityProvider` to list beside
   * react-hook-form's errors, each in a notification of its own.
   * @default ["error", "warning"]
   */
  severities?: FieldSeverity[];
  /**
   * The field's id, to find and reveal it. Pass it when fields take an `id`
   * of their own.
   * @default fieldId
   */
  getId?: (name: string) => string;
  /**
   * The name to list a field by.
   * @default the text of its label, else its name
   */
  getLabel?: (name: string) => ReactNode;
  /**
   * The notification's title, e.g. to translate it.
   * @default "2 fields have errors", "1 field has a warning" and so on
   */
  title?: (severity: FieldSeverity, count: number) => ReactNode;
  /**
   * Options for every notification, e.g. `autoHideDuration`.
   * @default { autoHideDuration: null }
   */
  notiOptions?: Partial<ExplicitOmit<NotiContentOptions, "key" | "variant">>;
}

/** The words of the default titles, by severity: singular and plural. */
const titleWords: Record<FieldSeverity, [string, string]> = {
  error: ["has an error", "have errors"],
  warning: ["has a warning", "have warnings"],
  info: ["has a note", "have notes"],
  success: ["is confirmed", "are confirmed"],
};

/**
 * The default title: how many fields, and what they have.
 *
 * @param severity - The notification's severity.
 * @param count - How many fields it lists.
 * @returns The title.
 */
const defaultTitle = (severity: FieldSeverity, count: number) =>
  `${count} ${count === 1 ? "field" : "fields"} ${titleWords[severity][count === 1 ? 0 : 1]}`;

/**
 * The text of a field's label on the page.
 *
 * @param id - The field's id.
 * @returns The label's text, if the field is on the page.
 */
const labelText = (id: string) =>
  document.getElementById(`${id}-label`)?.textContent || undefined;

/**
 * Orders fields as they are on the page; fields not on it go last.
 *
 * @param a - A field's root element.
 * @param b - Another field's root element.
 * @returns A negative number when `a` comes first.
 */
const byPagePosition = (a: Element | null, b: Element | null) => {
  if (!a || !b) return a ? -1 : b ? 1 : 0;
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1;
};

/** The notification's list of fields. */
const EntryList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  paddingLeft: theme.spacing(2.5),
  "& button": { textAlign: "start" },
}));

/**
 * Shows a form's errors in notifications, one per severity, that list the
 * fields in page order. Clicking a field reveals it: the page scrolls to it,
 * focuses it and highlights it. Pass the function it returns to
 * `handleSubmit` as `onInvalid`; it also lists the `FormSeverityProvider`'s
 * severities, such as warnings. A successful submit closes them. Needs a
 * `NotiProvider`, and the form's `control` or its `FormProvider`.
 *
 * @example
 * ```tsx
 * const notifyErrors = useFormErrorNotifier({ control });
 * <form onSubmit={handleSubmit(save, notifyErrors)}>…</form>
 * ```
 *
 * @param options - Which severities to list, and how.
 * @throws Without the form's `control` or its `FormProvider`.
 * @returns Shows the notifications, replacing the ones it showed before.
 * Given no errors, it reads the form's.
 */
export default function useFormErrorNotifier<
  TFieldValues extends FieldValues = FieldValues,
>(
  options: UseFormErrorNotifierOptions<TFieldValues> = {}
): (errors?: FieldErrors<TFieldValues>) => void {
  /** The options, with their defaults. */
  const {
    getId = fieldId,
    getLabel,
    notiOptions,
    severities = ["error", "warning"],
    title = defaultTitle,
  } = options;
  /** The Noti methods. */
  const { addNoti, closeNoti } = useNoti();
  /** The form, when inside its `FormProvider`. */
  const form: { control: Control<TFieldValues> } | null =
    useFormContext<TFieldValues>();
  /** The form's control. */
  const control = options.control ?? form?.control;
  if (!control) {
    throw new Error(
      "useFormErrorNotifier needs the form's control, or its FormProvider"
    );
  }
  /** The form's errors and submit state. */
  const {
    errors: formErrors,
    isSubmitSuccessful,
    submitCount,
  } = useFormState({ control });
  /** The severity store, when inside a `FormSeverityProvider`. */
  const store = useContext(formSeverityContext);
  /** The keys of the notifications shown last. */
  const shown = useRef<(string | number)[]>([]);

  useEffect(() => {
    if (!isSubmitSuccessful) return;
    shown.current.forEach((key) => closeNoti(key));
    shown.current = [];
  }, [closeNoti, isSubmitSuccessful, submitCount]);

  return useCallback(
    (errors) => {
      shown.current.forEach((key) => closeNoti(key));
      shown.current = [];
      /** The fields to list, by severity. */
      const groups = new Map<FieldSeverity, FormNotifierEntry[]>();
      /**
       * Adds a field to its severity's list.
       *
       * @param severity - The severity.
       * @param entry - The field.
       */
      const add = (severity: FieldSeverity, entry: FormNotifierEntry) =>
        groups.set(severity, [...(groups.get(severity) ?? []), entry]);
      /** The fields with a react-hook-form error. */
      const failed = flattenFormErrors(errors ?? formErrors);
      failed.forEach(({ name, message }) => add("error", { name, message }));
      store?.getAll().forEach(({ severity, message }, name) => {
        if (
          severities.includes(severity) &&
          !failed.some((error) => error.name === name)
        ) {
          add(severity, { name, message });
        }
      });

      (["error", "warning", "info", "success"] as const).forEach((severity) => {
        /** The severity's fields, in page order. */
        const entries = (groups.get(severity) ?? []).sort((a, b) =>
          byPagePosition(
            document.getElementById(getId(a.name)),
            document.getElementById(getId(b.name))
          )
        );
        if (entries.length === 0) return;
        shown.current.push(
          addNoti(
            <>
              {title(severity, entries.length)}
              <EntryList>
                {entries.map(({ name, message }) => {
                  /** The field's id. */
                  const id = getId(name);
                  /** The field's name in the list. */
                  const label = getLabel?.(name) ?? labelText(id) ?? name;
                  return (
                    <li key={name}>
                      {name === "root" || name.startsWith("root.") ? (
                        message
                      ) : (
                        <Link
                          color="inherit"
                          component="button"
                          onClick={() => revealField(id)}
                          type="button"
                          variant="body2"
                        >
                          {label}
                          {message ? ": " : null}
                          {message}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </EntryList>
            </>,
            { autoHideDuration: null, ...notiOptions, variant: severity }
          )
        );
      });
    },
    [
      addNoti,
      closeNoti,
      formErrors,
      getId,
      getLabel,
      notiOptions,
      severities,
      store,
      title,
    ]
  );
}
