"use client";

import UploadFileIcon from "@mui/icons-material/UploadFile";
import Button, { ButtonProps } from "@mui/material/Button";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import {
  DragEvent,
  forwardRef,
  HTMLAttributes,
  ReactNode,
  useRef,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import FileButton from "../FileButton";
import fileDropZoneClasses, {
  FileDropZoneClasses,
  FileDropZoneClassKey,
  fileDropZoneName,
} from "./fileDropZoneClasses";

/**
 * A file and its contents, as `FileDropZone` reads them.
 */
export interface FileReadResult<T> {
  /**
   * The file.
   */
  file: File;
  /**
   * Its contents.
   */
  data: T;
}

/**
 * How `FileDropZone` reads the files it accepts, and the callback that gets
 * their contents. Without `read`, it doesn't read them.
 */
export type FileDropZoneReadProps =
  | {
      /**
       * Doesn't read the files.
       */
      read?: undefined;
      /**
       * Unused without `read`.
       */
      onRead?: undefined;
    }
  | {
      /**
       * Reads each file as text (UTF-8) or as a `data:` URL.
       */
      read: "text" | "dataUrl";
      /**
       * Called with the files and their contents, in the order dropped.
       * @param results - The files and their contents.
       */
      onRead: (results: FileReadResult<string>[]) => void;
    }
  | {
      /**
       * Reads each file's bytes.
       */
      read: "arrayBuffer";
      /**
       * Called with the files and their bytes, in the order dropped.
       * @param results - The files and their bytes.
       */
      onRead: (results: FileReadResult<ArrayBuffer>[]) => void;
    };

/**
 * Slot props of `FileDropZone`.
 */
export interface FileDropZoneSlotProps {
  /**
   * Props of the tile's button, a MUI `Button` inside a `FileButton`.
   */
  button?: Partial<ButtonProps>;
}

/**
 * FileDropZone props. Other props go to the root element, as does the ref;
 * its drag and drop handlers run before the zone's own.
 */
export type FileDropZoneProps = FileDropZoneReadProps &
  Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    /**
     * Classes added to the component's slots, next to their utility classes.
     */
    classes?: Partial<FileDropZoneClasses>;
    /**
     * The file types it accepts, as for `<input accept>`: extensions (`.json`),
     * MIME types (`application/json`) or wildcards (`image/*`), separated by
     * commas. Other files go to `onReject`.
     */
    accept?: string;
    /**
     * Whether it takes more than one file at a time. Without it, only the
     * first accepted file of a drop is kept and the rest are rejected.
     * @default false
     */
    multiple?: boolean;
    /**
     * Ignores drops, and disables the tile's button.
     * @default false
     */
    disabled?: boolean;
    /**
     * Called with the accepted files, dropped or picked with the tile's button.
     * @param files - The accepted files.
     */
    onFiles?: (files: File[]) => void;
    /**
     * Called with the files that don't match `accept`, or that are beyond the
     * first when `multiple` is off.
     * @param files - The rejected files.
     */
    onReject?: (files: File[]) => void;
    /**
     * Called when reading the files for `read` fails; `onRead` isn't called.
     * @param error - Why reading failed.
     */
    onReadError?: (error: unknown) => void;
    /**
     * The element to drop files onto, which keeps its own focus and keyboard
     * use. Without it, a tile with an icon, `label` and a `FileButton` is
     * rendered.
     */
    children?: ReactNode;
    /**
     * The tile's icon.
     * @default <UploadFileIcon />
     */
    icon?: ReactNode;
    /**
     * The tile's text, before its button.
     * @default "Drag a file here, or" ("files" when `multiple`)
     */
    label?: ReactNode;
    /**
     * The text of the tile's button.
     * @default "Choose a file" ("files" when `multiple`)
     */
    buttonText?: ReactNode;
    /**
     * The text over the children while files are dragged over them.
     * @default "Drop the file here" ("files" when `multiple`)
     */
    overlayText?: ReactNode;
    /**
     * Props of the internal parts.
     */
    slotProps?: FileDropZoneSlotProps;
    /**
     * Class names added to the root.
     */
    className?: string;
    /**
     * Styles of the root.
     */
    sx?: SxProps<Theme>;
  };

/**
 * Checks a file against an `accept` list, the way the file picker does.
 *
 * @param file - The file.
 * @param accept - Extensions, MIME types or wildcards, separated by commas.
 * An empty or missing list accepts every file.
 * @returns Whether the file matches.
 */
