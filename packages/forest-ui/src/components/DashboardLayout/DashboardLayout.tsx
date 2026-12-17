"use client";

import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import AppBar, { AppBarProps } from "@mui/material/AppBar";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import {
  styled,
  SxProps,
  Theme,
  useTheme,
  useThemeProps,
} from "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  ComponentType,
  PropsWithChildren,
  ReactNode,
  Ref,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import dashboardContext, {
  DashboardMiniLabel,
  DashboardVariant,
  DrawerState,
  Viewport,
} from "../../contexts/dashboardContext";
import windowContext from "../../contexts/windowContext";
import { LayoutNavigation } from "../../types/navigation";
import { mergeClasses } from "../../utils/classes";
import { DashboardItemProps } from "../DashboardItem/DashboardItem";
import DashboardList from "../DashboardList/DashboardList";
import Link from "../Link";
import dashboardLayoutClasses, {
  DashboardLayoutClasses,
  dashboardLayoutName,
} from "./dashboardLayoutClasses";

/**
 * Branding options for the layout title area.
 */
export interface Branding {
  /**
   * Product/application title displayed in the top app bar.
   *
   * @defaultValue "App"
   */
  title?: string;
  /**
   * Optional logo element rendered next to the title.
   */
  logo?: ReactNode;
  /**
   * URL used when clicking the app title/logo block.
   *
   * @defaultValue "/"
   */
  homeUrl?: string;
}

/**
 * Slot components for replacing or augmenting parts of the layout UI.
 */
export interface DashboardLayoutSlots {
  /**
   * Custom content rendered in place of the default title/logo block.
   */
  appTitle?: ReactNode;
  /**
   * Toolbar actions rendered on the right side of the top app bar.
   */
  toolbarActions?: ReactNode;
  /**
   * Optional header content rendered at the top of sidebar navigation.
   *
   * @defaultValue null
   */
  sidebarHeader?: ReactNode;
  /**
   * Optional footer content rendered at the bottom of sidebar navigation.
   *
   * @defaultValue null
   */
  sidebarFooter?: ReactNode;
  /**
   * Optional custom renderer for dashboard navigation items.
   *
   * @defaultValue DashboardItem
   */
  dashboardItem?: ComponentType<DashboardItemProps>;
  /**
   * Content of the app footer, a `<footer>` under the page content, e.g.
   * the app's version. It stays in view while the content scrolls; `appFooter`
   * sets whether it spans the sidebar.
   *
   * @defaultValue null
   */
  appFooter?: ReactNode;
}

/**
 * Slot props for internal subcomponents.
 */
export interface DashboardLayoutSlotProps {
  /**
   * Props forwarded to the app header, the top app bar.
   */
  appHeader?: AppBarProps;
}

/**
 * Where the app header or app footer sits against the sidebar.
 *
 * - `"overlap"` — it spans the layout, across the sidebar.
 * - `"underlap"` — the sidebar runs past it to the layout's edge, and it sits
 *   beside the sidebar. Only on tablets and desktops; on phones it acts as
 *   `"overlap"`.
 * - `"hidden"` — it isn't rendered.
 */
export type DashboardLayoutPlacement = "overlap" | "underlap" | "hidden";

/**
 * Props for {@link DashboardLayout}.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 */
export interface DashboardLayoutProps<
  TRoute extends string = string,
