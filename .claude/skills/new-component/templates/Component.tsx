"use client";

import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode } from "react";

import placeholderClasses, { placeholderName } from "./placeholderClasses";

/**
 * Props for the `Placeholder` component.
 */
export interface PlaceholderProps {
  /**
   * The content of the component.
   */
  children?: ReactNode;
  /**
   * Class name applied to the root element.
   */
  className?: string;
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx?: SxProps<Theme>;
}

/**
 * The root element.
 */
const PlaceholderRoot = styled("div", {
  name: placeholderName,
  slot: "root",
})(() => ({}));

/**
 * __description__
 *
 * @param inProps - The component props.
 * @returns The rendered component.
 */
export default function Placeholder(inProps: PlaceholderProps) {
  /** Props merged with theme default props for `placeholderName`. */
  const { children, className, sx }: PlaceholderProps = useThemeProps({
    props: inProps,
    name: placeholderName,
  });

  return (
    <PlaceholderRoot
      className={[placeholderClasses.root, className].filter(Boolean).join(" ")}
      sx={sx}
    >
      {children}
    </PlaceholderRoot>
  );
}