export function acceptsFile(file: File, accept?: string): boolean {
  /** The list's entries, lower case. */
  const patterns = (accept ?? "")
    .split(",")
    .map((pattern) => pattern.trim().toLowerCase())
    .filter(Boolean);
  if (patterns.length === 0) return true;
  /** The file's name, lower case. */
  const name = file.name.toLowerCase();
  /** The file's MIME type, lower case. */
  const type = file.type.toLowerCase();
  return patterns.some((pattern) => {
    if (pattern.startsWith(".")) return name.endsWith(pattern);
    if (pattern.endsWith("/*")) return type.startsWith(pattern.slice(0, -1));
    return type === pattern;
  });
}

/**
 * Reads a file as a `data:` URL.
 *
 * @param file - The file.
 * @returns The URL.
 */
const readDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    /** Reads the file. */
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result)));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });

/**
 * Reads the files as `read` asks and passes them to `onRead`.
 *
 * @param files - The accepted files.
 * @param readProps - How to read them, and the callback.
 * @returns Resolves once `onRead` has been called.
 */
async function readFiles(files: File[], readProps: FileDropZoneReadProps) {
  switch (readProps.read) {
    case "text":
      return readProps.onRead(
        await Promise.all(
          files.map(async (file) => ({ file, data: await file.text() }))
        )
      );
    case "dataUrl":
      return readProps.onRead(
        await Promise.all(
          files.map(async (file) => ({ file, data: await readDataUrl(file) }))
        )
      );
    case "arrayBuffer":
      return readProps.onRead(
        await Promise.all(
          files.map(async (file) => ({ file, data: await file.arrayBuffer() }))
        )
      );
  }
}

/**
 * Whether a drag carries files, rather than text or links.
 *
 * @param event - The drag event.
 * @returns Whether it does.
 */
const hasFiles = (event: DragEvent) =>
  Array.from(event.dataTransfer?.types ?? []).includes("Files");

/**
 * Owner state of the styled parts.
 */
interface FileDropZoneOwnerState {
  /**
   * Whether the tile is rendered.
   */
  tile: boolean;
  /**
   * Whether files are dragged over it.
   */
  dragOver: boolean;
  /**
   * Whether it is disabled.
   */
  disabled: boolean;
}

/**
 * The root: the tile, or a wrapper around the children
 */
const FileDropZoneRoot = styled("div", {
  name: fileDropZoneName,
  slot: "root" satisfies FileDropZoneClassKey,
})<{ ownerState: FileDropZoneOwnerState }>(({ ownerState, theme }) => ({
  position: "relative",
  ...(ownerState.tile && {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(3),
    textAlign: "center",
    border: "2px dashed",
    borderColor: (theme.vars ?? theme).palette.divider,
    borderRadius: (theme.vars ?? theme).shape.borderRadius,
    transition: theme.transitions.create(["border-color", "background-color"]),
  }),
  ...(ownerState.tile &&
    ownerState.dragOver && {
      borderColor: (theme.vars ?? theme).palette.primary.main,
      backgroundColor: (theme.vars ?? theme).palette.action.hover,
    }),
  ...(ownerState.disabled && {
    color: (theme.vars ?? theme).palette.text.disabled,
  }),
}));

/**
 * The tile's icon
 */
const FileDropZoneIcon = styled("div", {
  name: fileDropZoneName,
  slot: "icon" satisfies FileDropZoneClassKey,
})<{ ownerState: FileDropZoneOwnerState }>(({ ownerState, theme }) => ({
  display: "flex",
  fontSize: 48,
  color: ownerState.disabled
    ? (theme.vars ?? theme).palette.text.disabled
    : (theme.vars ?? theme).palette.text.secondary,
  "& > svg": { fontSize: "inherit" },
}));

/**
 * The tile's text
 */
const FileDropZoneLabel = styled(Typography, {
  name: fileDropZoneName,
  slot: "label" satisfies FileDropZoneClassKey,
})<{ ownerState: FileDropZoneOwnerState }>(({ ownerState, theme }) => ({
  color: ownerState.disabled
    ? (theme.vars ?? theme).palette.text.disabled
    : (theme.vars ?? theme).palette.text.secondary,
}));

/**
 * The tile's button
 */
const FileDropZoneButton = styled(Button, {
  name: fileDropZoneName,
  slot: "button" satisfies FileDropZoneClassKey,
})({});

/**
 * The overlay over the children while files are dragged over them
 */
