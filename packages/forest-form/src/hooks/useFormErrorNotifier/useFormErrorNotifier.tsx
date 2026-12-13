"use client";

import routerContext from "@forest/ui/contexts/routerContext";
import type { NotiContentOptions } from "@forest/ui/contexts/notiContext";
import useNoti from "@forest/ui/hooks/useNoti";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import Link from "@mui/material/Link";
import { ReactNode, useCallback, useContext, useEffect, useRef } from "react";
import {
  FieldErrors,
  FieldPath,
  FieldValues,
  useFormContext,
  UseFormStateProps,
  useFormState,
} from "react-hook-form";

import { fieldId } from "../../components/Controller";
import { revealField } from "../../components/FormField";
import { FieldSeverity } from "../../components/FormHelperText";
import { getFormSeverityStore } from "../../utils/formSeverityStore";
import { flattenFormErrors } from "../../utils/errors";

/**
 * The page each field is on, for forms that span pages: a route for every
 * top-level key of the form's values, or a function of the field's name
 * that gives `undefined` for the current page.
 */
export type FormFieldRoutes<TFieldValues extends FieldValues = FieldValues> =
  | Record<keyof TFieldValues & string, string>
  | ((name: FieldPath<TFieldValues>) => string | undefined);

/**
 * A field's notification, as `renderMessage` gets it.
 */
export interface FormNotification {
  /** The field's name; the form's own errors start with `root`. */
  name: string;
  /** The field's label, as it last rendered; else its name. */
  label: ReactNode;
  /** The field's message. */
  message?: ReactNode;
  /** The notification's severity. */
  severity: FieldSeverity;
  /**
   * Takes the user to the field: to its page, if on another, then scrolls
   * to it, focuses it and highlights it. `undefined` for the form's own
   * errors.
   */
  reveal?: () => void;
}

/**
 * useFormErrorNotifier options.
 */
export interface UseFormErrorNotifierOptions<
  TFieldValues extends FieldValues = FieldValues,
  TTransformedValues = TFieldValues,
> {
  /**
   * The form's `control`, as its fields take it. Needed outside the form's
   * `FormProvider`, e.g. in the component that calls `useForm`.
   * @default the `FormProvider`'s
   */
  control?: UseFormStateProps<TFieldValues, TTransformedValues>["control"];
  /**
   * The severities from `useFormSeverity` to notify beside react-hook-form's
   * errors.
   * @default ["error", "warning"]
   */
  severities?: FieldSeverity[];
  /**
   * The page of each field, when the form spans pages. Revealing a field on
   * another page navigates to `route#id` through the `RouterProvider` (else
   * the browser), and the field reveals itself as it mounts.
   * @default every field is on the current page
   */
  routes?: FormFieldRoutes<TFieldValues>;
  /**
   * The name to notify a field by.
   * @default the `label` the field last rendered with, else its name
   */
  getLabel?: (name: string) => ReactNode;
  /**
   * The notification's message.
   * @default the label, a link that reveals the field, then the message
   */
  renderMessage?: (notification: FormNotification) => ReactNode;
  /**
   * Options for every notification, e.g. `autoHideDuration`.
   * @default { autoHideDuration: null }
   */
  notiOptions?: Partial<ExplicitOmit<NotiContentOptions, "key" | "variant">>;
}

/** The severities, in the order their notifications show. */
const severityOrder: readonly FieldSeverity[] = [
  "error",
  "warning",
  "info",
  "success",
];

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

/**
 * Whether a name is the form's own error rather than a field's.
 *
 * @param name - The name.
 * @returns True for `root` and `root.*`.
 */
const isRoot = (name: string) => name === "root" || name.startsWith("root.");

/**
 * The default message: the label, a link that reveals the field, then the
 * message.
 *
 * @param notification - The field's notification.
 * @returns The message.
 */
const defaultMessage = ({ label, message, reveal }: FormNotification) =>
  reveal ? (
    <>
      <Link
        color="inherit"
        component="button"
        onClick={reveal}
        sx={{
          fontWeight: "bold",
          textAlign: "start",
          verticalAlign: "baseline",
        }}
        type="button"
        variant="body2"
      >
        {label}
      </Link>
      {message ? ": " : null}
      {message}
    </>
  ) : (
    message
  );

