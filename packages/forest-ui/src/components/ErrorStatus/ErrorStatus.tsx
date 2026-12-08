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
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import {
  alpha,
  darken,
  lighten,
  styled,
  SxProps,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import { ReactNode, useSyncExternalStore } from "react";

import getMesh from "../../styles/getMesh";
import Link from "../Link";
import errorStatusClasses, { errorStatusName } from "./errorStatusClasses";

/**
 * Node's `process`, untyped here as the library has no Node types. Consumers'
 * bundlers replace `process.env.NODE_ENV`.
 */
declare const process: { env: { NODE_ENV?: string } } | undefined;

/**
 * The icon, title and message a status code shows by default.
 */
export interface ErrorStatusDefaults {
  /** The icon in the header. */
  icon: ReactNode;
  /** The heading. */
  title: string;
  /** The text under the heading. */
  message: string;
}

/**
 * The defaults of the status codes `ErrorStatus` knows; other codes use those
 * of 500.
 */
export const errorStatusDefaults: Readonly<
  Record<number, ErrorStatusDefaults>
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
 * Props for the `ErrorStatus` component.
 */
export interface ErrorStatusProps {
  /**
   * The HTTP-style status code shown large in the header. It also picks the
   * default icon, title and message (see `errorStatusDefaults`). Without a code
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
}

/**
 * The root element with `fullPage`, filling the viewport and centring the card.
 */
const ErrorStatusFullPage = styled("div", {
  name: errorStatusName,
  slot: "root",
  /**
   * Applies the theme's `root` and `fullPage` overrides.
   *
   * @param _ - The props.
   * @param styles - The theme's overrides.
   * @returns The overrides to apply.
   */
  overridesResolver: (_, styles) => [styles.root, styles.fullPage],
})(({ theme }) => ({
  minHeight: "100dvh",
  display: "grid",
  placeItems: "center",
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

/**
 * The card.
 */
const ErrorStatusCard = styled(Card, {
  name: errorStatusName,
  slot: "card",
  /**
   * Applies the theme's `card` overrides, and its `root` ones unless the
   * `fullPage` wrapper is the root.
   *
   * @param props - The props, with the owner state.
   * @param props.ownerState - The owner state.
   * @param props.ownerState.fullPage - Whether `fullPage` is set.
   * @param styles - The theme's overrides.
   * @returns The overrides to apply.
   */
  overridesResolver: (props: { ownerState: { fullPage: boolean } }, styles) => [
    styles.card,
    !props.ownerState.fullPage && styles.root,
  ],
})<{ ownerState: { fullPage: boolean } }>({
  width: "100%",
  maxWidth: 520,
  overflow: "hidden",
});

/**
 * The collapsed section with the error's details.
 */
const ErrorStatusDetails = styled(Accordion, {
  name: errorStatusName,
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
 * The header, with the mesh behind the avatar and the code.
 */
const ErrorStatusHeader = styled(Stack, {
  name: errorStatusName,
  slot: "header",
})(({ theme }) => ({
  alignItems: "center",
  gap: theme.spacing(1),
  paddingBlock: theme.spacing(5),
  color: theme.palette.primary.contrastText,
}));

/**
 * The frosted avatar holding the icon.
 */
const ErrorStatusAvatar = styled(Avatar, {
  name: errorStatusName,
  slot: "avatar",
})(({ theme }) => ({
  position: "relative",
  width: 64,
  height: 64,
  color: "inherit",
  backgroundColor: alpha(theme.palette.common.white, 0.2),
  backdropFilter: "blur(4px)",
}));

/**
 * The large status code.
 */
const ErrorStatusCode = styled("p", {
  name: errorStatusName,
  slot: "code",
})(({ theme }) => ({
  ...theme.typography.h1,
  margin: 0,
  fontWeight: 800,
  fontSize: "clamp(4rem, 18vw, 7rem)",
  lineHeight: 1,
  letterSpacing: "-0.04em",
  textShadow: "0 4px 24px rgba(0, 0, 0, 0.25)",
}));

/**
 * The content under the header.
 */
const ErrorStatusContent = styled(CardContent, {
  name: errorStatusName,
  slot: "content",
})(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1.5),
  textAlign: "center",
  padding: theme.spacing(3),
  [theme.breakpoints.up("sm")]: { padding: theme.spacing(4) },
}));

/**
 * The heading.
 */
const ErrorStatusTitle = styled("h1", {
  name: errorStatusName,
  slot: "title",
})(({ theme }) => ({ ...theme.typography.h4, margin: 0, fontWeight: 600 }));

/**
 * The text under the heading.
 */
const ErrorStatusMessage = styled("p", {
  name: errorStatusName,
  slot: "message",
})(({ theme }) => ({
  ...theme.typography.body1,
  margin: 0,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

/**
 * The row of buttons, stacked on small screens.
 */
const ErrorStatusActions = styled("div", {
  name: errorStatusName,
  slot: "actions",
})(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  width: "100%",
  [theme.breakpoints.up("sm")]: { flexDirection: "row", width: "auto" },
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
 * A card for an error status such as 404 or 500, or for a caught error: a mesh
 * header with an icon and the code, then a heading, a message, and buttons to
 * go home, go back or try again. It sizes to its container, or fills the
 * viewport with `fullPage`. Router-agnostic: Home uses `Link`, which navigates
 * through the app's router, and Back calls `history.back()`.
 *
 * @param inProps - The component props.
 * @returns The rendered card.
 */
export default function ErrorStatus(inProps: ErrorStatusProps) {
  /** Props merged with theme default props for `errorStatusName`. */
  const {
    error,
    code = error === undefined ? undefined : getErrorStatus(error),
    showDetails = typeof process !== "undefined" &&
      process.env.NODE_ENV !== "production",
    reset,
    fullPage = false,
    icon,
    title,
    message,
    homeHref = "/",
    showHome = true,
    showBack = true,
    actions,
    children,
    seed = (code ?? 0) / 1000,
    className,
    sx,
  }: ErrorStatusProps = useThemeProps({
    props: inProps,
    name: errorStatusName,
  });
  /** The code's defaults; codes without any use those of 500. */
  const defaults =
    code === undefined
      ? undefined
      : (errorStatusDefaults[code] ?? errorStatusDefaults[500]);
  /** Whether the Back button can do anything. */
  const hasHistory = useSyncExternalStore(
    subscribeToNothing,
    canGoBack,
    cannotGoBackOnServer
  );
  /** The classes of the outermost element. */
  const rootClassName = [errorStatusClasses.root, className]
    .filter(Boolean)
    .join(" ");

  /** The card, the root element unless `fullPage` wraps it. */
  const card = (
    <ErrorStatusCard
      className={
        fullPage
          ? errorStatusClasses.card
          : `${errorStatusClasses.card} ${rootClassName}`
      }
      elevation={fullPage ? 8 : 2}
      ownerState={{ fullPage }}
      sx={fullPage ? undefined : sx}
    >
      <ErrorStatusHeader
        className={errorStatusClasses.header}
        sx={(theme) =>
          getMesh(
            theme,
            [
              darken(theme.palette.primary.main, 0.15),
              theme.palette.primary.main,
              lighten(theme.palette.primary.main, 0.15),
            ],
            seed
          )
        }
      >
        <ErrorStatusAvatar className={errorStatusClasses.avatar}>
          {icon ?? defaults?.icon}
        </ErrorStatusAvatar>
        {code !== undefined && (
          <ErrorStatusCode className={errorStatusClasses.code}>
            {code}
          </ErrorStatusCode>
        )}
      </ErrorStatusHeader>
      <ErrorStatusContent className={errorStatusClasses.content}>
        <ErrorStatusTitle className={errorStatusClasses.title}>
          {title ?? defaults?.title}
        </ErrorStatusTitle>
        {(message ?? defaults?.message) && (
          <ErrorStatusMessage className={errorStatusClasses.message}>
            {message ?? defaults?.message}
          </ErrorStatusMessage>
        )}
        {(showHome || (showBack && hasHistory) || reset || actions) && (
          <ErrorStatusActions className={errorStatusClasses.actions}>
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
              <Button
                onClick={reset}
                startIcon={<RefreshIcon />}
                variant="outlined"
              >
                Try again
              </Button>
            )}
            {actions}
          </ErrorStatusActions>
        )}
        {error !== undefined && showDetails && (
          <ErrorStatusDetails
            className={errorStatusClasses.details}
            disableGutters
            slotProps={{ heading: { component: "h2" } }}
            variant="outlined"
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              Details
            </AccordionSummary>
            <AccordionDetails>
              <pre>{describeError(error)}</pre>
            </AccordionDetails>
          </ErrorStatusDetails>
        )}
        {children}
      </ErrorStatusContent>
    </ErrorStatusCard>
  );

  return fullPage ? (
    <ErrorStatusFullPage
      className={`${errorStatusClasses.fullPage} ${rootClassName}`}
      sx={sx}
    >
      {card}
    </ErrorStatusFullPage>
  ) : (
    card
  );
}
