"use client";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BlockIcon from "@mui/icons-material/Block";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import ConstructionIcon from "@mui/icons-material/Construction";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HomeIcon from "@mui/icons-material/Home";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Button from "@mui/material/Button";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { HTMLAttributes, ReactNode, Ref, useSyncExternalStore } from "react";

import { mergeClasses } from "../../utils/classes";
import Link from "../Link";
import ReportCard, { ReportCardSeverity } from "../ReportCard";
import errorReportClasses, {
  ErrorReportClasses,
  errorReportName,
} from "./errorReportClasses";

/**
 * Node's `process`, untyped here as the library has no Node types. Consumers'
 * bundlers replace `process.env.NODE_ENV`.
 */
declare const process: { env: { NODE_ENV?: string } } | undefined;

/**
 * The icon, title and message a status code shows by default.
 */
export interface ErrorReportDefaults {
  /** The icon in the header. */
  icon: ReactNode;
  /** The heading. */
  title: string;
  /** The text under the heading. */
  message: string;
}

/**
 * The defaults of the status codes `ErrorReport` knows; other codes use those
 * of 500.
 */
export const errorReportDefaults: Readonly<
  Record<number, ErrorReportDefaults>
> = {
  401: {
    icon: <LockOutlinedIcon fontSize="large" />,
    title: "Sign in required",
    message: "You need to sign in to see this page.",
  },
  403: {
    icon: <BlockIcon fontSize="large" />,
    title: "Access denied",
    message: "You do not have permission to see this page.",
  },
  404: {
    icon: <SearchOffIcon fontSize="large" />,
    title: "Page not found",
    message: "The page you are looking for does not exist or has been moved.",
  },
  500: {
    icon: <ErrorOutlineIcon fontSize="large" />,
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again.",
  },
  502: {
    icon: <CloudOffIcon fontSize="large" />,
    title: "Bad gateway",
    message: "The server could not be reached. Please try again shortly.",
  },
  503: {
    icon: <ConstructionIcon fontSize="large" />,
    title: "Service unavailable",
    message:
      "The service is down for maintenance or overloaded. Please try again shortly.",
  },
};

/**
 * Props for the `ErrorReport` component. Other props and the ref go to the root
 * element, as in `ReportCard`.
 */
export interface ErrorReportProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ErrorReportClasses>;
  /**
   * The HTTP-style status code shown large in the header. It also picks the
   * default icon, title and message (see `errorReportDefaults`). Without a code
   * or an `error`, the header shows only the icon.
   * @default the status of `error`
   */
  code?: number;
  /**
   * A caught error, e.g. from a router's error boundary. A `Response`, or an
   * object with a `status` (such as a React Router error response), sets the
   * code to that status; anything else to 500.
   */
  error?: unknown;
  /**
   * Whether to show the error's stack, or its status text, in a collapsed
   * section. Only applies with an `error`.
   * @default true in development, false in production
   */
  showDetails?: boolean;
  /**
   * Adds a "Try again" button that calls it, e.g. Next's `reset` or an error
   * boundary's reset.
   */
  reset?: () => void;
  /**
   * Whether to fill the viewport and centre the card, for a route of its own
   * such as the not-found page. Otherwise the card sizes to its container.
   * @default false
   */
  fullPage?: boolean;
  /**
   * Colours the header with the theme's palette colour of this severity.
   * Without one, the header uses the primary colour.
   */
  severity?: ReportCardSeverity;
  /**
   * The icon in the header's avatar.
   * @default the code's icon
   */
  icon?: ReactNode;
  /**
   * The page's heading.
   * @default the code's title
   */
  title?: ReactNode;
  /**
   * The text under the heading.
   * @default the code's message
   */
  message?: ReactNode;
  /**
   * Where the Home button goes.
   * @default "/"
   */
  homeHref?: string;
  /**
   * Whether to show the Home button.
   * @default true
   */
  showHome?: boolean;
  /**
   * Whether to show the Back button. It is hidden anyway when there is no
   * page to go back to.
   * @default true
   */
  showBack?: boolean;
  /**
   * More buttons, after Home and Back.
   */
  actions?: ReactNode;
  /**
   * Content under the buttons.
   */
  children?: ReactNode;
  /**
   * Picks the header's mesh, so each code keeps the same one.
   * @default code / 1000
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
const ErrorReportRoot = styled(ReportCard, {
  name: errorReportName,
  slot: "root",
})({});

/**
 * The collapsed section with the error's details.
 */
