"use client";

import Divider from "@mui/material/Divider";
import { styled, Theme, useThemeProps } from "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";
import {
  ComponentType,
  ForwardedRef,
  forwardRef,
  useCallback,
  useMemo,
  useState,
} from "react";

import { DrawerState } from "../../contexts/dashboardContext";
import useActivePage from "../../hooks/useActivePage";
import useDashboard from "../../hooks/useDashboard";
import {
  Navigation,
  NavigationPageItem,
  NavigationPageItemVisibility,
} from "../../types/navigation";
import {
  getItemPath,
  getItemTitle,
  hasSelectedNavigationChildren,
  isPageItem,
} from "../../utils/navigation";
import DashboardItem, {
  DashboardItemProps,
} from "../DashboardItem/DashboardItem";
import dashboardListClasses, {
  dashboardListName,
} from "./dashboardListClasses";

/**
 * Slot overrides for {@link DashboardList}.
 */
interface DashboardListSlots {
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
 * Props for {@link DashboardList}.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 */
interface DashboardListProps<TRoute extends string = string> {
  /**
   * Navigation items rendered by this list level.
   */
  navigation: Navigation<TRoute>;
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
  width:
    ownerState.drawerState === "mini" ? ownerState.drawerMiniWidth : "auto",
}));

/**
 * Header/subheader text slot for section labels within the dashboard list.
 */
const DashboardListHeader = styled("p", {
  name: dashboardListName,
  slot: "header",
})<{ ownerState: DashboardListOwnerState }>(({ ownerState }) => ({
  fontSize: 12,
  fontWeight: 700,
  height: "auto",
  padding: "8px 16px 0px 16px",
  minWidth:
    ownerState.drawerState === "mini"
      ? ownerState.drawerMiniWidth
      : ownerState.drawerExpandedWidth,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  zIndex: 2,
  color: "text.primary",
  margin: 0,
  textAlign: ownerState.drawerState === "mini" ? "center" : "left",
}));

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
    const {
      depth = 0,
      isPopover = false,
      hideIcons = false,
      size = "medium",
      slots = {},
      navigation,
      onLinkClick,
    } = props;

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

    /**
     * Visibility/disabled evaluation context shared with item predicates.
     */
    const visibilityCtx = useMemo<NavigationPageItemVisibility>(
      () => ({ pathname: activePage?.href ?? "" }),
      [activePage?.href]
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
     * Navigation with hidden page items filtered out.
     */
    const visibleNavigation = useMemo(
      () =>
        navigation.filter((item) =>
          isPageItem(item) ? !resolveHidden(item, visibilityCtx) : true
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
          const resolved = item.disabled(ctx);
          return typeof resolved === "string" ? true : Boolean(resolved);
        }
        if (typeof item.disabled === "string") return true;
        return Boolean(item.disabled);
      },
      []
    );

    /**
     * Determines whether a page item matches the current pathname.
     *
     * Match modes:
     * - `"exact"`: strict equality with item path
     * - `"prefix"`: pathname starts with item path
     * - `RegExp`: regex test
     * - custom function: delegated matcher
     *
     * @param item - Navigation page item definition.
     * @param pathname - Current location pathname.
     * @returns `true` when the item should be considered active.
     */
    const isItemActive = useCallback(
      (item: NavigationPageItem, pathname: string): boolean => {
        const matcher = item.match ?? "exact";
        const itemPath = getItemPath(item);

        if (matcher === "exact") return pathname === itemPath;
        if (matcher === "prefix") return pathname.startsWith(itemPath);
        if (matcher instanceof RegExp) return matcher.test(pathname);
        return matcher(pathname);
      },
      []
    );

    /**
     * Initial expansion set for parent items.
     *
     * Expands items when:
     * - `defaultExpanded` is enabled, or
     * - the current active page is nested beneath the item.
     */
    const initialExpandedItemIds = useMemo(
      () =>
        (visibleNavigation.filter(isPageItem) as NavigationPageItem[])
          .filter(
            (item: NavigationPageItem) =>
              Boolean(item.defaultExpanded) ||
              (!!activePage &&
                !!item.children &&
                hasSelectedNavigationChildren(item, activePage.href))
          )
          .map((item) => item.id),
      [activePage, visibleNavigation]
    );

    /**
     * Controlled set of currently expanded parent item IDs.
     */
    const [expandedItemIds, setExpandedItemIds] = useState(
      initialExpandedItemIds
    );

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
        className={[
          dashboardListClasses.root,
          ownerState.isPopover ? dashboardListClasses.popover : "",
          ownerState.depth === 0
            ? dashboardListClasses.depth0
            : ownerState.depth === 1
              ? dashboardListClasses.depth1
              : ownerState.depth === 2
                ? dashboardListClasses.depth2
                : dashboardListClasses.depth3,
          ownerState.hideIcons ? dashboardListClasses.hiddenIcons : "",
          ownerState.size === "small"
            ? dashboardListClasses.sizeSmall
            : dashboardListClasses.sizeMedium,
        ].join(" ")}
        ownerState={ownerState}
        ref={ref}
      >
        {visibleNavigation.map((navigationItem, navigationItemIndex) => {
          if (navigationItem.kind === "header") {
            return (
              <DashboardListHeader
                className={dashboardListClasses.header}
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
              <DashboardListDivider
                className={dashboardListClasses.divider}
                key={`divider-${ownerState.depth}-${navigationItemIndex}`}
                sx={{
                  ...(dashboard.hasTransitions
                    ? getDrawerSxTransitionMixin(
                        dashboard.hasExpanded,
                        "margin"
                      )
                    : {}),
                }}
              />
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
