"use client";

import Divider from "@mui/material/Divider";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";
import {
  ComponentType,
  ForwardedRef,
  forwardRef,
  HTMLAttributes,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { DrawerState } from "../../contexts/dashboardContext";
import routerContext from "../../contexts/routerContext";
import useActivePage from "../../hooks/useActivePage";
import useDashboard from "../../hooks/useDashboard";
import {
  LayoutNavigation,
  NavigationPageItem,
  NavigationPageItemVisibility,
} from "../../types/navigation";
import { mergeClasses } from "../../utils/classes";
import {
  filterNavigation,
  getItemTitle,
  hasSelectedNavigationChildren,
  isDynamicRoute,
  isItemActive,
  isPageItem,
} from "../../utils/navigation";
import DashboardItem, {
  DashboardItemProps,
} from "../DashboardItem/DashboardItem";
import dashboardListClasses, {
  DashboardListClasses,
  dashboardListName,
} from "./dashboardListClasses";

/**
 * Slot overrides for {@link DashboardList}.
 */
export interface DashboardListSlots {
  /**
   * Component used to render each page item.
   *
   * @remarks
   * Use this to swap the default `DashboardItem` with a custom renderer while
   * preserving the same prop contract.
   */
  dashboardItem?: ComponentType<DashboardItemProps>;
}

/**
 * Props for {@link DashboardList}. Other props go to the root `<ul>`, as does
 * the ref.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 */
export interface DashboardListProps<
  TRoute extends string = string,
> extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<DashboardListClasses>;
  /**
   * Navigation items rendered by this list level.
   */
  navigation: LayoutNavigation<TRoute>;
  /**
   * Nesting depth of this list level.
   *
   * @defaultValue 0
   */
  depth?: number;
  /**
   * Invoked when a leaf navigation link is selected.
   * Typically used to close temporary drawers on mobile.
   */
  onLinkClick: () => void;
  /**
   * Whether this list is rendered in popover mode (mini drawer flyout).
   *
   * @defaultValue false
   */
  isPopover?: boolean;
  /**
   * Optional slot overrides.
   */
  slots?: DashboardListSlots;
  /**
   * Hide dashboard item icons for all rendered items in this branch.
   *
   * @defaultValue false
   */
  hideIcons?: boolean;
  /**
   * Adjusts the height/density of each dashboard item in this list.
   *
   * @defaultValue "medium"
   */
  size?: "small" | "medium";
  /**
   * Styles of the root `<ul>`.
   */
  sx?: SxProps<Theme>;
}

/**
 * Internal visual/computed state consumed by styled list slots.
 */
interface DashboardListOwnerState {
  /**
   * Current nesting level of this list.
   */
  depth: number;
  /**
   * Whether the list is rendered in flyout/popover mode.
   */
  isPopover: boolean;
  /**
   * Whether icon content should be hidden.
   */
  hideIcons: boolean;
  /**
   * Density setting for descendant item renderers.
   */
  size?: "small" | "medium";
  /**
   * Current drawer presentation mode.
   */
  drawerState: DrawerState;
  /**
   * Drawer width used in mini state.
   */
  drawerMiniWidth: number;
  /**
   * Drawer width used in expanded state.
   */
  drawerExpandedWidth: number;
}

/**
 * Returns a transition style object for a specific CSS property based on drawer expansion state.
 *
 * @param isExpanded - Whether drawer is currently expanded.
 * @param property - CSS property name to animate (e.g. `"height"` or `"margin"`).
 * @returns MUI `sx`-compatible transition object.
 */