const ErrorReportDetails = styled(Accordion, {
  name: errorReportName,
  slot: "details",
})(({ theme }) => ({
  width: "100%",
  marginTop: theme.spacing(1),
  textAlign: "start",
  "& pre": {
    ...theme.typography.caption,
    fontFamily: "monospace",
    margin: 0,
    overflowX: "auto",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
}));

/**
 * Gives the HTTP status of a caught error: that of a `Response` or of an object
 * with a numeric `status` between 100 and 599, else 500.
 *
 * @param error - The caught error.
 * @returns The status code.
 */
export function getErrorStatus(error: unknown): number {
  if (typeof error !== "object" || error === null || !("status" in error)) {
    return 500;
  }
  /** The status the error carries. */
  const { status } = error;
  return typeof status === "number" &&
    Number.isInteger(status) &&
    status >= 100 &&
    status <= 599
    ? status
    : 500;
}

/**
 * Describes an error for the details section.
 *
 * @param error - The caught error.
 * @returns Its stack or message, or its status for a response.
 */
function describeError(error: unknown): string {
  if (error instanceof Error) return error.stack ?? error.message;
  if (typeof error === "object" && error !== null && "status" in error) {
    /** The response's status text, if any. */
    const statusText =
      "statusText" in error && typeof error.statusText === "string"
        ? ` ${error.statusText}`
        : "";
    return `${String(error.status)}${statusText}`;
  }
  return String(error);
}

/**
 * Never notifies: the history length is only read on render.
 *
 * @returns A no-op unsubscribe.
 */
const subscribeToNothing = () => () => {};

/**
 * Whether there is a page to go back to.
 *
 * @returns Whether the session history has more than this page.
 */
const canGoBack = () => window.history.length > 1;

/**
 * Whether there is a page to go back to, while rendering on the server.
 *
 * @returns False, so the Back button appears only after hydration.
 */
const cannotGoBackOnServer = () => false;

/**
 * A `ReportCard` for an error status such as 404 or 500, or for a caught error:
 * a mesh header with an icon and the code, then a heading, a message, and
 * buttons to go home, go back or try again. It sizes to its container, or fills
 * the viewport with `fullPage`. Router-agnostic: Home uses `Link`, which navigates
 * through the app's router, and Back calls `history.back()`.
 *
 * @param inProps - The component props.
 * @returns The rendered card.
 */
export default function ErrorReport(inProps: ErrorReportProps) {
  /** Props merged with theme default props for `errorReportName`. */
  const {
    error,
    code = error === undefined ? undefined : getErrorStatus(error),
    showDetails = typeof process !== "undefined" &&
      process.env.NODE_ENV !== "production",
    reset,
    fullPage = false,
    icon,
    severity,
    title,
    message,
    homeHref = "/",
    showHome = true,
    showBack = true,
    actions,
    children,
    seed = (code ?? 0) / 1000,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  }: ErrorReportProps = useThemeProps({
    props: inProps,
    name: errorReportName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(errorReportClasses, classesProp);
  /** The code's defaults; codes without any use those of 500. */
  const defaults =
    code === undefined
      ? undefined
      : (errorReportDefaults[code] ?? errorReportDefaults[500]);
  /** Whether the Back button can do anything. */
  const hasHistory = useSyncExternalStore(
    subscribeToNothing,
    canGoBack,
    cannotGoBackOnServer
  );
  /** The buttons, in order. */
  const buttons = (showHome ||
    (showBack && hasHistory) ||
    reset ||
    actions) && (
    <>
      {showHome && (
        <Button
          component={Link}
          href={homeHref}
          startIcon={<HomeIcon />}
          variant="contained"
        >
          Home
        </Button>
      )}
      {showBack && hasHistory && (
        <Button
          onClick={() => window.history.back()}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
        >
          Go back
        </Button>
      )}
      {reset && (
        <Button onClick={reset} startIcon={<RefreshIcon />} variant="outlined">
          Try again
        </Button>
      )}
      {actions}
    </>
  );

  return (
    <ErrorReportRoot
      {...rootProps}
      actions={buttons}
      className={[classes.root, className].filter(Boolean).join(" ")}
      fullPage={fullPage}
      headline={code}
      icon={icon ?? defaults?.icon}
      message={message ?? defaults?.message}
      seed={seed}
      severity={severity}
      sx={sx}
      title={title ?? defaults?.title}
    >
      {error !== undefined && showDetails && (
        <ErrorReportDetails
          className={classes.details}
          disableGutters
          // A level below the card's title.
          slotProps={{ heading: { component: fullPage ? "h2" : "h3" } }}
          variant="outlined"
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            Details
          </AccordionSummary>
          <AccordionDetails>
            <pre>{describeError(error)}</pre>
          </AccordionDetails>
        </ErrorReportDetails>
      )}
      {children}
    </ErrorReportRoot>
  );
}