const FileDropZoneOverlay = styled("div", {
  name: fileDropZoneName,
  slot: "overlay" satisfies FileDropZoneClassKey,
})(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
  border: "2px dashed",
  borderColor: (theme.vars ?? theme).palette.primary.main,
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.paperChannel} / 0.85)`
    : theme.palette.background.paper,
  color: (theme.vars ?? theme).palette.primary.main,
  ...theme.typography.subtitle1,
}));

/**
 * Takes files dropped onto it, checked against `accept`, and optionally
 * reads them. It wraps `children`, outlining them while files are dragged
 * over; without children it renders a tile whose `FileButton` picks files
 * from the keyboard too. The theme's `ForestFileDropZone` entry can default its
 * props and style its parts.
 *
 * @param inProps - The component props.
 * @returns The drop zone.
 */
const FileDropZone = forwardRef<HTMLDivElement, FileDropZoneProps>(
  function FileDropZone(inProps, ref) {
    /** Props merged with the theme's default props. */
    const themedProps: FileDropZoneProps = useThemeProps({
      props: inProps,
      name: fileDropZoneName,
    });
    /** The props, with defaults. */
    const {
      accept,
      multiple = false,
      disabled = false,
      onFiles,
      onReject,
      onReadError,
      children,
      icon = <UploadFileIcon />,
      label = multiple ? "Drag files here, or" : "Drag a file here, or",
      buttonText = multiple ? "Choose files" : "Choose a file",
      overlayText = multiple ? "Drop the files here" : "Drop the file here",
      slotProps,
      className,
      classes: classesProp,
      sx,
      read,
      onRead,
      onDragEnter,
      onDragLeave,
      onDragOver,
      onDrop,
      ...rootProps
    } = themedProps;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(fileDropZoneClasses, classesProp);
    /** Whether files are dragged over it. */
    const [dragOver, setDragOver] = useState(false);
    /** Drag enters minus leaves, as each child entered fires its own pair. */
    const depth = useRef(0);
    /** Whether the tile is rendered. */
    const tile = children === undefined || children === null;
    /** Owner state of the styled parts. */
    const ownerState = { tile, dragOver, disabled };

    /**
     * Sorts the files into accepted and rejected, then reports and reads them.
     *
     * @param files - The dropped or picked files.
     */
    const handleFiles = (files: File[]) => {
      /** The files that match `accept`. */
      const matching = files.filter((file) => acceptsFile(file, accept));
      /** The files to keep. */
      const accepted = multiple ? matching : matching.slice(0, 1);
      /** The rest. */
      const rejected = files.filter((file) => !accepted.includes(file));
      if (rejected.length > 0) onReject?.(rejected);
      if (accepted.length === 0) return;
      onFiles?.(accepted);
      readFiles(accepted, { read, onRead } as FileDropZoneReadProps).catch(
        (error: unknown) => onReadError?.(error)
      );
    };

    /**
     * Shows the drag-over state when files first enter.
     *
     * @param event - The drag entering it or one of its children.
     */
    const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
      onDragEnter?.(event);
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth.current += 1;
      if (!disabled) setDragOver(true);
    };

    /**
     * Allows the drop, so the browser doesn't open the file instead.
     *
     * @param event - The drag over it.
     */
    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
      onDragOver?.(event);
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = disabled ? "none" : "copy";
    };

    /**
     * Hides the drag-over state once the files have left it and its children.
     *
     * @param event - The drag leaving it or one of its children.
     */
    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
      onDragLeave?.(event);
      if (!hasFiles(event)) return;
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) setDragOver(false);
    };

    /**
     * Takes the dropped files.
     *
     * @param event - The drop.
     */
    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      onDrop?.(event);
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth.current = 0;
      setDragOver(false);
      if (!disabled) handleFiles(Array.from(event.dataTransfer.files));
    };

    return (
      <FileDropZoneRoot
        {...rootProps}
        aria-disabled={disabled || undefined}
        className={[
          classes.root,
          tile && classes.tile,
          dragOver && classes.dragOver,
          disabled && classes.disabled,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        ownerState={ownerState}
        ref={ref}
        sx={sx}
      >
        {tile ? (
          <>
            <FileDropZoneIcon
              aria-hidden
              className={classes.icon}
              ownerState={ownerState}
            >
              {icon}
            </FileDropZoneIcon>
            <FileDropZoneLabel
              className={classes.label}
              ownerState={ownerState}
            >
              {label}
            </FileDropZoneLabel>
            <FileButton
              accept={accept}
              multiple={multiple}
              onFiles={handleFiles}
            >
              <FileDropZoneButton
                disabled={disabled}
                variant="outlined"
                {...slotProps?.button}
                className={[classes.button, slotProps?.button?.className]
                  .filter(Boolean)
                  .join(" ")}
              >
                {buttonText}
              </FileDropZoneButton>
            </FileButton>
          </>
        ) : (
          <>
            {children}
            {dragOver && (
              <FileDropZoneOverlay aria-hidden className={classes.overlay}>
                {overlayText}
              </FileDropZoneOverlay>
            )}
          </>
        )}
      </FileDropZoneRoot>
    );
  }
);

export default FileDropZone;