> extends Required<PropsWithChildren> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<DashboardLayoutClasses>;
  /**
   * Optional app branding for title/logo/home link; `null` hides the
   * default branding block.
   */
  branding?: Branding | null;
  /**
   * Navigation definition for the dashboard.
   *
   * @defaultValue []
   */
  navigation: LayoutNavigation<TRoute>;
  /**
   * Whether the sidebar should start collapsed in desktop size screens.
   * Until the user opens or closes the drawer, it follows this default for the
   * current viewport, including after server rendering.
   *
   * @defaultValue false
   */
  defaultSidebarCollapsed?: boolean;
  /**
   * Whether the sidebar is collapsed: a mini rail on desktop, hidden on
   * smaller screens. Set it to control the sidebar, with
   * `onSidebarCollapsedChange`; `defaultSidebarCollapsed` is then ignored.
   * Left undefined, the layout manages the sidebar itself. On tablets and
   * phones `false` only expands the sidebar once the user opens it there.
   */
  sidebarCollapsed?: boolean;
  /**
   * Called when the menu button, a backdrop click or a navigation on mobile
   * collapses or expands the sidebar, whether or not it is controlled. Check
   * the viewport before saving the value as a preference, as closing the
   * mobile drawer reports `true` too.
   *
   * @param collapsed - Whether the sidebar should now be collapsed.
   */
  onSidebarCollapsedChange?: (collapsed: boolean) => void;
  /**
   * Whether sidebar mini-collapse behavior is disabled for desktop/tablet,
   * keeping the drawer fully expanded there.
   *
   * @defaultValue false
   */
  disableCollapsibleSidebar?: boolean;
  /**
   * Where the app header, the top app bar, sits: across the sidebar
   * (`"overlap"`), beside it with the sidebar running to the top
   * (`"underlap"`, tablets and desktops only), or not at all (`"hidden"`).
   * Without it, the sidebar is toggled by a round button on its edge.
   *
   * @defaultValue "overlap"
   */
  appHeader?: DashboardLayoutPlacement;
  /**
   * Where the app footer, from `slots.appFooter`, sits: across the sidebar
   * (`"overlap"`), beside it with the sidebar running to the bottom
   * (`"underlap"`, tablets and desktops only), or not at all (`"hidden"`).
   *
   * @defaultValue "overlap"
   */
  appFooter?: DashboardLayoutPlacement;
  /**
   * Whether the entire navigation UI (drawer + menu icon) is hidden.
   *
   * @defaultValue false
   */
  hideNavigation?: boolean;
  /**
   * Hide dashboard item icons in the sidebar navigation.
   *
   * @defaultValue false
   */
  hideIcons?: boolean;
  /**
   * Visual style of the navigation. `"rail"` moves the menu button from the
   * app header to a round toggle on the sidebar's edge (on tablets and
   * desktops; phones keep the app header's), runs items to that edge with a
   * bar marking the selected one, and drops the app header's and footer's
   * borders. Everything else is the same in both.
   *
   * @defaultValue "standard"
   */
  variant?: DashboardVariant;
  /**
   * Where the mini rail shows each item's title: under its icon, or in a
   * tooltip on hover or focus.
   *
   * @defaultValue "below"
   */
  sidebarMiniLabel?: DashboardMiniLabel;
  /**
   * Width of the sidebar when expanded.
   *
   * @defaultValue 240
   */
  sidebarExpandedWidth?: number;
  /**
   * Width of the sidebar when mini. Items stay centred in what a scrollbar
   * leaves of it.
   *
   * @defaultValue 80
   */
  sidebarMiniWidth?: number;
  /**
   * Component overrides for internal layout slots.
   *
   * @defaultValue {}
   */
  slots?: DashboardLayoutSlots;
  /**
   * Props forwarded into slot components.
   */
  slotProps?: DashboardLayoutSlotProps;
  /**
   * System style overrides for the layout root.
   */
  sx?: SxProps;
  /**
   * Adjusts the height/density of each dashboard item.
   *
   * @defaultValue "medium"
   */
  size?: "small" | "medium";
  /**
   * Text of the link, first in the tab order, that skips past the app bar and
   * navigation to the page's content. It's hidden until it has keyboard focus.
   *
   * @defaultValue "Skip to content"
   */
  skipLinkText?: string;
  /**
   * Ref to the root layout element.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * Internal computed owner state shared with styled layout slots.
 */
interface DashboardLayoutOwnerState extends DashboardLayoutProps {
  /**
   * Whether viewport is at least `sm`.
   */
  isSm: boolean;
  /**
   * Whether viewport is at least `md`.
   */
  isMd: boolean;
  /**
   * Responsive viewport bucket derived from breakpoints.
   */
  viewport: Viewport;
  /**
   * Whether the drawer is currently expanded/open.
   */
  drawerExpanded: boolean;
  /**
   * Transition-latched expanded completion flag.
   */
  hasExpanded: boolean;
  /**
   * Transition-latched collapsed completion flag.
   */
  hasCollapsed: boolean;
  /**
   * Whether transition-driven style mixins are enabled.
   */
  hasTransitions: boolean;
  /**
   * Resolved navigation style.
   */
  variant: DashboardVariant;
}

/**
 * Computes non-expanded drawer width based on viewport mode.
 *
 * @param viewport - Current responsive viewport bucket.
 * @param expanded - Expanded drawer width.
 * @param mini - Mini drawer width.
 * @returns Width to use when drawer is not expanded.
 */
