"use client";

import CircularProgress from "@mui/material/CircularProgress";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode } from "react";

import ErrorStatus from "../ErrorStatus";
import loadingStatusClasses, {
  loadingStatusName,
} from "./loadingStatusClasses";

/**
 * Props for the `LoadingStatus` component.
 */
export interface LoadingStatusProps {
  /**
   * The heading, which also labels the progress indicator.
   * @default "Loading"
   */
  title?: string;
  /**
   * The text under the heading.
   */
  message?: ReactNode;
  /**
   * The progress from 0 to 100, shown as a filling ring with the percentage.
   * Without one, the ring spins.
   */
  value?: number;
  /**
   * Whether to fill the viewport and centre the card, e.g. while the app
   * starts. Otherwise the card sizes to its container.
   * @default false
   */
  fullPage?: boolean;
  /**
   * Picks the header's mesh.
   * @default 0
   */
  seed?: number;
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
 * The progress ring, filling the header's avatar.
 */
const LoadingStatusProgress = styled(CircularProgress, {
  name: loadingStatusName,
  slot: "progress",
})({ position: "absolute", inset: 0, color: "inherit" });

/**
 * The percentage inside a determinate ring.
 */
const LoadingStatusValue = styled("span", {
  name: loadingStatusName,
  slot: "value",
})(({ theme }) => ({
  ...theme.typography.caption,
  fontWeight: 700,
}));

/**
 * A loading card in the same design as `ErrorStatus`, with a progress ring in
 * the header's avatar in place of the code. It sizes to its container, or
 * fills the viewport with `fullPage`. It spins until `value` is
 * given, then fills and shows the percentage.
 *
 * @param inProps - The component props.
 * @returns The rendered page.
 */
export default function LoadingStatus(inProps: LoadingStatusProps) {
  /** Props merged with theme default props for `loadingStatusName`. */
  const {
    title = "Loading",
    message,
    value,
    fullPage = false,
    seed = 0,
    className,
    sx,
  }: LoadingStatusProps = useThemeProps({
    props: inProps,
    name: loadingStatusName,
  });
  /** `value` rounded and kept within 0–100. */
  const progress =
    value === undefined
      ? undefined
      : Math.round(Math.min(100, Math.max(0, value)));

  return (
    <ErrorStatus
      className={[loadingStatusClasses.root, className]
        .filter(Boolean)
        .join(" ")}
      fullPage={fullPage}
      icon={
        <>
          <LoadingStatusProgress
            aria-label={title}
            className={loadingStatusClasses.progress}
            size={64}
            thickness={3}
            {...(progress === undefined
              ? { variant: "indeterminate" }
              : { variant: "determinate", value: progress })}
          />
          {progress !== undefined && (
            <LoadingStatusValue
              aria-hidden
              className={loadingStatusClasses.value}
            >
              {progress}%
            </LoadingStatusValue>
          )}
        </>
      }
      message={message}
      seed={seed}
      showBack={false}
      showHome={false}
      sx={sx}
      title={title}
    />
  );
}
