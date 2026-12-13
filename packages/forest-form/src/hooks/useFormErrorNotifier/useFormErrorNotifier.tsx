"use client";

import routerContext from "@forest/ui/contexts/routerContext";
import type { NotiContentOptions } from "@forest/ui/contexts/notiContext";
import useNoti from "@forest/ui/hooks/useNoti";
import type { ExplicitOmit } from "@forest/ui/types/utility";
import visuallyHidden from "@forest/ui/styles/visuallyHidden";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import { ReactNode, useCallback, useContext, useEffect, useRef } from "react";
import {
  FieldErrors,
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
import { FormFieldDefinitions, formFieldKey } from "../../utils/formFields";

/**
 * A field's notification, as `renderMessage` and `renderAction` get it.
 */
export interface FormNotification {
  /** The field's name; the form's own errors start with `root`. */
  name: string;
  /** The field's label from its definition; else its name. */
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
  TObjectFields extends string = never,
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
   * Every field of the form, checked against the form's values: the label
   * to notify it by, and its page when the form spans pages. Going to a
   * field on another page navigates to `route#id` through the
   * `RouterProvider` (else the browser), and the field reveals itself as it
   * mounts. Each field that renders is checked against its definition.
   */
  fields: FormFieldDefinitions<NoInfer<TFieldValues>, NoInfer<TObjectFields>>;
  /**
   * Fields whose value is an object, such as a coordinate, so `fields`
   * defines them whole rather than their parts. Only for type checks.
   */
  objectFields?: readonly TObjectFields[];
  /**
   * The notification's message.
   * @default the label, then the message
   */
  renderMessage?: (notification: FormNotification) => ReactNode;
  /**
   * The notification's action.
   * @default an arrow button that reveals the field
   */
  renderAction?: (notification: FormNotification) => ReactNode;
  /**
   * Options for the notifications, e.g. `autoHideDuration`: the same for
   * every severity, or a function of the severity.
   * @default the `NotiProvider`'s
   */
  notiOptions?:
    | FormNotiOptions
    | ((severity: FieldSeverity) => FormNotiOptions);
}

/**
 * Options for a field's notification.
 */
export type FormNotiOptions = Partial<
  ExplicitOmit<NotiContentOptions, "action" | "key" | "variant">
>;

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
 * The default message: the label, then the message.
 *
 * @param notification - The field's notification.
 * @returns The message.
 */
const defaultMessage = ({ label, message, reveal }: FormNotification) =>
  reveal ? (
    <>
      <strong>{label}</strong>
      {message ? ": " : null}
      {message}
    </>
  ) : (
    message
  );

/** The default action's text, for screen readers. */
const RevealText = styled("span")(visuallyHidden);

/**
 * The default action: an arrow button that reveals the field.
 *
 * @param notification - The field's notification.
 * @returns The button, or nothing for the form's own errors.
 */
const defaultAction = ({ label, reveal }: FormNotification) =>
  reveal ? (
    <IconButton color="inherit" onClick={reveal} size="small">
      <ArrowForwardIcon fontSize="small" />
      <RevealText>Go to {label}</RevealText>
    </IconButton>
  ) : null;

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
 * `fields` is checked against the values' type of `control`; inside a
 * `FormProvider` without `control`, pass the values as the type argument.
 *
 * @example
 * ```tsx
 * const notifyErrors = useFormErrorNotifier({
 *   control,
 *   fields: {
 *     "wifi.ssid": { label: "Network name", route: "/settings/wifi" },
 *     hostname: { label: "Device name" },
 *   },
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
  const TObjectFields extends string = never,
>(
  options: UseFormErrorNotifierOptions<
    TFieldValues,
    TTransformedValues,
    TObjectFields
  >
): (errors?: FieldErrors<TFieldValues>) => void {
  /** The options, with their defaults. */
  const {
    fields,
    notiOptions,
    renderAction = defaultAction,
    renderMessage = defaultMessage,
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
    store.setDefinitions(fields);
  }, [fields, store]);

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
      const route = store.getDefinition(name)?.route;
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
    [router, store]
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
      /** The order of the definitions, for fields not on the page. */
      const order = Object.keys(fields);
      /**
       * Where a field's definition is.
       *
       * @param name - The field's name.
       * @returns Its index, or the end when it has none.
       */
      const indexOf = (name: string) => {
        /** The definition's index. */
        const index = order.indexOf(formFieldKey(name));
        return index < 0 ? order.length : index;
      };

      entries
        .sort(
          (a, b) =>
            severityOrder.indexOf(a.severity) -
              severityOrder.indexOf(b.severity) ||
            byPagePosition(
              document.getElementById(idOf(a.name)),
              document.getElementById(idOf(b.name))
            ) ||
            indexOf(a.name) - indexOf(b.name)
        )
        // The NotiProvider closes the oldest to make room, so add the first last.
        .reverse()
        .forEach((entry) => {
          /** The field's id. */
          const id = idOf(entry.name);
          /** The field's notification. */
          const notification: FormNotification = {
            ...entry,
            label: store.getDefinition(entry.name)?.label ?? entry.name,
            reveal: isRoot(entry.name)
              ? undefined
              : () => reveal(entry.name, id),
          };
          shown.current.push(
            addNoti(renderMessage(notification), {
              ...(typeof notiOptions === "function"
                ? notiOptions(entry.severity)
                : notiOptions),
              action: renderAction(notification),
              variant: entry.severity,
            })
          );
        });
    },
    [
      addNoti,
      closeNoti,
      fields,
      formErrors,
      notiOptions,
      renderAction,
      renderMessage,
      reveal,
      severities,
      store,
    ]
  );
}