function getDrawerWidth(viewport: Viewport, expanded: number, mini: number) {
  return viewport === "desktop" ? mini : viewport === "tablet" ? 0 : expanded;
}

/**
 * Creates a transition style mixin for a single CSS property.
 *
 * @param isExpanded - Whether transition should use entering or leaving duration.
 * @param property - CSS property to animate.
 * @returns MUI `sx` transition object.
 */
function getDrawerSxTransitionMixin(isExpanded: boolean, property: string) {
  return {
    /**
     * Builds the transition using the theme's sharp easing and enter/leave duration.
     *
     * @param theme - Active MUI theme.
     * @returns CSS `transition` value.
     */
    transition: (theme: Theme) =>
      theme.transitions.create(property, {
        easing: theme.transitions.easing.sharp,
        duration: isExpanded
          ? theme.transitions.duration.enteringScreen
          : theme.transitions.duration.leavingScreen,
      }),
  };
}

/**
 * The CSS variable that holds the app bar's height, for page content.
 */
export const dashboardLayoutToolbarHeightVar =
  "--ForestDashboardLayout-toolbarHeight";

/**
 * Sets {@link dashboardLayoutToolbarHeightVar} from the theme's toolbar
 * mixin, which gives the app bar's height, with its media queries.
 *
 * @param theme - Active MUI theme.
 * @returns The variable's declarations.
 */
function toolbarHeightVars(theme: Theme) {
  /**
   * A `minHeight` as CSS.
   *
   * @param value - A number of pixels, or a CSS length.
   * @returns The CSS length.
   */
  const length = (value: unknown) =>
    typeof value === "number" ? `${value}px` : String(value);
  /** Declarations of the variable, nested like the mixin. */
  interface Vars {
    [key: string]: string | Vars;
  }
  /**
   * Turns each `minHeight` into the variable, keeping the media queries
   * around it, such as MUI's landscape height nested inside `up("xs")`.
   *
   * @param styles - A level of the mixin.
   * @returns The variable's declarations at that level.
   */
  const convert = (styles: object): Vars => {
    /** The declarations at this level. */
    const vars: Vars = {};
    for (const [key, value] of Object.entries(styles)) {
      if (key === "minHeight") {
        vars[dashboardLayoutToolbarHeightVar] = length(value);
      } else if (value && typeof value === "object") {
        /** The nested declarations. */
        const nested = convert(value);
        if (Object.keys(nested).length > 0) vars[key] = nested;
      }
    }
    return vars;
  };
  return convert(theme.mixins.toolbar);
}

/**
 * Root layout container slot.
 */
const DashboardLayoutRoot = styled("div", {
  name: dashboardLayoutName,
  slot: "root",
})<{ ownerState: DashboardLayoutOwnerState }>(({ theme }) => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  height: "100vh",
  width: "100vw",
  ...toolbarHeightVars(theme),
}));

/**
 * Top app bar slot.
 */
const DashboardLayoutAppHeader = styled(AppBar, {
  name: dashboardLayoutName,
  slot: "appHeader",
})<{ ownerState: DashboardLayoutOwnerState }>(({ theme }) => ({
  displayPrint: "none",
  [`&&`]: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderColor: (theme.vars ?? theme).palette.divider,
    boxShadow: "none",
    zIndex: theme.zIndex.drawer + 1,
  },
}));

/**
 * Toolbar container slot inside the app bar.
 */
const DashboardLayoutToolbar = styled(Toolbar, {
  name: dashboardLayoutName,
  slot: "toolbar",
})({
  gap: 8,
});

/**
 * Clickable title link slot.
 */
const DashboardLayoutTitleLink = styled(Link, {
  name: dashboardLayoutName,
  slot: "titleLink",
})({ textDecoration: "none", display: "flex", alignItems: "center" });

/**
 * Title/logo wrapper slot.
 */
const DashboardLayoutTitleArea = styled("div", {
  name: dashboardLayoutName,
  slot: "titleArea",
})({
  display: "flex",
  alignItems: "center",
});

/**
 * Logo container slot.
 */
const DashboardLayoutTitleLogo = styled("div", {
  name: dashboardLayoutName,
  slot: "titleLogo",
})({
  position: "relative",
  height: 40,
  display: "flex",
  alignItems: "center",
  "& img": { maxHeight: 40 },
});

/**
 * Title text slot.
 */
const DashboardLayoutTitleText = styled(Typography, {
  name: dashboardLayoutName,
  slot: "titleText",
})({
  fontWeight: 700,
  ml: 1,
  whiteSpace: "nowrap",
  lineHeight: 1,
});