/**
 * Shows a notification for each field that needs the user's attention:
 * errors first, then warnings, each in page order. The first field's is
 * added last, furthest from the screen's edge; when they outnumber the
 * `NotiProvider`'s `maxSnack`, the last fields' close. Clicking a field's
 * label reveals it, on its page when the form spans pages: the page scrolls to
 * it, focuses it and highlights it. Pass the function it returns to
 * `handleSubmit` as `onInvalid`; it also notifies the severities set with
 * `useFormSeverity`, such as warnings. A successful submit closes them.
 * Needs a `NotiProvider`, and the form's `control` or its `FormProvider`.
 *
 * @example
 * ```tsx
 * const notifyErrors = useFormErrorNotifier({
 *   control,
 *   routes: { wifi: "/settings/wifi", lan: "/settings/lan" },
 * });
 * <form onSubmit={handleSubmit(save, notifyErrors)}>…</form>
 * ```
 *
 * @param options - Which severities to notify, and how.
 * @throws Without the form's `control` or its `FormProvider`.
 * @returns Shows the notifications, replacing the ones it showed before.
 * Given no errors, it reads the form's.
 */
export default function useFormErrorNotifier<
  TFieldValues extends FieldValues = FieldValues,
  TTransformedValues = TFieldValues,
>(
  options: UseFormErrorNotifierOptions<TFieldValues, TTransformedValues> = {}
): (errors?: FieldErrors<TFieldValues>) => void {
  /** The options, with their defaults. */
  const {
    getLabel,
    notiOptions,
    renderMessage = defaultMessage,
    routes,
    severities = ["error", "warning"],
  } = options;
  /** The Noti methods. */
  const { addNoti, closeNoti } = useNoti();
  /** The app's router, if any. */
  const router = useContext(routerContext);
  /** The form, when inside its `FormProvider`. */
  const form: {
    control: UseFormStateProps<TFieldValues, TTransformedValues>["control"];
  } | null = useFormContext<TFieldValues, unknown, TTransformedValues>();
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
  /** The form's severity store. */
  const store = getFormSeverityStore(control);
  /** The keys of the notifications shown last. */
  const shown = useRef<(string | number)[]>([]);

  useEffect(() => {
    if (!isSubmitSuccessful) return;
    shown.current.forEach((key) => closeNoti(key));
    shown.current = [];
  }, [closeNoti, isSubmitSuccessful, submitCount]);

  /**
   * Takes the user to a field, on its page.
   *
   * @param name - The field's name.
   * @param id - The field's id.
   */
  const reveal = useCallback(
    (name: string, id: string) => {
      /** The field's page. */
      const route =
        typeof routes === "function"
          ? // The names come from the form's errors and severities.
            routes(name as FieldPath<TFieldValues>)
          : routes?.[name.split(".")[0]];
      /** The current page. */
      const pathname = router?.pathname ?? window.location.pathname;
      if (route === undefined || route === pathname) {
        revealField(id);
      } else if (router) {
        router.navigate(`${route}#${id}`);
      } else {
        window.location.assign(`${route}#${id}`);
      }
    },
    [router, routes]
  );

  return useCallback(
    (errors) => {
      shown.current.forEach((key) => closeNoti(key));
      shown.current = [];
      /** The fields to notify, with their severity. */
      const entries: ExplicitOmit<FormNotification, "label" | "reveal">[] = [];
      /** The fields with a react-hook-form error. */
      const failed = new Set<string>();
      flattenFormErrors(errors ?? formErrors).forEach(({ name, message }) => {
        failed.add(name);
        entries.push({ name, message, severity: "error" });
      });
      store.getAll().forEach(({ severity, message }, name) => {
        if (severities.includes(severity) && !failed.has(name)) {
          entries.push({ name, message, severity });
        }
      });
      /**
       * The field's id.
       *
       * @param name - The field's name.
       * @returns Its id, as it last rendered.
       */
      const idOf = (name: string) => store.getField(name)?.id ?? fieldId(name);

      entries
        .sort(
          (a, b) =>
            severityOrder.indexOf(a.severity) -
              severityOrder.indexOf(b.severity) ||
            byPagePosition(
              document.getElementById(idOf(a.name)),
              document.getElementById(idOf(b.name))
            )
        )
        // The NotiProvider closes the oldest to make room, so add the first last.
        .reverse()
        .forEach((entry) => {
          /** The field's id. */
          const id = idOf(entry.name);
          shown.current.push(
            addNoti(
              renderMessage({
                ...entry,
                label:
                  getLabel?.(entry.name) ??
                  store.getField(entry.name)?.label ??
                  entry.name,
                reveal: isRoot(entry.name)
                  ? undefined
                  : () => reveal(entry.name, id),
              }),
              {
                autoHideDuration: null,
                ...notiOptions,
                variant: entry.severity,
              }
            )
          );
        });
    },
    [
      addNoti,
      closeNoti,
      formErrors,
      getLabel,
      notiOptions,
      renderMessage,
      reveal,
      severities,
      store,
    ]
  );
}
