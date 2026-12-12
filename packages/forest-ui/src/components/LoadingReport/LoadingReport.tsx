"use client";

import CircularProgress from "@mui/material/CircularProgress";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { HTMLAttributes, ReactNode, Ref } from "react";

import { mergeClasses } from "../../utils/classes";
import ReportCard, { ReportCardSeverity } from "../ReportCard";
import loadingReportClasses, {
  LoadingReportClasses,
  loadingReportName,
} from "./loadingReportClasses";

/**
 * Props for the `LoadingReport` component. Other props and the ref go to the
 * root element, as in `ReportCard`.
 */
export interface LoadingReportProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title" | "children"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<LoadingReportClasses>;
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
   * Colours the header with the theme's palette colour of this severity.
   * Without one, the header uses the primary colour.
   */
  severity?: ReportCardSeverity;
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
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The root element, the `ReportCard`.
 */
const LoadingReportRoot = styled(ReportCard, {
  name: loadingReportName,
  slot: "root",
})({});

/**
 * The progress ring, filling the header's avatar.
 */
const LoadingReportProgress = styled(CircularProgress, {
  name: loadingReportName,
  slot: "progress",
})({ position: "absolute", inset: 0, color: "inherit" });

/**
 * The percentage inside a determinate ring.
 */
const LoadingReportValue = styled("span", {
  name: loadingReportName,
  slot: "value",
})(({ theme }) => ({
  ...theme.typography.caption,
  fontWeight: 700,
}));

/**
 * A `ReportCard` for loading, with a progress ring in the header's avatar. It sizes to its container, or
 * fills the viewport with `fullPage`. It spins until `value` is
 * given, then fills and shows the percentage.
 *
 * @param inProps - The component props.
 * @returns The rendered page.
 */
export default function LoadingReport(inProps: LoadingReportProps) {
  /** Props merged with theme default props for `loadingReportName`. */
  const {
    title = "Loading",
    message,
    value,
    severity,
    fullPage = false,
    seed = 0,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  }: LoadingReportProps = useThemeProps({
    props: inProps,
    name: loadingReportName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(loadingReportClasses, classesProp);
  /** `value` rounded and kept within 0 to 100. */
  const progress =
    value === undefined
      ? undefined
      : Math.round(Math.min(100, Math.max(0, value)));

  return (
    <LoadingReportRoot
      {...rootProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      fullPage={fullPage}
      icon={
        <>
          <LoadingReportProgress
            aria-label={title}
            className={classes.progress}
            size={64}
            thickness={3}
            {...(progress === undefined
              ? { variant: "indeterminate" }
              : { variant: "determinate", value: progress })}
          />
          {progress !== undefined && (
            <LoadingReportValue aria-hidden className={classes.value}>
              {progress}%
            </LoadingReportValue>
          )}
        </>
      }
      message={message}
      seed={seed}
      severity={severity}
      sx={sx}
      title={title}
    />
  );
}
