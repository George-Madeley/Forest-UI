"use client";

import Button, { ButtonProps } from "@mui/material/Button";
import { styled, useThemeProps } from "@mui/material/styles";
import { ChangeEvent, forwardRef, MouseEvent, useRef } from "react";

import fileButtonClasses, {
  FileButtonClassKey,
  fileButtonName,
} from "./fileButtonClasses";

/**
 * FileButton props: those of a MUI `Button`, plus the file picker's.
 */
export interface FileButtonProps extends Omit<ButtonProps, "onChange"> {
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
 * The button
 */
const FileButtonRoot = styled(Button, {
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
 * Picking the same file twice reports it both times. The theme's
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

    return (
      <>
        <FileButtonRoot
          {...buttonProps}
          className={[fileButtonClasses.root, className]
            .filter(Boolean)
            .join(" ")}
          onClick={handleClick}
          ref={ref}
        />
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
