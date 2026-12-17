"use client";

import Button from "@mui/material/Button";
import Dialog, {
  dialogClasses,
  DialogProps as MuiDialogProps,
} from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { inputBaseClasses } from "@mui/material/InputBase";
import { styled, useTheme, useThemeProps } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import useMediaQuery from "@mui/material/useMediaQuery";
import { FormEvent, ReactNode, Ref, useId, useState } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";
import { mergeClasses } from "../../utils/classes";
import editorDialogClasses, {
  EditorDialogClasses,
  EditorDialogClassKey,
  editorDialogName,
} from "./editorDialogClasses";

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
   * Text above the editor, which describes it.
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
 * The editor options a theme can default, through
 * `theme.components.ForestEditorDialog.defaultProps`.
 */
export type EditorThemeProps = Omit<EditorOptions, "onClose" | "validate">;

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
 * Editor dialog props. Other props and the ref go to the root `Dialog`;
 * `fullScreen` is set through the payload.
 */
export interface EditorDialogProps
  extends
    DialogProps<EditorDialogPayload, string | null>,
    Omit<
      MuiDialogProps,
      | "open"
      | "onClose"
      | "container"
      | "children"
      | "ref"
      | "classes"
      | "fullScreen"
    > {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<EditorDialogClasses>;
  /**
   * Ref to the root of the dialog.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The dialog root
 */
const EditorDialogRoot = styled(Dialog, {
  name: editorDialogName,
  slot: "root" satisfies EditorDialogClassKey,
})<{ ownerState: { fullScreen: boolean } }>(({ ownerState }) => ({
  [`& .${dialogClasses.paper}`]: ownerState.fullScreen
    ? {}
    : { height: "calc(100% - 64px)" },
}));

/**
 * The form inside the paper: the paper has role="dialog", which a form can't
 * take.
 */
const EditorDialogForm = styled("form", {
  name: editorDialogName,
  slot: "form" satisfies EditorDialogClassKey,
})({ display: "contents" });

/**
 * The dialog title
 */
const EditorDialogTitle = styled(DialogTitle, {
  name: editorDialogName,
  slot: "title" satisfies EditorDialogClassKey,
})({});

/**
 * The dialog content
 */
const EditorDialogContent = styled(DialogContent, {
  name: editorDialogName,
  slot: "content" satisfies EditorDialogClassKey,
})({ display: "flex", flexDirection: "column" });

/**
 * The text above the editor
 */
const EditorDialogMessage = styled(DialogContentText, {
  name: editorDialogName,
  slot: "message" satisfies EditorDialogClassKey,
})(({ theme }) => ({ marginBottom: theme.spacing(2) }));

/**
 * The editor's text field
 */
const EditorDialogEditor = styled(TextField, {
  name: editorDialogName,
  slot: "editor" satisfies EditorDialogClassKey,
})(({ theme }) => ({
  flex: 1,
  minHeight: 0,
  [`& .${inputBaseClasses.root}`]: {
    height: "100%",
    alignItems: "start",
    padding: 0,
  },
  "& textarea": {
    height: "100%",
    overflowY: "auto",
    padding: theme.spacing(2),
    boxSizing: "border-box",
    fontFamily: "monospace",
    whiteSpace: "pre",
  },
}));

/**
 * The container of the buttons
 */
const EditorDialogActions = styled(DialogActions, {
  name: editorDialogName,
  slot: "actions" satisfies EditorDialogClassKey,
})({});

/**
 * The Cancel button
 */
const EditorDialogCancelButton = styled(Button, {
  name: editorDialogName,
  slot: "cancelButton" satisfies EditorDialogClassKey,
})({});

/**
 * The OK button
 */
const EditorDialogOkButton = styled(Button, {
  name: editorDialogName,
  slot: "okButton" satisfies EditorDialogClassKey,
})({});

/**
 * A tall dialog with a monospace editor for longer text such as configuration
 * files or certificates. OK resolves the edited text, and Cancel or Escape
 * `null`; clicking outside does nothing, so edits aren't lost. The theme's
 * `ForestEditorDialog` entry can default its options and style its parts.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export default function EditorDialog(props: EditorDialogProps) {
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
  const classes = mergeClasses(editorDialogClasses, classesProp);
  /** The payload, with the theme's defaults. */
  const {
    value: initial,
    title = "Edit",
    msg,
    placeholder,
    validate,
    okText = "Ok",
    cancelText = "Cancel",
    fullScreen: fullScreenOption,
  } = useThemeProps({ props: payload, name: editorDialogName });
  /** Whether the screen is extra small. */
  const small = useMediaQuery(useTheme().breakpoints.down("sm"));
  /** Whether the dialog fills the screen. */
  const fullScreen = fullScreenOption ?? small;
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
    <EditorDialogRoot
      aria-labelledby={`${id}-title`}
      fullWidth
      maxWidth="md"
      {...dialogProps}
      className={[classes.root, fullScreen ? classes.fullScreen : "", className]
        .filter(Boolean)
        .join(" ")}
      container={container}
      fullScreen={fullScreen}
      onClose={(_, reason) => {
        if (reason === "escapeKeyDown") void onClose(null);
      }}
      open={open}
      ownerState={{ fullScreen }}
    >
      <EditorDialogForm
        className={classes.form}
        noValidate
        onSubmit={handleSubmit}
      >
        <EditorDialogTitle className={classes.title} id={`${id}-title`}>
          {title}
        </EditorDialogTitle>
        <EditorDialogContent className={classes.content}>
          {msg !== undefined && (
            <EditorDialogMessage
              className={classes.message}
              id={`${id}-message`}
            >
              {msg}
            </EditorDialogMessage>
          )}
          <EditorDialogEditor
            autoFocus
            className={classes.editor}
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
              // A plain textarea, as TextareaAutosize sets its height inline.
              input: { inputComponent: "textarea" },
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
            value={text}
          />
        </EditorDialogContent>
        <EditorDialogActions className={classes.actions}>
          <EditorDialogCancelButton
            className={classes.cancelButton}
            disabled={!open}
            loading={cancelLoading}
            onClick={handleCancel}
          >
            {cancelText}
          </EditorDialogCancelButton>
          <EditorDialogOkButton
            className={classes.okButton}
            disabled={!open || (touched && error !== null)}
            loading={loading}
            type="submit"
            variant="contained"
          >
            {okText}
          </EditorDialogOkButton>
        </EditorDialogActions>
      </EditorDialogForm>
    </EditorDialogRoot>
  );
}
