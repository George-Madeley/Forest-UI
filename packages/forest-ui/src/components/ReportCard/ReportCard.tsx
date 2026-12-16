"use client";

import Avatar from "@mui/material/Avatar";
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
import { HTMLAttributes, ReactNode, Ref } from "react";

import getMesh from "../../styles/getMesh";
import { mergeClasses } from "../../utils/classes";
import reportCardClasses, {
  ReportCardClasses,
  ReportCardClassKey,
  reportCardName,
} from "./reportCardClasses";

/**
 * The severities a `ReportCard` can show, as in MUI's `Alert`.
 */
export type ReportCardSeverity = "success" | "info" | "warning" | "error";

/**
 * Props for the `ReportCard` component. Other props and the ref go to the root
 * element: the card, or the full-page wrapper with `fullPage`.
 */
export interface ReportCardProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ReportCardClasses>;
  /**
   * The icon in the header's avatar.
   */
  icon?: ReactNode;
  /**
   * Colours the header with the theme's palette colour of this severity.
   * Without one, the header uses the primary colour.
   */
  severity?: ReportCardSeverity;
  /**
   * Large text under the avatar, such as a status code. Without one, the
   * header shows only the avatar.
   */
  headline?: ReactNode;
  /**
   * The heading: an `h1` with `fullPage`, else an `h2`.
   */
  title?: ReactNode;
  /**
   * The text under the heading.
   */
  message?: ReactNode;
  /**
   * Buttons in a row under the message, stacked on small screens.
   */
  actions?: ReactNode;
  /**
   * Content under the buttons.
   */
  children?: ReactNode;
  /**
   * Whether to fill the viewport and centre the card, for a route of its own.
   * Otherwise the card sizes to its container.
   * @default false
   */
  fullPage?: boolean;
  /**
   * Picks the header's mesh, so a card can keep the same one.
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
 * The class key of each severity.
 */
const severityClassKeys = {
  success: "colorSuccess",
  info: "colorInfo",
  warning: "colorWarning",
  error: "colorError",
} as const satisfies Record<ReportCardSeverity, ReportCardClassKey>;

/**
 * The root element with `fullPage`, filling the viewport and centring the card.
 */
const ReportCardFullPage = styled("div", {
  name: reportCardName,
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
const ReportCardCard = styled(Card, {
  name: reportCardName,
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
 * The header, with the mesh behind the avatar and the headline.
 */
const ReportCardHeader = styled(Stack, {
  name: reportCardName,
  slot: "header",
})<{ ownerState: { severity?: ReportCardSeverity } }>(
  ({ theme, ownerState }) => ({
    alignItems: "center",
    gap: theme.spacing(1),
    paddingBlock: theme.spacing(5),
    color: theme.palette[ownerState.severity ?? "primary"].contrastText,
  })
);

/**
 * The frosted avatar holding the icon.
 */
const ReportCardAvatar = styled(Avatar, {
  name: reportCardName,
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
 * The large text under the avatar.
 */
const ReportCardHeadline = styled("p", {
  name: reportCardName,
  slot: "headline",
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
const ReportCardContent = styled(CardContent, {
  name: reportCardName,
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
const ReportCardTitle = styled("h1", {
  name: reportCardName,
  slot: "title",
})(({ theme }) => ({ ...theme.typography.h4, margin: 0, fontWeight: 600 }));

/**
 * The text under the heading.
 */
const ReportCardMessage = styled("p", {
  name: reportCardName,
  slot: "message",
})(({ theme }) => ({
  ...theme.typography.body1,
  margin: 0,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

/**
 * The row of buttons, stacked on small screens.
 */
const ReportCardActions = styled("div", {
  name: reportCardName,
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
 * A card that reports a state, such as an error or loading: a mesh header with
 * an icon and an optional headline, then a heading, a message, buttons and any
 * content. The header has the theme's primary colour, or that of `severity`. It
 * sizes to its container, or fills the viewport with `fullPage`.
 * `ErrorReport` and `LoadingReport` are built on it.
 *
 * @param inProps - The component props.
 * @returns The rendered card.
 */
export default function ReportCard(inProps: ReportCardProps) {
  /** Props merged with theme default props for `reportCardName`. */
  const {
    icon,
    severity,
    headline,
    title,
    message,
    actions,
    children,
    fullPage = false,
    seed = 0,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  }: ReportCardProps = useThemeProps({
    props: inProps,
    name: reportCardName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(reportCardClasses, classesProp);
  /** The classes of the outermost element. */
  const rootClassName = [
    classes.root,
    severity && classes[severityClassKeys[severity]],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  /** The card, the root element unless `fullPage` wraps it. */
  const card = (
    <ReportCardCard
      {...(fullPage ? {} : rootProps)}
      className={fullPage ? classes.card : `${classes.card} ${rootClassName}`}
      elevation={fullPage ? 8 : 2}
      ownerState={{ fullPage }}
      sx={fullPage ? undefined : sx}
    >
      <ReportCardHeader
        className={classes.header}
        ownerState={{ severity }}
        sx={(theme) => {
          /** The header's colour. */
          const { main } = theme.palette[severity ?? "primary"];
          return getMesh(
            theme,
            [darken(main, 0.15), main, lighten(main, 0.15)],
            seed
          );
        }}
      >
        <ReportCardAvatar className={classes.avatar}>{icon}</ReportCardAvatar>
        {headline !== undefined && (
          <ReportCardHeadline className={classes.headline}>
            {headline}
          </ReportCardHeadline>
        )}
      </ReportCardHeader>
      <ReportCardContent className={classes.content}>
        <ReportCardTitle as={fullPage ? "h1" : "h2"} className={classes.title}>
          {title}
        </ReportCardTitle>
        {message && (
          <ReportCardMessage className={classes.message}>
            {message}
          </ReportCardMessage>
        )}
        {actions && (
          <ReportCardActions className={classes.actions}>
            {actions}
          </ReportCardActions>
        )}
        {children}
      </ReportCardContent>
    </ReportCardCard>
  );

  return fullPage ? (
    <ReportCardFullPage
      {...rootProps}
      className={`${classes.fullPage} ${rootClassName}`}
      sx={sx}
    >
      {card}
    </ReportCardFullPage>
  ) : (
    card
  );
}
