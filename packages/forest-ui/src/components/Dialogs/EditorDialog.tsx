"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog, { dialogClasses } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { inputBaseClasses } from "@mui/material/InputBase";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import useMediaQuery from "@mui/material/useMediaQuery";
import { FormEvent, ReactNode, useId, useState } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";

/**
 * Options of `dialogs.edit`.
 */
export interface EditorOptions extends OpenDialogOptions<string | null> {
  /**
   * A title for the dialog, which also labels the editor.
   * @default "Edit"
   */
  title?: ReactNode;
  /**
   * Text above the editor.
   */
  msg?: ReactNode;
  /**
   * Shown while the editor is empty.
   */
  placeholder?: string;
  /**
   * Checks the text: return a message to show under the editor, which blocks
   * OK, or `null` when it is valid.
   * @param text - The edited text.
   * @returns The error message, or `null`.
   */
  validate?: (text: string) => string | null;
  /**
   * The text of the OK button.
   * @default "Ok"
   */
  okText?: ReactNode;
  /**
   * The text of the Cancel button.
   * @default "Cancel"
   */
  cancelText?: ReactNode;
  /**
   * Whether the dialog fills the screen.
   * @default true on extra-small screens
   */
  fullScreen?: boolean;
}

/**
 * Payload of the editor dialog.
 */
export interface EditorDialogPayload extends EditorOptions {
  /**
   * The text to start from.
   */
  value: string;
}

/**
 * Editor dialog props.
 */
export type EditorDialogProps = DialogProps<EditorDialogPayload, string | null>;

/**
 * A tall dialog with a monospace editor for longer text such as configuration
 * files or certificates. OK resolves the edited text, and Cancel or Escape
 * `null`; clicking outside does nothing, so edits aren't lost.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export default function EditorDialog(props: EditorDialogProps) {
  /** The dialog state and its payload. */
  const { open, payload, onClose, container } = props;
  /** The payload, with defaults. */
  const {
    value: initial,
    title = "Edit",
    msg,
    placeholder,
    validate,
    okText = "Ok",
    cancelText = "Cancel",
  } = payload;
  /** Whether the screen is extra small. */
  const small = useMediaQuery(useTheme().breakpoints.down("sm"));
  /** Whether the dialog fills the screen. */
  const fullScreen = payload.fullScreen ?? small;
  /** The edited text. */
  const [text, setText] = useState(initial);
  /** Whether the text has been edited or submitted, to show errors. */
  const [touched, setTouched] = useState(false);
  /** Whether the submission is awaiting `onClose`. */
  const [loading, setLoading] = useState(false);
  /** Loading state and click handler that resolves the dialog with `null`. */
  const [cancelLoading, handleCancel] = useLoading(() => onClose(null));
  /** Id prefix of the title, message and editor. */
  const id = useId();
  /** Why the text is invalid, or `null`. */
  const error = validate?.(text) ?? null;

  /**
   * Resolves the dialog with the text, unless it is invalid.
   *
   * @param event - Submit event of the form.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (error !== null) return;
    try {
      setLoading(true);
      await onClose(text);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      aria-labelledby={`${id}-title`}
      container={container}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      onClose={(_, reason) => {
        if (reason === "escapeKeyDown") void onClose(null);
      }}
      open={open}
      sx={{
        [`& .${dialogClasses.paper}`]: fullScreen
          ? {}
          : { height: "calc(100% - 64px)" },
      }}
    >
      {/* Inside the paper: the paper has role="dialog", which a form can't take. */}
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{ display: "contents" }}
      >
        <DialogTitle id={`${id}-title`}>{title}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column" }}>
          {msg !== undefined && (
            <DialogContentText id={`${id}-message`} sx={{ mb: 2 }}>
              {msg}
            </DialogContentText>
          )}
          <TextField
            autoFocus
            error={touched && error !== null}
            fullWidth
            helperText={touched ? error : null}
            id={`${id}-editor`}
            multiline
            onChange={(event) => {
              setText(event.target.value);
              setTouched(true);
            }}
            placeholder={placeholder}
            slotProps={{
              htmlInput: {
                "aria-labelledby": `${id}-title`,
                "aria-describedby":
                  [
                    msg !== undefined && `${id}-message`,
                    touched && error !== null && `${id}-editor-helper-text`,
                  ]
                    .filter(Boolean)
                    .join(" ") || undefined,
                spellCheck: false,
              },
            }}
            sx={{
              flex: 1,
              minHeight: 0,
              [`& .${inputBaseClasses.root}`]: {
                height: "100%",
                alignItems: "start",
                padding: 0,
              },
              "& textarea": {
                height: "100% !important",
                overflowY: "auto !important",
                padding: 2,
                boxSizing: "border-box",
                fontFamily: "monospace",
                whiteSpace: "pre",
              },
            }}
            value={text}
          />
        </DialogContent>
        <DialogActions>
          <Button
            disabled={!open}
            loading={cancelLoading}
            onClick={handleCancel}
          >
            {cancelText}
          </Button>
          <Button
            disabled={!open || (touched && error !== null)}
            loading={loading}
            type="submit"
            variant="contained"
          >
            {okText}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
