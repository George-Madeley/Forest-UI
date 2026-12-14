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
  ForwardedRef,
  forwardRef,
  PropsWithChildren,
  ReactNode,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import dashboardContext, {
  DrawerState,
  Viewport,
} from "../../contexts/dashboardContext";
import windowContext from "../../contexts/windowContext";
import { LayoutNavigation } from "../../types/navigation";
import { DashboardItemProps } from "../DashboardItem/DashboardItem";
import DashboardList from "../DashboardList/DashboardList";
import Link from "../Link";
import dashboardLayoutClasses, {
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
   */
  dashboardItem?: ComponentType<DashboardItemProps>;
  /**
   * Content of a `<footer>` under the page content, e.g. the app's version.
   * It stays in view while the content scrolls, and spans the layout under
   * the sidebar unless `footerUnderlap` is set.
   *
   * @defaultValue null
   */
  footer?: ReactNode;
}

/**
 * Slot props for internal subcomponents.
 */
export interface DashboardLayoutSlotProps {
  /**
   * Props forwarded to the top app bar.
   */
  appBar?: AppBarProps;
}

/**
 * Props for {@link DashboardLayout}.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 */
export interface DashboardLayoutProps<
  TRoute extends string = string,
> extends Required<PropsWithChildren> {
  /**
   * Optional app branding for title/logo/home link.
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
   * Whether sidebar mini-collapse behavior is disabled for desktop/tablet.
   *
   * @defaultValue false
   */
  disableCollapsibleSidebar?: boolean;
  /**
   * Runs the sidebar up to the top of the layout, with the app bar beside it
   * instead of across it. Only on tablets and desktops: the mobile drawer
   * always opens under the app bar.
   *
   * @defaultValue false
   */
  headerUnderlap?: boolean;
  /**
   * Runs the sidebar down to the bottom of the layout, with `slots.footer`
   * beside it instead of across it. Only on tablets and desktops.
   *
   * @defaultValue false
   */
  footerUnderlap?: boolean;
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
   * Width of the sidebar when expanded.
   *
   * @defaultValue 280
   */
  sidebarExpandedWidth?: number;
  /**
   * Width of the sidebar when mini. Items stay centred in what a scrollbar
   * leaves of it.
   *
   * @defaultValue 84
   */
  sidebarMiniWidth?: number;
  /**
   * Width of the sidebar when expanded.
   *
   * @deprecated Use `sidebarExpandedWidth`.
   * @defaultValue 280
   */
  drawerExpandedWidth?: number;
  /**
   * Width of the sidebar when mini.
   *
   * @deprecated Use `sidebarMiniWidth`.
   * @defaultValue 84
   */
  drawerMiniWidth?: number;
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
const DashboardLayoutAppBar = styled(AppBar, {
  name: dashboardLayoutName,
  slot: "appBar",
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
 * Footer under the scrolling content.
 */
const DashboardLayoutFooter = styled("footer", {
  name: dashboardLayoutName,
  slot: "footer",
})({ flexShrink: 0 });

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
 * @param ref - Forwarded ref to the root layout element.
 * @returns Full dashboard shell with contextual drawer state.
 */
const DashboardLayout = forwardRef<HTMLDivElement, DashboardLayoutProps>(
  function DashboardLayoutRef<TRoute extends string>(
    inProps: DashboardLayoutProps<TRoute>,
    ref: ForwardedRef<HTMLDivElement>
  ) {
    /**
     * Theme-resolved component props.
     */
    const props = useThemeProps({ props: inProps, name: dashboardLayoutName });
    /**
     * MUI theme instance used for breakpoints and transitions.
     */
    const theme = useTheme();
    /**
     * Optional custom window context (SSR/iframe-safe media/query container support).
     */
    const appWindowContext = useContext(windowContext);

    /**
     * Drawer width in mini (desktop collapsed rail) mode.
     */
    const drawerMiniWidth =
      props.sidebarMiniWidth ?? props.drawerMiniWidth ?? 84;
    /**
     * Drawer width in expanded mode.
     */
    const drawerExpandedWidth =
      props.sidebarExpandedWidth ?? props.drawerExpandedWidth ?? 280;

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
    const hasTransitions = isSm && (!props.disableCollapsibleSidebar || isMd);

    /**
     * Drawer state for the current viewport before the user changes it.
     */
    const defaultDrawerState: DrawerState =
      viewport !== "desktop"
        ? "collapsed"
        : props.disableCollapsibleSidebar || !props.defaultSidebarCollapsed
          ? "expanded"
          : "mini";

    /**
     * Drawer state while uncontrolled.
     */
    const [uncontrolledDrawerState, setUncontrolledDrawerState] =
      useState<DrawerState>(defaultDrawerState);
    /** Whether `sidebarCollapsed` controls the drawer. */
    const controlled = props.sidebarCollapsed !== undefined;
    /**
     * The collapsed state for the viewport: a mini rail on desktop, unless
     * the sidebar can't collapse there, and hidden on smaller screens.
     */
    const collapsedState: DrawerState =
      viewport !== "desktop"
        ? "collapsed"
        : props.disableCollapsibleSidebar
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
      ? props.sidebarCollapsed ||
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
      props.hideNavigation ||
      (viewport === "desktop" && props.disableCollapsibleSidebar);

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
      props.onSidebarCollapsedChange?.(!expanded);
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
              if (props.disableCollapsibleSidebar) return "expanded";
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
      props.disableCollapsibleSidebar,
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
      ...props,
      isSm,
      isMd,
      viewport,
      drawerExpanded,
      hasExpanded,
      hasCollapsed,
      hasTransitions,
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
      ]
    );

    /** Whether the sidebar runs up beside the app bar; not on mobile. */
    const headerUnderlap =
      Boolean(props.headerUnderlap) && viewport !== "mobile";
    /** Whether the sidebar runs down beside the footer; not on mobile. */
    const footerUnderlap =
      Boolean(props.footerUnderlap) && viewport !== "mobile";

    /** The footer, when `slots.footer` is set. */
    const footer = props.slots?.footer ? (
      <DashboardLayoutFooter className={dashboardLayoutClasses.footer}>
        {props.slots.footer}
      </DashboardLayoutFooter>
    ) : null;

    /** The app bar: across the layout, or beside the sidebar when underlapped. */
    const appBar = (
      <DashboardLayoutAppBar
        className={dashboardLayoutClasses.appBar}
        color="inherit"
        elevation={0}
        position={headerUnderlap ? "static" : "absolute"}
        {...props.slotProps?.appBar}
        ownerState={ownerState}
        sx={{
          displayPrint: "none",
          [`&&`]: {
            borderWidth: 0,
            borderBottomWidth: 1,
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
          ...props.slotProps?.appBar?.sx,
        }}
      >
        <DashboardLayoutToolbar
          className={dashboardLayoutClasses.toolbar}
          sx={{ backgroundColor: "inherit", mx: { xs: -0.75, sm: -1 } }}
        >
          <DashboardLayoutTitleArea
            className={dashboardLayoutClasses.titleArea}
          >
            {!hideMenuButton ? (
              <Tooltip
                enterDelay={1000}
                title={`${drawerExpanded ? "Collapse" : "Expand"} menu`}
              >
                <div>
                  <IconButton
                    aria-controls={
                      props.hideNavigation ? undefined : navigationId
                    }
                    aria-expanded={drawerExpanded}
                    aria-label={`${drawerExpanded ? "Collapse" : "Expand"} navigation menu`}
                    className={dashboardLayoutClasses.menuButton}
                    color="inherit"
                    onClick={() => setDrawerExpanded(!drawerExpanded)}
                  >
                    {drawerExpanded ? <MenuOpenIcon /> : <MenuIcon />}
                  </IconButton>
                </div>
              </Tooltip>
            ) : null}

            {props.slots?.appTitle ? (
              props.slots.appTitle
            ) : (
              <DashboardLayoutTitleLink
                className={dashboardLayoutClasses.titleLink}
                href={props.branding?.homeUrl ?? "/"}
              >
                <DashboardLayoutTitleLogo
                  className={dashboardLayoutClasses.titleLogo}
                >
                  {props.branding?.logo}
                </DashboardLayoutTitleLogo>
                <DashboardLayoutTitleText
                  className={dashboardLayoutClasses.titleText}
                  sx={{
                    color: (theme.vars ?? theme).palette.primary.main,
                    ml: 1,
                  }}
                  variant="h6"
                >
                  {props.branding?.title ?? "App"}
                </DashboardLayoutTitleText>
              </DashboardLayoutTitleLink>
            )}
          </DashboardLayoutTitleArea>

          <DashboardLayoutActions className={dashboardLayoutClasses.actions}>
            {props.slots?.toolbarActions}
          </DashboardLayoutActions>
        </DashboardLayoutToolbar>
      </DashboardLayoutAppBar>
    );

    return (
      <dashboardContext.Provider value={dashboardValue}>
        <DashboardLayoutRoot
          className={[
            dashboardLayoutClasses.root,
            viewport === "desktop"
              ? dashboardLayoutClasses.viewportDesktop
              : viewport === "tablet"
                ? dashboardLayoutClasses.viewportTablet
                : dashboardLayoutClasses.viewportMobile,
            headerUnderlap && dashboardLayoutClasses.headerUnderlap,
            footerUnderlap && dashboardLayoutClasses.footerUnderlap,
          ]
            .filter(Boolean)
            .join(" ")}
          ownerState={ownerState}
          ref={ref}
          sx={{ ...props.sx }}
        >
          <DashboardLayoutSkipLink
            className={dashboardLayoutClasses.skipLink}
            href={`#${mainId}`}
          >
            {props.skipLinkText ?? "Skip to content"}
          </DashboardLayoutSkipLink>
          {headerUnderlap ? null : appBar}
          <DashboardLayoutBody className={dashboardLayoutClasses.body}>
            {!props.hideNavigation ? (
              <DashboardLayoutDrawer
                ModalProps={{ keepMounted: true }}
                className={[
                  dashboardLayoutClasses.navigationDrawer,
                  drawerExpanded
                    ? dashboardLayoutClasses.drawerOpen
                    : dashboardLayoutClasses.drawerClosed,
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
                {headerUnderlap ? null : <Toolbar />}
                <DashboardLayoutNav
                  aria-label="Main navigation"
                  className={dashboardLayoutClasses.navigationNav}
                  id={navigationId}
                  ownerState={ownerState}
                  sx={{
                    ...(hasTransitions
                      ? getDrawerSxTransitionMixin(hasExpanded, "padding")
                      : {}),
                  }}
                >
                  {props.slots?.sidebarHeader}
                  <DashboardList
                    hideIcons={props.hideIcons}
                    navigation={props.navigation}
                    onLinkClick={() => {
                      if (viewport === "mobile") setDrawerExpanded(false);
                    }}
                    size={props.size}
                    slots={{ dashboardItem: props.slots?.dashboardItem }}
                  />
                  {props.slots?.sidebarFooter}
                </DashboardLayoutNav>
              </DashboardLayoutDrawer>
            ) : null}

            <DashboardLayoutMain className={dashboardLayoutClasses.main}>
              {headerUnderlap ? (
                appBar
              ) : (
                <Toolbar sx={{ displayPrint: "none" }} />
              )}
              <DashboardLayoutContent
                className={dashboardLayoutClasses.content}
                id={mainId}
                tabIndex={-1}
              >
                {props.children}
              </DashboardLayoutContent>
              {footerUnderlap ? footer : null}
            </DashboardLayoutMain>
          </DashboardLayoutBody>
          {footerUnderlap ? null : footer}
        </DashboardLayoutRoot>
      </dashboardContext.Provider>
    );
  }
);

/**
 * Default export for the responsive dashboard shell component.
 */
export default DashboardLayout;
