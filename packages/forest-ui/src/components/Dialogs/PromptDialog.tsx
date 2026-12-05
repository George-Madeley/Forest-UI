"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { ReactNode, SyntheticEvent, useId, useState } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";

/**
 * prompt options
 */
export interface PromptOptions extends OpenDialogOptions<string | null> {
  /**
   * A title for the dialog. Defaults to `'Prompt'`.
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button. Defaults to `'Ok'`.
   */
  okText?: ReactNode;
  /**
   * The text to show in the "Cancel" button. Defaults to `'Cancel'`.
   */
  cancelText?: ReactNode;
}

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
 * Prompt dialog use to render a question to the user and quickly retrieve a text based response
 */
export default function PromptDialog({
  open,
  payload,
  onClose,
  container,
}: PromptDialogProps) {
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
  return (
    <Dialog
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={() => onClose(null)}
      open={open}
      slotProps={{
        paper: {
          component: "form",
          /**
           * Resolves the dialog with the submitted text value.
           *
           * @param event - Form submit event from the paper element.
           */
          // `SyntheticEvent` rather than `SubmitEvent`, which only exists in
          // @types/react 19.2 and later.
          onSubmit: async (event: SyntheticEvent<HTMLDivElement>) => {
            event.preventDefault();
            try {
              setLoading(true);
              /** The paper, typed as a div but rendered as the form. */
              const form = event.currentTarget;
              if (!(form instanceof HTMLFormElement)) return;
              /** Data of the submitted form. */
              const formData = new FormData(form);
              /** Submitted text, or an empty string when missing. */
              const value = String(formData.get(name) ?? "");
              await onClose(value);
            } finally {
              setLoading(false);
            }
          },
        },
      }}
    >
      <DialogTitle>{payload.title ?? "Prompt"}</DialogTitle>
      <DialogContent>
        <DialogContentText id={`${id}-message`}>
          {payload.msg}
        </DialogContentText>
        <TextField
          autoFocus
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
      </DialogContent>
      <DialogActions>
        <Button
          disabled={!open}
          loading={cancelBtnLoading}
          onClick={handleCancelBtn}
        >
          {payload.cancelText ?? "Cancel"}
        </Button>
        <Button disabled={!open} loading={loading} type="submit">
          {payload.okText ?? "Ok"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