/**
 * Right-aligned toolbar actions slot.
 */
const DashboardLayoutActions = styled("div", {
  name: dashboardLayoutName,
  slot: "actions",
})({
  flex: 1,
  justifyContent: "end",
  marginLeft: "auto",
  display: "flex",
  alignItems: "center",
  gap: 8,
});

/**
 * Sidebar drawer slot.
 */
const DashboardLayoutDrawer = styled(Drawer, {
  name: dashboardLayoutName,
  slot: "navigationDrawer",
})<{ ownerState: DashboardLayoutOwnerState }>(({ ownerState }) => ({
  display: "block",
  displayPrint: "none",
  maxWidth: "100vw",
  flexShrink: 0,
  overflowX: "hidden",
  ...(ownerState.viewport === "mobile" ? { position: "absolute" } : {}),
  [`& .MuiDrawer-paper`]: {
    position: "absolute",
    maxWidth: "100vw",
    boxSizing: "border-box",
    backgroundImage: "none",
    overflowX: "hidden",
  },
}));

/**
 * Round toggle on the sidebar's edge, with the `"rail"` variant or without
 * the app header.
 */
const DashboardLayoutRailButton = styled(IconButton, {
  name: dashboardLayoutName,
  slot: "railButton",
})(({ theme }) => ({
  position: "absolute",
  zIndex: theme.zIndex.drawer + 2,
  width: 32,
  height: 32,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  filter: `drop-shadow(0px 2px 4px ${(theme.vars ?? theme).palette.primary.main})`,
  "&:hover": {
    backgroundColor: (theme.vars ?? theme).palette.primary.dark,
    filter: `drop-shadow(0px 2px 4px ${(theme.vars ?? theme).palette.primary.dark})`,
  },
}));

/**
 * Navigation `<nav>` container slot inside the drawer.
 */
const DashboardLayoutNav = styled("nav", {
  name: dashboardLayoutName,
  slot: "navigationNav",
})<{ ownerState: DashboardLayoutOwnerState }>({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  overflow: "auto",
  overflowX: "hidden",
  paddingTop: 8,
});

/**
 * Holds the drawer and the main content area. It's the drawer paper's
 * containing block, so the sidebar stops above a footer that spans the layout.
 */
const DashboardLayoutBody = styled("div", {
  name: dashboardLayoutName,
  slot: "body",
})({
  position: "relative",
  display: "flex",
  flex: 1,
  minHeight: 0,
});

/**
 * Main content area slot (to the right of the drawer).
 */
const DashboardLayoutMain = styled("div", {
  name: dashboardLayoutName,
  slot: "main",
})({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minWidth: 0,
});

/**
 * Scrolling wrapper around the children: the page's main landmark, and the
 * skip link's target.
 */
const DashboardLayoutContent = styled("main", {
  name: dashboardLayoutName,
  slot: "content",
})({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  overflow: "auto",
  "&:focus": { outline: "none" },
});

/**
 * App footer under the scrolling content, divided from it like the app
 * header is.
 */
const DashboardLayoutAppFooter = styled("footer", {
  name: dashboardLayoutName,
  slot: "appFooter",
})<{ ownerState: DashboardLayoutOwnerState }>(({ ownerState, theme }) => ({
  flexShrink: 0,
  width: "100%",
  boxSizing: "border-box",
  borderTop:
    ownerState.variant === "rail"
      ? "none"
      : `1px solid ${(theme.vars ?? theme).palette.divider}`,
  displayPrint: "none",
}));

/**
 * Link to the main content, off screen until it has keyboard focus.
 */
const DashboardLayoutSkipLink = styled("a", {
  name: dashboardLayoutName,
  slot: "skipLink",
})(({ theme }) => ({
  position: "fixed",
  top: 8,
  left: 8,
  zIndex: theme.zIndex.tooltip + 1,
  padding: "8px 16px",
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.primary.main,
  boxShadow: (theme.vars ?? theme).shadows[4],
  ...theme.typography.button,
  transform: "translateY(-200%)",
  "&:focus": {
    transform: "none",
    outline: `2px solid ${(theme.vars ?? theme).palette.primary.main}`,
    outlineOffset: 2,
  },
}));

