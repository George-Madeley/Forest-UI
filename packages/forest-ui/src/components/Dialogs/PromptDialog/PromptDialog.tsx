"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { FormEvent, ReactNode, useId, useState } from "react";

import useLoading from "../../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../../types/dialogs";
import promptDialogClasses, {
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
 * Prompt dialog props
 */
export type PromptDialogProps = DialogProps<PromptDialogPayload, string | null>;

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
  const { open, onClose, container } = props;
  /** The payload, with the theme's defaults. */
  const {
    msg,
    title = "Prompt",
    okText = "Ok",
    cancelText = "Cancel",
  } = useThemeProps({ props: props.payload, name: promptDialogName });
  /** Controlled value of the text field. */
  const [input, setInput] = useState("");
  /** Loading state and click handler that resolves the dialog with `null`. */
  const [cancelBtnLoading, handleCancelBtn] = useLoading(() => onClose(null));

  /** Whether the form submission is awaiting `onClose`. */
  const [loading, setLoading] = useState(false);

  /** Form field name used to read the submitted value from `FormData`. */
  const name = "input";
  /** Id prefix of the message and text field. */
  const id = useId();

  /**
   * Resolves the dialog with the submitted text value.
   *
   * @param event - Submit event of the form.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      /** Submitted text, or an empty string when missing. */
      const value = String(new FormData(event.currentTarget).get(name) ?? "");
      await onClose(value);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PromptDialogRoot
      className={promptDialogClasses.root}
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={() => onClose(null)}
      open={open}
    >
      <PromptDialogForm
        className={promptDialogClasses.form}
        onSubmit={handleSubmit}
      >
        <PromptDialogTitle className={promptDialogClasses.title}>
          {title}
        </PromptDialogTitle>
        <PromptDialogContent className={promptDialogClasses.content}>
          <PromptDialogMessage
            className={promptDialogClasses.message}
            id={`${id}-message`}
          >
            {msg}
          </PromptDialogMessage>
          <PromptDialogField
            autoFocus
            className={promptDialogClasses.field}
            fullWidth
            id={`${id}-input`}
            margin="dense"
            name={name}
            onChange={(event) => setInput(event.target.value)}
            required
            slotProps={{ htmlInput: { "aria-labelledby": `${id}-message` } }}
            type="text"
            value={input}
            variant="standard"
          />
        </PromptDialogContent>
        <PromptDialogActions className={promptDialogClasses.actions}>
          <PromptDialogCancelButton
            className={promptDialogClasses.cancelButton}
            disabled={!open}
            loading={cancelBtnLoading}
            onClick={handleCancelBtn}
          >
            {cancelText}
          </PromptDialogCancelButton>
          <PromptDialogOkButton
            className={promptDialogClasses.okButton}
            disabled={!open}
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
