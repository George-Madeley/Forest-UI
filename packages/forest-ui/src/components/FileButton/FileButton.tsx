"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import {
  ChangeEvent,
  Children,
  cloneElement,
  MouseEvent,
  MouseEventHandler,
  ReactElement,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import fileButtonClasses, {
  FileButtonClasses,
  FileButtonClassKey,
  fileButtonName,
} from "./fileButtonClasses";

/**
 * Props `FileButton` reads from and adds to its button.
 */
export interface FileButtonChildProps {
  /**
   * Called before the picker opens; `event.preventDefault()` stops it
   * opening.
   */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Disables the hidden file input as well as the button.
   */
  disabled?: boolean;
  /**
   * Merged with `fileButtonClasses.root`.
   */
  className?: string;
}

/**
 * FileButton props.
 */
export interface FileButtonProps {
  /**
   * The file types the picker offers, as for `<input accept>`: extensions
   * (`.json`), MIME types (`application/json`) or wildcards (`image/*`),
   * separated by commas.
   */
  accept?: string;
  /**
   * Whether more than one file can be picked.
   * @default false
   */
  multiple?: boolean;
  /**
   * Called with the picked files. Not called when the picker is cancelled.
   * @param files - The picked files.
   */
  onFiles: (files: File[]) => void;
  /**
   * The button that opens the picker, such as a MUI `Button` or `IconButton`
   * or a `ResponsiveButton`: a single element that takes `onClick`.
   */
  children: ReactElement<FileButtonChildProps>;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<FileButtonClasses>;
}

/**
 * The hidden file input the button opens
 */
const FileButtonInput = styled("input", {
  name: fileButtonName,
  slot: "input" satisfies FileButtonClassKey,
})({});

/**
 * Makes its child button open the file picker and reports the picked files.
 * The button keeps its own props and `ref`; a hidden file input is rendered
 * next to it. Picking the same file twice reports it both times. The theme's
 * `ForestFileButton` entry can default its props and style the input.
 *
 * @param inProps - The component props.
 * @returns The button and its hidden file input.
 */
export default function FileButton(inProps: FileButtonProps) {
  /** Props merged with the theme's default props. */
  const {
    accept,
    multiple = false,
    onFiles,
    children,
    classes: classesProp,
  } = useThemeProps({
    props: inProps,
    name: fileButtonName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(fileButtonClasses, classesProp);
  /** The button. */
  const button = Children.only(children);
  /** The hidden file input. */
  const [input, setInput] = useState<HTMLInputElement | null>(null);

  /**
   * Opens the picker, unless the button's `onClick` prevented it.
   *
   * @param event - The button's click.
   */
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    button.props.onClick?.(event);
    if (!event.defaultPrevented) input?.click();
  };

  /**
   * Reports the picked files, then clears the input so picking the same
   * file again fires `change` again.
   *
   * @param event - The input's change.
   */
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    /** The picked files. */
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length > 0) onFiles(files);
  };

  return (
    <>
      {cloneElement(button, {
        className: [classes.root, button.props.className]
          .filter(Boolean)
          .join(" "),
        onClick: handleClick,
      })}
      <FileButtonInput
        accept={accept}
        className={classes.input}
        disabled={button.props.disabled}
        hidden
        multiple={multiple}
        onChange={handleChange}
        ref={setInput}
        type="file"
      />
    </>
  );
}
