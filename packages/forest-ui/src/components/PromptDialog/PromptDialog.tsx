"use client";

import Button from "@mui/material/Button";
import Dialog, { DialogProps as MuiDialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { FormEvent, ReactNode, Ref, useId, useRef, useState } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";
import { mergeClasses } from "../../utils/classes";
import promptDialogClasses, {
  PromptDialogClasses,
  PromptDialogClassKey,
  promptDialogName,
} from "./promptDialogClasses";

/**
 * prompt options
 */
export interface PromptOptions extends OpenDialogOptions<string | null> {
  /**
   * A title for the dialog.
   * @default "Prompt"
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button.
   * @default "Ok"
   */
  okText?: ReactNode;
  /**
   * The text to show in the "Cancel" button.
   * @default "Cancel"
   */
  cancelText?: ReactNode;
  /**
   * The text the field starts with, e.g. the current name when renaming.
   * @default ""
   */
  defaultValue?: string;
  /**
   * Shown while the field is empty.
   */
  placeholder?: string;
  /**
   * Checks the text as it's typed: return a message to show under the field,
   * which blocks OK, or `null` when it is valid.
   * @param value - The entered text.
   * @returns The error message, or `null`.
   */
  validate?: (value: string) => string | null;
  /**
   * Runs when the user submits valid text, e.g. to save it, while the OK
   * button shows a spinner. The dialog resolves with the text once it
   * settles. Return or throw a message to show it under the field and keep the
   * dialog open; a thrown `Error` shows its `message`.
   * @param value - The submitted text.
   * @returns Nothing, or the error message.
   */
  onSubmit?: (value: string) => Promise<string | null | void>;
}

/**
 * The prompt options a theme can default, through
 * `theme.components.ForestPromptDialog.defaultProps`.
 */
export type PromptThemeProps = Omit<PromptOptions, "onClose">;

/**
 * Prompt Dialogs Payload
 */
export interface PromptDialogPayload extends PromptOptions {
  /**
   * Message to render on the prompt
   */
  msg: ReactNode;
}

/**
 * Prompt dialog props. Other props and the ref go to the root `Dialog`.
 */
export interface PromptDialogProps
  extends
    DialogProps<PromptDialogPayload, string | null>,
    Omit<
      MuiDialogProps,
      "open" | "onClose" | "container" | "children" | "ref" | "classes"
    > {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<PromptDialogClasses>;
  /**
   * Ref to the root of the dialog.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The dialog root
 */
const PromptDialogRoot = styled(Dialog, {
  name: promptDialogName,
  slot: "root" satisfies PromptDialogClassKey,
})({});

/**
 * The form inside the paper: the paper has role="dialog", which a form can't
 * take.
 */
const PromptDialogForm = styled("form", {
  name: promptDialogName,
  slot: "form" satisfies PromptDialogClassKey,
})({ display: "contents" });

/**
 * The dialog title
 */
const PromptDialogTitle = styled(DialogTitle, {
  name: promptDialogName,
  slot: "title" satisfies PromptDialogClassKey,
})({});

/**
 * The dialog content
 */
const PromptDialogContent = styled(DialogContent, {
  name: promptDialogName,
  slot: "content" satisfies PromptDialogClassKey,
})({});

/**
 * The message, which labels the text field
 */
const PromptDialogMessage = styled(DialogContentText, {
  name: promptDialogName,
  slot: "message" satisfies PromptDialogClassKey,
})({});

/**
 * The text field
 */
const PromptDialogField = styled(TextField, {
  name: promptDialogName,
  slot: "field" satisfies PromptDialogClassKey,
})({});

/**
 * The container of the buttons
 */
const PromptDialogActions = styled(DialogActions, {
  name: promptDialogName,
  slot: "actions" satisfies PromptDialogClassKey,
})({});

/**
 * The Cancel button
 */
const PromptDialogCancelButton = styled(Button, {
  name: promptDialogName,
  slot: "cancelButton" satisfies PromptDialogClassKey,
})({});

/**
 * The OK button
 */
const PromptDialogOkButton = styled(Button, {
  name: promptDialogName,
  slot: "okButton" satisfies PromptDialogClassKey,
})({});

/**
 * Prompt dialog used to ask the user a question and quickly get a text
 * response. The theme's `ForestPromptDialog` entry can default its options and
 * style its parts.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export default function PromptDialog(props: PromptDialogProps) {
  /** The dialog state and its payload. */
  const {
    open,
    onClose,
    container,
    payload,
    className,
    classes: classesProp,
    ...dialogProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(promptDialogClasses, classesProp);
  /** The payload, with the theme's defaults. */
  const {
    msg,
    title = "Prompt",
    okText = "Ok",
    cancelText = "Cancel",
    defaultValue = "",
    placeholder,
    validate,
    onSubmit,
  } = useThemeProps({ props: payload, name: promptDialogName });
  /** Controlled value of the text field. */
  const [input, setInput] = useState(defaultValue);
  /** Whether the text has been edited or submitted, to show errors. */
  const [touched, setTouched] = useState(false);
  /** Why `onSubmit` refused the text, until it's edited. */
  const [submitError, setSubmitError] = useState<string | null>(null);
  /** Loading state and click handler that resolves the dialog with `null`. */
  const [cancelBtnLoading, handleCancelBtn] = useLoading(() => onClose(null));

  /** Whether the form submission is awaiting `onClose`. */
  const [loading, setLoading] = useState(false);

  /** Form field name used to read the submitted value from `FormData`. */
  const name = "input";
  /** Id prefix of the message and text field. */
  const id = useId();
  /** The text field, focused again when `onSubmit` refuses the text. */
  const inputRef = useRef<HTMLInputElement>(null);
  /** Why the text can't be submitted, or `null`. */
  const error = submitError ?? validate?.(input) ?? null;

  /**
   * Resolves the dialog with the submitted text value.
   *
   * @param event - Submit event of the form.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (error !== null || loading) return;
    /** Submitted text, or an empty string when missing. */
    const value = String(new FormData(event.currentTarget).get(name) ?? "");
    try {
      setLoading(true);
      /** The message `onSubmit` refused the text with, if any. */
      let refusal: string | null | void;
      try {
        refusal = await onSubmit?.(value);
      } catch (cause) {
        refusal = cause instanceof Error ? cause.message : String(cause);
      }
      if (typeof refusal === "string") {
        setSubmitError(refusal);
        // The disabled OK button dropped focus; keep keyboard users at the error.
        inputRef.current?.focus();
        return;
      }
      await onClose(value);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PromptDialogRoot
      fullWidth
      maxWidth="xs"
      {...dialogProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      container={container}
      onClose={() => {
        if (!loading) void onClose(null);
      }}
      open={open}
    >
      <PromptDialogForm
        aria-busy={loading}
        className={classes.form}
        onSubmit={handleSubmit}
      >
        <PromptDialogTitle className={classes.title}>{title}</PromptDialogTitle>
        <PromptDialogContent className={classes.content}>
          <PromptDialogMessage className={classes.message} id={`${id}-message`}>
            {msg}
          </PromptDialogMessage>
          <PromptDialogField
            autoFocus
            className={classes.field}
            error={touched && error !== null}
            fullWidth
            helperText={touched ? error : null}
            id={`${id}-input`}
            inputRef={inputRef}
            margin="dense"
            name={name}
            onChange={(event) => {
              setInput(event.target.value);
              setTouched(true);
              setSubmitError(null);
            }}
            placeholder={placeholder}
            required
            slotProps={{
              formHelperText: { role: "alert" },
              htmlInput: { "aria-labelledby": `${id}-message` },
            }}
            type="text"
            value={input}
            variant="standard"
          />
        </PromptDialogContent>
        <PromptDialogActions className={classes.actions}>
          <PromptDialogCancelButton
            className={classes.cancelButton}
            disabled={!open || loading}
            loading={cancelBtnLoading}
            onClick={handleCancelBtn}
          >
            {cancelText}
          </PromptDialogCancelButton>
          <PromptDialogOkButton
            className={classes.okButton}
            disabled={!open || (touched && error !== null)}
            loading={loading}
            type="submit"
          >
            {okText}
          </PromptDialogOkButton>
        </PromptDialogActions>
      </PromptDialogForm>
    </PromptDialogRoot>
  );
}
