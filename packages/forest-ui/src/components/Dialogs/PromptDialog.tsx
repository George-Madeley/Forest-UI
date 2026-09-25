import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { ReactNode, SubmitEvent, useState } from "react";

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
  const [input, setInput] = useState("");
  const [cancelBtnLoading, handleCancelBtn] = useLoading(() => onClose(null));

  const [loading, setLoading] = useState(false);

  const name = "input";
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
          onSubmit: async (event: SubmitEvent<HTMLDivElement>) => {
            event.preventDefault();
            try {
              setLoading(true);
              const formData = new FormData(event.target);
              const value = String(formData.get(name) ?? "");
              await onClose(value);
            } finally {
              setLoading(false);
            }
          },
        },
      }}
    >
      <DialogTitle>{payload.title ?? "Confirm"}</DialogTitle>
      <DialogContent>
        <DialogContentText>{payload.msg} </DialogContentText>
        <TextField
          autoFocus
          fullWidth
          id="name"
          margin="dense"
          name={name}
          onChange={(event) => setInput(event.target.value)}
          required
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