export function getDrawerSxTransitionMixin(
  isExpanded: boolean,
  property: string
) {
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
 * Root `<ul>` slot for a dashboard navigation list level.
 */
const DashboardListRoot = styled("ul", {
  name: dashboardListName,
  slot: "root",
})<{ ownerState: DashboardListOwnerState }>(({ ownerState }) => ({
  padding: 0,
  marginTop: ownerState.isPopover && ownerState.depth >= 1 ? 4 : 0,
  marginBottom: ownerState.depth === 0 && !ownerState.isPopover ? 32 : 4,
  paddingLeft: ownerState.isPopover || ownerState.depth === 0 ? 0 : 16,
  minWidth:
    ownerState.isPopover && ownerState.depth >= 0
      ? ownerState.drawerExpandedWidth
      : "auto",
  // The rail's own width, less any scrollbar, so items stay centred in it.
  width: ownerState.drawerState === "mini" ? "100%" : "auto",
}));

/**
 * Header/subheader text slot for section labels within the dashboard list, in the
 * theme's secondary text colour to set it apart from the pages.
 */
const DashboardListHeader = styled("li", {
  name: dashboardListName,
  slot: "header",
})<{ ownerState: DashboardListOwnerState }>(({ ownerState, theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  height: "auto",
  padding: "8px 16px 0px 16px",
  minWidth:
    ownerState.drawerState === "mini" ? 0 : ownerState.drawerExpandedWidth,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  zIndex: 2,
  color: (theme.vars ?? theme).palette.text.secondary,
  margin: 0,
  textAlign: ownerState.drawerState === "mini" ? "center" : "left",
}));

/**
 * List item holding a divider, with no line height so the item is only as tall
 * as the divider and its margin.
 */
const DashboardListDividerItem = styled("li")({
  lineHeight: 0,
});

/**
 * Divider slot between list sections/items.
 */
const DashboardListDivider = styled(Divider, {
  name: dashboardListName,
  slot: "divider",
})({
  borderBottomWidth: 2,
  margin: "8px",
});

/**
 * Renders hierarchical dashboard navigation with support for:
 * - headers and dividers,
 * - active/selected/disabled states,
 * - nested expansion,
 * - mini-drawer popover recursion,
 * - slot-based page-item renderer overrides.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 * @param inProps - Component props before theme defaults are resolved.
 * @param ref - Forwarded ref to the root `<ul>` element.
 * @returns Rendered dashboard navigation list tree.
 */
const DashboardList = forwardRef<HTMLUListElement, DashboardListProps>(
  function DashboardListRef<TRoute extends string>(
    inProps: DashboardListProps<TRoute>,
    ref: ForwardedRef<HTMLUListElement>
  ) {
    /**
     * Theme-resolved props for this component name.
     */
    const props = useThemeProps({ props: inProps, name: dashboardListName });
    /** Resolved props with defaults for depth, popover mode, icons, size and slots. */
    const {
      depth = 0,
      isPopover = false,
      hideIcons = false,
      size = "medium",
      slots = {},
      navigation,
      onLinkClick,
      className,
      classes: classesProp,
      ...rootProps
    } = props;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(dashboardListClasses, classesProp);

    /**
     * Currently active page item resolved from navigation + current route.
     */
    const activePage = useActivePage(navigation);

    /**
     * Dashboard layout context (drawer state, widths, transition flags, etc.).
     */
    const dashboard = useDashboard();

    /**
     * Effective page-item renderer, using slot override when provided.
     */
    const { dashboardItem: DashboardItemComponent = DashboardItem } = slots;

    /** Current URL pathname, or `""` without a router. */
    const pathname = useContext(routerContext)?.pathname ?? "";

    /**
     * Visibility/disabled evaluation context shared with item predicates.
     */
    const visibilityCtx = useMemo<NavigationPageItemVisibility>(
      () => ({ pathname }),
      [pathname]
    );

    /**
     * Resolves `hidden` state for a page item, supporting boolean or function forms.
     *
     * @param item - Navigation page item.
     * @param ctx - Visibility context.
     * @returns `true` when the item should be hidden.
     */
    const resolveHidden = useCallback(
      (item: NavigationPageItem, ctx: NavigationPageItemVisibility) => {
        if (typeof item.hidden === "function") return item.hidden(ctx);
        return Boolean(item.hidden);
      },
      []
    );

    /**
     * Navigation with hidden and dynamic-route page items filtered out at every
     * depth, so parents whose children are all filtered render as leaves.
     */
    const visibleNavigation = useMemo(
      () =>
        filterNavigation(
          navigation,
          (item) =>
            !isDynamicRoute(item.href) && !resolveHidden(item, visibilityCtx)
        ),
      [navigation, resolveHidden, visibilityCtx]
    );

    /**
     * Resolves `disabled` state for a page item.
     *
     * Notes:
     * - Function-valued `disabled` may return boolean or string.
     * - String values indicate disabled with a reason message.
     *
     * @param item - Navigation page item.
     * @param ctx - Visibility context.
     * @returns `true` when the item is disabled.
     */
    const resolveDisabled = useCallback(
      (
        item: NavigationPageItem,
        ctx: NavigationPageItemVisibility
      ): boolean => {
        if (typeof item.disabled === "function") {
          /** Predicate result; a string is a disabled reason and counts as disabled. */
          const resolved = item.disabled(ctx);
          return typeof resolved === "string" ? true : Boolean(resolved);
        }
        if (typeof item.disabled === "string") return true;
        return Boolean(item.disabled);
      },
      []
    );

    /**
     * Parent items that should be expanded automatically.
     *
     * Expands items when:
     * - `defaultExpanded` is enabled, or
     * - the current active page is nested beneath the item.
     */
    const autoExpandItemIds = useMemo(
      () =>
        (visibleNavigation.filter(isPageItem) as NavigationPageItem[])
          .filter(
            (item: NavigationPageItem) =>
              Boolean(item.defaultExpanded) ||
              (!!activePage &&
                !!item.children &&
                hasSelectedNavigationChildren(item, activePage.href))
          )
          .map((item) => item.id ?? item.href),
      [activePage, visibleNavigation]
    );

    /**
     * Controlled set of currently expanded parent item IDs.
     */
    const [expandedItemIds, setExpandedItemIds] = useState(autoExpandItemIds);

    /**
     * IDs that have already been auto-expanded, so a group the user collapsed
     * is not re-expanded when the navigation changes.
     */
    const [autoExpandedItemIds, setAutoExpandedItemIds] = useState(
      () => new Set(autoExpandItemIds)
    );

    // Adjusted during render rather than in an effect so groups added after
    // mount (e.g. from async data) never paint collapsed for a frame.
    /** Auto-expand candidates not yet expanded automatically in this instance. */
    const newAutoExpandItemIds = autoExpandItemIds.filter(
      (itemId) => !autoExpandedItemIds.has(itemId)
    );
    if (newAutoExpandItemIds.length > 0) {
      setAutoExpandedItemIds(
        new Set([...autoExpandedItemIds, ...newAutoExpandItemIds])
      );
      setExpandedItemIds((previousValue) => [
        ...previousValue,
        ...newAutoExpandItemIds.filter(
          (itemId) => !previousValue.includes(itemId)
        ),
      ]);
    }

    /**
     * Handles click behavior for page items:
     * - toggles nested groups in non-mini mode,
     * - triggers `onLinkClick` for leaf links.
     *
     * @param itemId - Item identifier.
     * @param item - Navigation page item clicked.
     */
    const handlePageItemClick = useCallback(
      (itemId: string, item: NavigationPageItem) => {
        if (item.children && dashboard.drawerState !== "mini") {
          setExpandedItemIds((previousValue) =>
            previousValue.includes(itemId)
              ? previousValue.filter(
                  (previousValueItemId) => previousValueItemId !== itemId
                )
              : [...previousValue, itemId]
          );
        } else if (!item.children) {
          onLinkClick();
        }
      },
      [dashboard.drawerState, onLinkClick]
    );

    /**
     * Styling owner state shared with all styled slots in this list instance.
     */
    const ownerState: DashboardListOwnerState = {
      depth,
      isPopover,
      hideIcons,
      size,
      drawerState: dashboard.drawerState,
      drawerMiniWidth: dashboard.drawerMiniWidth,
      drawerExpandedWidth: dashboard.drawerExpandedWidth,
    };

    return (
      <DashboardListRoot
        {...rootProps}
        className={[
          classes.root,
          ownerState.isPopover ? classes.popover : "",
          ownerState.depth === 0
            ? classes.depth0
            : ownerState.depth === 1
              ? classes.depth1
              : ownerState.depth === 2
                ? classes.depth2
                : classes.depth3,
          ownerState.hideIcons ? classes.hiddenIcons : "",
          ownerState.size === "small" ? classes.sizeSmall : classes.sizeMedium,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        ownerState={ownerState}
        ref={ref}
      >
        {visibleNavigation.map((navigationItem, navigationItemIndex) => {
          if (navigationItem.kind === "header") {
            return (
              <DashboardListHeader
                className={classes.header}
                key={`subheader-${ownerState.depth}-${navigationItemIndex}`}
                ownerState={ownerState}
                sx={{
                  ...(dashboard.hasTransitions
                    ? getDrawerSxTransitionMixin(
                        dashboard.hasExpanded,
                        "height"
                      )
                    : {}),
                }}
              >
                {getItemTitle(navigationItem)}
              </DashboardListHeader>
            );
          }

          if (navigationItem.kind === "divider") {
            return (
              // Lists may only hold `li`s, and `<li role="separator">` no longer counts as one.
              <DashboardListDividerItem
                key={`divider-${ownerState.depth}-${navigationItemIndex}`}
              >
                <DashboardListDivider
                  className={classes.divider}
                  sx={{
                    ...(dashboard.hasTransitions
                      ? getDrawerSxTransitionMixin(
                          dashboard.hasExpanded,
                          "margin"
                        )
                      : {}),
                  }}
                />
              </DashboardListDividerItem>
            );
          }

          /**
           * Stable page item id used for keying and expansion state lookups.
           */
          const pageItemId: string = navigationItem.id ?? navigationItem.href;

          /**
           * Current pathname used for active/selected calculations.
           */
          const currentPathname = visibilityCtx.pathname;
          /**
           * Whether this item directly matches the current route.
           */
          const isActive = currentPathname
            ? isItemActive(navigationItem, currentPathname)
            : false;

          /**
           * Selection model:
           * - mini + parent item => selected if any descendant is active
           * - otherwise selected for active leaf items
           */
          const isSelected =
            currentPathname &&
            navigationItem.children &&
            dashboard.drawerState === "mini"
              ? hasSelectedNavigationChildren(navigationItem, currentPathname)
              : isActive && !navigationItem.children;

          return (
            <DashboardItemComponent
              depth={depth}
              disabled={resolveDisabled(navigationItem, visibilityCtx)}
              expanded={expandedItemIds.includes(pageItemId)}
              hideIcons={ownerState.hideIcons}
              id={pageItemId}
              isPopover={
                dashboard.drawerState === "mini" && ownerState.depth > 0
              }
              item={navigationItem}
              key={pageItemId}
              onClick={handlePageItemClick}
              renderNestedNavigation={(children) => (
                <DashboardList
                  classes={classesProp}
                  depth={depth + 1}
                  hideIcons={hideIcons}
                  isPopover={dashboard.drawerState === "mini" && depth + 1 > 0}
                  navigation={children}
                  onLinkClick={props.onLinkClick}
                  size={size}
                  slots={{ dashboardItem: DashboardItemComponent }}
                />
              )}
              selected={Boolean(isSelected)}
              size={size}
            />
          );
        })}
      </DashboardListRoot>
    );
  }
);

/**
 * Default export for hierarchical dashboard navigation rendering.
 */
export default DashboardList;
