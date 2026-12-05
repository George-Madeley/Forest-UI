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
  Dispatch,
  ForwardedRef,
  forwardRef,
  PropsWithChildren,
  ReactNode,
  SetStateAction,
  useCallback,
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
   * Whether sidebar mini-collapse behavior is disabled for desktop/tablet.
   *
   * @defaultValue false
   */
  disableCollapsibleSidebar?: boolean;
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
  drawerExpandedWidth?: number;
  /**
   * Width of the sidebar when mini.
   *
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
 * Root layout container slot.
 */
const DashboardLayoutRoot = styled("div", {
  name: dashboardLayoutName,
  slot: "root",
})<{ ownerState: DashboardLayoutOwnerState }>(() => ({
  position: "relative",
  display: "flex",
  overflow: "hidden",
  height: "100vh",
  width: "100vw",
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
})<{ ownerState: DashboardLayoutOwnerState }>(({ ownerState }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  overflow: "auto",
  overflowX: "hidden",
  paddingTop: 8,
  scrollbarGutter: ownerState.drawerExpanded
    ? "auto"
    : ownerState.viewport !== "mobile"
      ? "stable"
      : "auto",
}));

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
    const drawerMiniWidth = props.drawerMiniWidth ?? 84;
    /**
     * Drawer width in expanded mode.
     */
    const drawerExpandedWidth = props.drawerExpandedWidth ?? 280;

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
     * Primary drawer state.
     */
    const [drawerState, setDrawerState] =
      useState<DrawerState>(defaultDrawerState);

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
     * Updates expanded/collapsed semantics across viewport variants.
     *
     * @param value - Boolean desired state or functional updater.
     */
    const setDrawerExpanded: Dispatch<SetStateAction<boolean>> = useCallback(
      (value) => {
        drawerChangedRef.current = true;
        setDrawerState((prev) => {
          switch (viewport) {
            case "desktop": {
              if (props.disableCollapsibleSidebar) return "expanded";
              /** Requested expansion, where "not mini" counts as expanded. */
              const newValue =
                typeof value === "function" ? value(prev !== "mini") : value;
              return newValue ? "expanded" : "mini";
            }
            case "tablet":
            case "mobile": {
              /** Requested expansion, where "not collapsed" counts as expanded. */
              const newValue =
                typeof value === "function"
                  ? value(prev !== "collapsed")
                  : value;
              return newValue ? "expanded" : "collapsed";
            }
          }
        });
      },
      [props.disableCollapsibleSidebar, viewport]
    );

    /**
     * Normalizes drawer state after viewport changes. Until the drawer is
     * changed, it follows the default for the viewport, as `useMediaQuery`
     * reports `false` during server rendering and hydration.
     */
    useEffect(() => {
      if (!drawerChangedRef.current) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDrawerState(defaultDrawerState);
        return;
      }
      if (!drawerExpanded) {
        switch (viewport) {
          case "desktop":
            setDrawerState((prev) => {
              if (props.disableCollapsibleSidebar) return "expanded";
              return prev === "collapsed" ? "mini" : prev;
            });
            break;
          case "tablet":
          case "mobile":
            setDrawerState((prev) => (prev === "mini" ? "collapsed" : prev));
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
          ].join(" ")}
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
          <DashboardLayoutAppBar
            className={dashboardLayoutClasses.appBar}
            color="inherit"
            elevation={0}
            position="absolute"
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
                        onClick={() => setDrawerExpanded((prev) => !prev)}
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

              <DashboardLayoutActions
                className={dashboardLayoutClasses.actions}
              >
                {props.slots?.toolbarActions}
              </DashboardLayoutActions>
            </DashboardLayoutToolbar>
          </DashboardLayoutAppBar>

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
              <Toolbar />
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
            <Toolbar sx={{ displayPrint: "none" }} />
            <DashboardLayoutContent
              className={dashboardLayoutClasses.content}
              id={mainId}
              tabIndex={-1}
            >
              {props.children}
            </DashboardLayoutContent>
          </DashboardLayoutMain>
        </DashboardLayoutRoot>
      </dashboardContext.Provider>
    );
  }
);

/**
 * Default export for the responsive dashboard shell component.
 */
export default DashboardLayout;