/**
 * Responsive dashboard application shell.
 *
 * Handles:
 * - top app bar,
 * - responsive permanent/temporary drawer modes,
 * - mini/expanded/collapsed drawer orchestration,
 * - transition-aware context values consumed by child navigation components.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 * @param inProps - Layout props before theme defaults are resolved.
 * @returns Full dashboard shell with contextual drawer state.
 */
function DashboardLayout<TRoute extends string>(
  inProps: DashboardLayoutProps<TRoute>
) {
  /**
   * Theme-resolved component props.
   */
  const themedProps = useThemeProps({
    props: inProps,
    name: dashboardLayoutName,
  });
  /** Ref to the root layout element. */
  const { ref } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(dashboardLayoutClasses, themedProps.classes);
  /**
   * MUI theme instance used for breakpoints and transitions.
   */
  const theme = useTheme();
  /**
   * Optional custom window context (SSR/iframe-safe media/query container support).
   */
  const appWindowContext = useContext(windowContext);

  /** Visual style of the navigation. */
  const variant = themedProps.variant ?? "standard";
  /** Where the mini rail shows each item's title. */
  const miniLabel = themedProps.sidebarMiniLabel ?? "below";
  /**
   * Drawer width in mini (desktop collapsed rail) mode.
   */
  const drawerMiniWidth = themedProps.sidebarMiniWidth ?? 80;
  /**
   * Drawer width in expanded mode.
   */
  const drawerExpandedWidth = themedProps.sidebarExpandedWidth ?? 240;

  /**
   * Whether the viewport is at least `sm`.
   */
  const isSm = useMediaQuery(
    theme.breakpoints.up("sm"),
    appWindowContext && { matchMedia: appWindowContext.matchMedia }
  );
  /**
   * Whether the viewport is at least `md`.
   */
  const isMd = useMediaQuery(
    theme.breakpoints.up("md"),
    appWindowContext && { matchMedia: appWindowContext.matchMedia }
  );

  /**
   * Viewport bucket derived from breakpoints.
   */
  const viewport: Viewport = isMd ? "desktop" : isSm ? "tablet" : "mobile";
  /**
   * Whether transition-driven style updates should run.
   */
  const hasTransitions =
    isSm && (!themedProps.disableCollapsibleSidebar || isMd);

  /**
   * Drawer state for the current viewport before the user changes it.
   */
  const defaultDrawerState: DrawerState =
    viewport !== "desktop"
      ? "collapsed"
      : themedProps.disableCollapsibleSidebar ||
          !themedProps.defaultSidebarCollapsed
        ? "expanded"
        : "mini";

  /**
   * Drawer state while uncontrolled.
   */
  const [uncontrolledDrawerState, setUncontrolledDrawerState] =
    useState<DrawerState>(defaultDrawerState);
  /** Whether `sidebarCollapsed` controls the drawer. */
  const controlled = themedProps.sidebarCollapsed !== undefined;
  /**
   * The collapsed state for the viewport: a mini rail on desktop, unless
   * the sidebar can't collapse there, and hidden on smaller screens.
   */
  const collapsedState: DrawerState =
    viewport !== "desktop"
      ? "collapsed"
      : themedProps.disableCollapsibleSidebar
        ? "expanded"
        : "mini";
  /** The viewport the user expanded the drawer on, while it stays open. */
  const [expandedOn, setExpandedOn] = useState<Viewport | null>(null);
  /**
   * Primary drawer state. Off desktop a controlled sidebar only expands
   * once the user opens it, so a remembered desktop preference doesn't open
   * the drawer over the page on load.
   */
  const drawerState: DrawerState = controlled
    ? themedProps.sidebarCollapsed ||
      (viewport !== "desktop" && expandedOn !== viewport)
      ? collapsedState
      : "expanded"
    : uncontrolledDrawerState;

  /** Id of the navigation, which the menu button controls. */
  const navigationId = useId();
  /** Id of the main content, which the skip link targets. */
  const mainId = useId();

  /**
   * Whether the drawer has been opened or closed since mount.
   */
  const drawerChangedRef = useRef(false);

  /**
   * Whether drawer is currently expanded/open.
   */
  const drawerExpanded = drawerState === "expanded";
  /**
   * Whether menu toggle should be hidden.
   */
  const hideMenuButton =
    themedProps.hideNavigation ||
    (viewport === "desktop" && themedProps.disableCollapsibleSidebar);

  /**
   * Expanded transition-complete flag.
   */
  const [hasExpanded, setHasExpanded] = useState(drawerExpanded);
  /**
   * Collapsed transition-complete flag.
   */
  const [hasCollapsed, setHasCollapsed] = useState(!drawerExpanded);

  /**
   * Expands or collapses the drawer, reporting the change; while
   * controlled, only reports it.
   *
   * @param expanded - Whether the drawer should be expanded.
   */
  const setDrawerExpanded = (expanded: boolean) => {
    if ((expanded ? "expanded" : collapsedState) === drawerState) return;
    drawerChangedRef.current = true;
    setExpandedOn(expanded ? viewport : null);
    themedProps.onSidebarCollapsedChange?.(!expanded);
    if (!controlled)
      setUncontrolledDrawerState(expanded ? "expanded" : collapsedState);
  };

  /**
   * Normalizes drawer state after viewport changes. Until the drawer is
   * changed, it follows the default for the viewport, as `useMediaQuery`
   * reports `false` during server rendering and hydration.
   */
  useEffect(() => {
    if (!drawerChangedRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUncontrolledDrawerState(defaultDrawerState);
      return;
    }
    if (!drawerExpanded) {
      switch (viewport) {
        case "desktop":
          setUncontrolledDrawerState((prev) => {
            if (themedProps.disableCollapsibleSidebar) return "expanded";
            return prev === "collapsed" ? "mini" : prev;
          });
          break;
        case "tablet":
        case "mobile":
          setUncontrolledDrawerState((prev) =>
            prev === "mini" ? "collapsed" : prev
          );
          break;
      }
    }
  }, [
    defaultDrawerState,
    drawerExpanded,
    themedProps.disableCollapsibleSidebar,
    viewport,
  ]);

  /**
   * Tracks expanded transition completion.
   */
  useEffect(() => {
    if (drawerExpanded) {
      /** Timer that marks the expand transition finished. */
      const t = setTimeout(
        () => setHasExpanded(true),
        theme.transitions.duration.enteringScreen
      );
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasExpanded(false);
  }, [drawerExpanded, theme]);

  /**
   * Tracks collapsed transition completion.
   */
  useEffect(() => {
    if (!drawerExpanded) {
      /** Timer that marks the collapse transition finished. */
      const t = setTimeout(
        () => setHasCollapsed(true),
        theme.transitions.duration.leavingScreen
      );
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasCollapsed(false);
  }, [drawerExpanded, theme]);

  /**
   * Non-expanded drawer width for current viewport mode.
   */
  const drawerCollapsedWidth = getDrawerWidth(
    viewport,
    drawerExpandedWidth,
    drawerMiniWidth
  );

  /**
   * Shared computed state used by styled slots.
   */
  const ownerState: DashboardLayoutOwnerState = {
    ...themedProps,
    isSm,
    isMd,
    viewport,
    drawerExpanded,
    hasExpanded,
    hasCollapsed,
    hasTransitions,
    variant,
  };

  /** Dashboard context value, stable while the layout state is unchanged. */
  const dashboardValue = useMemo(
    () => ({
      drawerState,
      viewport,
      drawerExpanded,
      hasCollapsed,
      hasExpanded,
      hasTransitions,
      drawerExpandedWidth,
      drawerMiniWidth,
      variant,
      miniLabel,
    }),
    [
      drawerState,
      viewport,
      drawerExpanded,
      hasCollapsed,
      hasExpanded,
      hasTransitions,
      drawerExpandedWidth,
      drawerMiniWidth,
      variant,
      miniLabel,
    ]
  );

  /** Whether the app header is left out. */
  const appHeaderHidden = themedProps.appHeader === "hidden";
  /** Whether the app footer is left out. */
  const appFooterHidden = themedProps.appFooter === "hidden";
  /** Whether the sidebar runs up beside the app header; not on mobile. */
  const appHeaderUnderlap =
    themedProps.appHeader === "underlap" && viewport !== "mobile";
  /** Whether the sidebar runs down beside the app footer; not on mobile. */
  const appFooterUnderlap =
    themedProps.appFooter === "underlap" && viewport !== "mobile";

  /** Whether the menu button is the round toggle on the sidebar's edge. */
  const edgeToggle =
    appHeaderHidden || (variant === "rail" && viewport !== "mobile");

  /** The menu button's accessible name. */
  const menuButtonLabel = `${drawerExpanded ? "Collapse" : "Expand"} navigation menu`;

  /** The app footer, when `slots.appFooter` is set and it isn't hidden. */
  const appFooter =
    themedProps.slots?.appFooter && !appFooterHidden ? (
      <DashboardLayoutAppFooter
        className={classes.appFooter}
        ownerState={ownerState}
      >
        {themedProps.slots.appFooter}
      </DashboardLayoutAppFooter>
    ) : null;

  /** The app header: across the layout, or beside the sidebar when underlapped. */
  const appHeader = appHeaderHidden ? null : (
    <DashboardLayoutAppHeader
      className={classes.appHeader}
      color="inherit"
      elevation={0}
      position={appHeaderUnderlap ? "static" : "absolute"}
      {...themedProps.slotProps?.appHeader}
      ownerState={ownerState}
      sx={{
        displayPrint: "none",
        [`&&`]: {
          borderWidth: 0,
          borderBottomWidth: variant === "rail" ? 0 : 1,
          borderStyle: "solid",
          /**
           * Uses the theme divider colour for the bottom border.
           *
           * @param theme - Active MUI theme.
           * @returns Divider colour.
           */
          borderColor: (theme) => (theme.vars ?? theme).palette.divider,
          boxShadow: "none",
          /**
           * Stacks the app bar above the drawer.
           *
           * @param theme - Active MUI theme.
           * @returns z-index one above the drawer.
           */
          zIndex: (theme) => theme.zIndex.drawer + 1,
        },
        ...themedProps.slotProps?.appHeader?.sx,
      }}
    >
      <DashboardLayoutToolbar
        className={classes.toolbar}
        sx={{
          backgroundColor: "inherit",
          // Lines up the menu button with the layout's edge; beside the
          // sidebar it would cover the sidebar's border.
          ...(edgeToggle || appHeaderUnderlap
            ? {}
            : { mx: { xs: -0.75, sm: -1 } }),
        }}
      >
        <DashboardLayoutTitleArea className={classes.titleArea}>
          {!hideMenuButton && !edgeToggle ? (
            <Tooltip
              enterDelay={1000}
              title={`${drawerExpanded ? "Collapse" : "Expand"} menu`}
            >
              <div>
                <IconButton
                  aria-controls={
                    themedProps.hideNavigation ? undefined : navigationId
                  }
                  aria-expanded={drawerExpanded}
                  aria-label={menuButtonLabel}
                  className={classes.menuButton}
                  color="inherit"
                  onClick={() => setDrawerExpanded(!drawerExpanded)}
                >
                  {drawerExpanded ? <MenuOpenIcon /> : <MenuIcon />}
                </IconButton>
              </div>
            </Tooltip>
          ) : null}

          {themedProps.slots?.appTitle ? (
            themedProps.slots.appTitle
          ) : (
            <DashboardLayoutTitleLink
              className={classes.titleLink}
              href={themedProps.branding?.homeUrl ?? "/"}
            >
              <DashboardLayoutTitleLogo className={classes.titleLogo}>
                {themedProps.branding?.logo}
              </DashboardLayoutTitleLogo>
              <DashboardLayoutTitleText
                className={classes.titleText}
                sx={{
                  color: (theme.vars ?? theme).palette.primary.main,
                  ml: 1,
                }}
                variant="h6"
              >
                {themedProps.branding?.title ?? "App"}
              </DashboardLayoutTitleText>
            </DashboardLayoutTitleLink>
          )}
        </DashboardLayoutTitleArea>

        <DashboardLayoutActions className={classes.actions}>
          {themedProps.slots?.toolbarActions}
        </DashboardLayoutActions>
      </DashboardLayoutToolbar>
    </DashboardLayoutAppHeader>
  );

  return (
    <dashboardContext.Provider value={dashboardValue}>
      <DashboardLayoutRoot
        className={[
          classes.root,
          variant === "rail" ? classes.variantRail : classes.variantStandard,
          viewport === "desktop"
            ? classes.viewportDesktop
            : viewport === "tablet"
              ? classes.viewportTablet
              : classes.viewportMobile,
          appHeaderUnderlap && classes.appHeaderUnderlap,
          appFooterUnderlap && classes.appFooterUnderlap,
          appHeaderHidden && classes.appHeaderHidden,
          appFooterHidden && classes.appFooterHidden,
        ]
          .filter(Boolean)
          .join(" ")}
        ownerState={ownerState}
        ref={ref}
        sx={{ ...themedProps.sx }}
      >
        <DashboardLayoutSkipLink
          className={classes.skipLink}
          href={`#${mainId}`}
        >
          {themedProps.skipLinkText ?? "Skip to content"}
        </DashboardLayoutSkipLink>
        {appHeaderUnderlap ? null : appHeader}
        <DashboardLayoutBody className={classes.body}>
          {edgeToggle && !hideMenuButton ? (
            <Tooltip
              enterDelay={1000}
              placement="right"
              title={`${drawerExpanded ? "Collapse" : "Expand"} menu`}
            >
              <DashboardLayoutRailButton
                aria-controls={navigationId}
                aria-expanded={drawerExpanded}
                aria-label={menuButtonLabel}
                className={[classes.menuButton, classes.railButton].join(" ")}
                onClick={() => setDrawerExpanded(!drawerExpanded)}
                sx={{
                  top: `calc(var(${dashboardLayoutToolbarHeightVar}) / 2 - 16px)`,
                  left:
                    viewport === "mobile"
                      ? 8
                      : Math.max(
                          (drawerExpanded
                            ? drawerExpandedWidth
                            : drawerCollapsedWidth) - 16,
                          8
                        ),
                  ...getDrawerSxTransitionMixin(drawerExpanded, "left"),
                }}
              >
                {drawerExpanded ? <MenuOpenIcon /> : <MenuIcon />}
              </DashboardLayoutRailButton>
            </Tooltip>
          ) : null}
          {!themedProps.hideNavigation ? (
            <DashboardLayoutDrawer
              ModalProps={{ keepMounted: true }}
              className={[
                classes.navigationDrawer,
                drawerExpanded ? classes.drawerOpen : classes.drawerClosed,
              ].join(" ")}
              container={
                viewport === "mobile"
                  ? appWindowContext?.document.body
                  : undefined
              }
              onClose={() => setDrawerExpanded(false)}
              open={drawerExpanded}
              ownerState={ownerState}
              // On mobile the drawer is a modal dialog, which needs a name.
              slotProps={
                viewport === "mobile"
                  ? { paper: { "aria-label": "Main navigation" } }
                  : undefined
              }
              sx={{
                width: drawerExpanded
                  ? drawerExpandedWidth
                  : drawerCollapsedWidth,
                maxWidth: "100vw",
                ...getDrawerSxTransitionMixin(drawerExpanded, "width"),
                [`& .MuiDrawer-paper`]: {
                  width: drawerExpanded
                    ? drawerExpandedWidth
                    : drawerCollapsedWidth,
                  maxWidth: "100vw",
                  ...getDrawerSxTransitionMixin(drawerExpanded, "width"),
                },
              }}
              variant={viewport === "mobile" ? "temporary" : "permanent"}
            >
              {appHeaderUnderlap || appHeaderHidden ? null : <Toolbar />}
              <DashboardLayoutNav
                aria-label="Main navigation"
                className={classes.navigationNav}
                id={navigationId}
                // A zero-width drawer (tablet, collapsed) keeps its links out of the tab order.
                inert={
                  viewport !== "mobile" &&
                  !drawerExpanded &&
                  drawerCollapsedWidth === 0
                }
                ownerState={ownerState}
                sx={{
                  ...(hasTransitions
                    ? getDrawerSxTransitionMixin(hasExpanded, "padding")
                    : {}),
                }}
              >
                {themedProps.slots?.sidebarHeader}
                <DashboardList
                  hideIcons={themedProps.hideIcons}
                  navigation={themedProps.navigation}
                  onLinkClick={() => {
                    if (viewport === "mobile") setDrawerExpanded(false);
                  }}
                  size={themedProps.size}
                  slots={{ dashboardItem: themedProps.slots?.dashboardItem }}
                />
                {themedProps.slots?.sidebarFooter}
              </DashboardLayoutNav>
            </DashboardLayoutDrawer>
          ) : null}

          <DashboardLayoutMain className={classes.main}>
            {appHeaderUnderlap ? (
              appHeader
            ) : appHeaderHidden ? null : (
              <Toolbar sx={{ displayPrint: "none" }} />
            )}
            <DashboardLayoutContent
              className={classes.content}
              id={mainId}
              tabIndex={-1}
            >
              {themedProps.children}
            </DashboardLayoutContent>
            {appFooterUnderlap ? appFooter : null}
          </DashboardLayoutMain>
        </DashboardLayoutBody>
        {appFooterUnderlap ? null : appFooter}
      </DashboardLayoutRoot>
    </dashboardContext.Provider>
  );
}

/**
 * Default export for the responsive dashboard shell component.
 */
export default DashboardLayout;
