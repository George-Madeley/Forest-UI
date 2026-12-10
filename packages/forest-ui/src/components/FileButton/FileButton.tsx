"use client";

import Button, { ButtonProps } from "@mui/material/Button";
import { styled, useThemeProps } from "@mui/material/styles";
import { ChangeEvent, forwardRef, MouseEvent, useRef } from "react";

import ResponsiveButton, {
  ResponsiveButtonProps,
} from "../ResponsiveButton/ResponsiveButton";
import fileButtonClasses, {
  FileButtonClassKey,
  fileButtonName,
} from "./fileButtonClasses";

/**
 * The file picker's props.
 */
export interface FileButtonPickerProps {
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
}

/**
 * Props of a `FileButton` that is always a labelled MUI `Button`.
 */
export interface FileButtonFixedProps
  extends Omit<ButtonProps, "onChange">, FileButtonPickerProps {
  /**
   * Set it to collapse the button to its icon below a breakpoint.
   */
  breakpoint?: undefined;
}

/**
 * Props of a `FileButton` that collapses to an icon-only button below
 * `breakpoint`, as a {@link ResponsiveButton} does.
 */
export type FileButtonResponsiveProps = Omit<
  ResponsiveButtonProps,
  "onChange"
> &
  FileButtonPickerProps;

/**
 * FileButton props: those of a MUI `Button`, or, with `breakpoint`, those of
 * a `ResponsiveButton`, plus the file picker's.
 */
export type FileButtonProps = FileButtonFixedProps | FileButtonResponsiveProps;

/**
 * The button
 */
const FileButtonRoot = styled(Button, {
  name: fileButtonName,
  slot: "root" satisfies FileButtonClassKey,
})({});

/**
 * The button when it collapses to its icon below a breakpoint
 */
const FileButtonResponsiveRoot = styled(ResponsiveButton, {
  name: fileButtonName,
  slot: "root" satisfies FileButtonClassKey,
})({});

/**
 * The hidden file input the button opens
 */
const FileButtonInput = styled("input", {
  name: fileButtonName,
  slot: "input" satisfies FileButtonClassKey,
})({});

/**
 * A MUI `Button` that opens the file picker and reports the picked files.
 * Picking the same file twice reports it both times. With `breakpoint`, it
 * takes `icon` and `title` and collapses to an icon-only button below the
 * breakpoint, as a `ResponsiveButton` does. The theme's
 * `ForestFileButton` entry can default its props and style its parts.
 *
 * @param inProps - The component props.
 * @returns The button and its hidden file input.
 */
const FileButton = forwardRef<HTMLButtonElement, FileButtonProps>(
  function FileButton(inProps, ref) {
    /** Props merged with the theme's default props. */
    const themedProps: FileButtonProps = useThemeProps({
      props: inProps,
      name: fileButtonName,
    });
    /** Picker props; the rest go to the `Button`. */
    const {
      accept,
      multiple = false,
      onFiles,
      onClick,
      className,
      ...buttonProps
    } = themedProps;
    /** The hidden file input. */
    const inputRef = useRef<HTMLInputElement>(null);

    /**
     * Opens the picker, unless `onClick` prevented it.
     *
     * @param event - The button's click.
     */
    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) inputRef.current?.click();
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

    /** Classes of whichever button is rendered. */
    const rootClassName = [fileButtonClasses.root, className]
      .filter(Boolean)
      .join(" ");

    return (
      <>
        {buttonProps.breakpoint === undefined ? (
          <FileButtonRoot
            {...buttonProps}
            className={rootClassName}
            onClick={handleClick}
            ref={ref}
          />
        ) : (
          <FileButtonResponsiveRoot
            {...buttonProps}
            className={rootClassName}
            onClick={handleClick}
            ref={ref}
          />
        )}
        <FileButtonInput
          accept={accept}
          className={fileButtonClasses.input}
          disabled={buttonProps.disabled}
          hidden
          multiple={multiple}
          onChange={handleChange}
          ref={inputRef}
          type="file"
        />
      </>
    );
  }
);

export default FileButton;
