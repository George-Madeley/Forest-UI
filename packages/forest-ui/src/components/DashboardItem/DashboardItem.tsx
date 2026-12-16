"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Card from "@mui/material/Card";
import Collapse from "@mui/material/Collapse";
import Grow from "@mui/material/Grow";
import ListItem, { ListItemProps } from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import {
  alpha,
  styled,
  SxProps,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";
import Tooltip from "@mui/material/Tooltip";
import { ElementType, ReactNode, Ref, useState } from "react";

import {
  DashboardMiniLabel,
  DashboardVariant,
  DrawerState,
} from "../../contexts/dashboardContext";
import useDashboard from "../../hooks/useDashboard";
import visuallyHidden from "../../styles/visuallyHidden";
import { LayoutNavigation, NavigationPageItem } from "../../types/navigation";
import { mergeClasses } from "../../utils/classes";
import { getItemPath, getItemTitle } from "../../utils/navigation";
import Link from "../Link";
import dashboardItemClasses, {
  DashboardItemClasses,
  dashboardItemName,
} from "./dashboardItemClasses";

/**
 * Props for {@link DashboardItem}. Other props go to the root `ListItem`, as
 * does the ref; `id` and `onClick` are the item's own.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 */
export interface DashboardItemProps<
  TRoute extends string = string,
> extends Omit<
  ListItemProps,
  "id" | "onClick" | "children" | "ref" | "component" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<DashboardItemClasses>;
  /**
   * Stable item id used for expansion and hover coordination.
   */
  id: string;
  /**
   * Called when this item is activated.
   *
   * @param itemId - Identifier of the clicked dashboard item.
   * @param item - Navigation configuration for the clicked item.
   */
  onClick: (itemId: string, item: NavigationPageItem<TRoute>) => void;
  /**
   * Renderer used for nested child navigation.
   *
   * @param subNavigation - Child navigation tree for the current item.
   * @returns Rendered nested navigation nodes.
   */
  renderNestedNavigation: (
    subNavigation: LayoutNavigation<TRoute>
  ) => ReactNode;
  /**
   * Navigation page item definition.
   */
  item: NavigationPageItem<TRoute>;
  /**
   * Explicit link href override.
   * If omitted, defaults to `getItemPath(item)`.
   */
  href?: TRoute;
  /**
   * Link component used for internal navigation links.
   *
   * @defaultValue Link
   */
  LinkComponent?: ElementType;
  /**
   * Whether nested content is currently expanded.
   *
   * @defaultValue false
   */
  expanded?: boolean;
  /**
   * Whether selected styling is applied.
   *
   * @defaultValue false
   */
  selected?: boolean;
  /**
   * Whether the item is disabled.
   *
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * Whether this item is being rendered in popover/flyout mode.
   *
   * @defaultValue false
   */
  isPopover?: boolean;
  /**
   * Hide the dashboard item icons.
   *
   * @defaultValue false
   */
  hideIcons?: boolean;
  /**
   * Adjusts the height of each dashboard item.
   *
   * @defaultValue "medium"
   */
  size?: "small" | "medium";
  /**
   * Nesting depth of the item within the navigation tree.
   *
   * Used to tune spacing/placement for nested indicators and popovers.
   */
  depth: number;
  /**
   * Ref to the root `<li>` element.
   */
  ref?: Ref<HTMLLIElement>;
}

/**
 * Internal visual/computed state passed to styled slots.
 *
 * This structure centralizes style-relevant state derived from props and dashboard context.
 */
interface DashboardItemOwnerState {
  /**
   * Whether `href` is an absolute HTTP(S) URL.
   */
  hasExternalHref: boolean;
  /**
   * Whether the item should be treated as an external link.
   *
   * This may come from `item.external` or be inferred from `href`.
   */
  isExternalLink: boolean;
  /**
   * Resolved item label shown in the UI.
   */
  title: string;
  /**
   * Density variant for vertical sizing.
   */
  size: "small" | "medium";
  /**
   * Whether this render is occurring inside flyout/popover mode.
   */
  isPopover?: boolean;
  /**
   * Whether selected-state styles should be applied.
   */
  selected: boolean;
  /**
   * Whether disabled-state styles/behavior should be applied.
   */
  disabled: boolean;
  /**
   * Current drawer presentation mode from dashboard context.
   */
  drawerState: DrawerState;
  /**
   * Visual style of the navigation, from dashboard context.
   */
  variant: DashboardVariant;
  /**
   * Where the mini rail shows titles, from dashboard context.
   */
  miniLabel: DashboardMiniLabel;
}

/**
 * Whether the item is a row of the mini rail itself, not of a flyout.
 *
 * @param ownerState - The item's state.
 * @returns `true` in the mini rail.
 */
const inMiniRail = (ownerState: DashboardItemOwnerState) =>
  ownerState.drawerState === "mini" && !ownerState.isPopover;

/**
 * Whether the item is a row of the mini rail that shows its title as a
 * tooltip rather than under its icon.
 *
 * @param ownerState - The item's state.
 * @returns `true` for a mini rail row with tooltip titles.
 */
const hasMiniTooltip = (ownerState: DashboardItemOwnerState) =>
  inMiniRail(ownerState) && ownerState.miniLabel === "tooltip";

/**
 * Root list item slot for a dashboard row.
 *
 * Handles row-level layout constraints such as horizontal padding and clipping.
 */
const DashboardItemRoot = styled(ListItem, {
  name: dashboardItemName,
  slot: "root",
})<{ ownerState: DashboardItemOwnerState }>(({ ownerState }) => ({
  padding: ownerState.variant === "rail" ? "0px 0px 0px 8px" : "0px 8px",
  overflowX: "hidden",
}));

/**
 * Primary interactive button slot for a dashboard row.
 *
 * Applies selected/disabled states, density sizing, and drawer-mode-specific layout.
 */
const DashboardItemButton = styled(ListItemButton, {
  name: dashboardItemName,
  slot: "button",
})<{ ownerState: DashboardItemOwnerState }>(({ ownerState, theme }) => ({
  paddingLeft: "0px",
  paddingRight: "0px",
  height: inMiniRail(ownerState) && !hasMiniTooltip(ownerState) ? 60 : 48,
  display: "flex",
  alignItems: "center",
  borderRadius: "8px",
  "&.Mui-selected": {
    "& .MuiListItemIcon-root": {
      color: (theme.vars ?? theme).palette.primary.main,
    },
    "& .MuiTypography-root": {
      color: (theme.vars ?? theme).palette.primary.main,
    },
    "& .MuiSvgIcon-root": {
      color: (theme.vars ?? theme).palette.primary.main,
    },
    "& .MuiTouchRipple-child": {
      backgroundColor: (theme.vars ?? theme).palette.primary.main,
    },
    backgroundColor: theme.vars
      ? `rgba(${theme.vars.palette.primary.mainChannel} / 0.1)`
      : alpha(theme.palette.primary.main, 0.1),
  },
  "& .MuiSvgIcon-root": {
    color: (theme.vars ?? theme).palette.action.active,
  },
  ...(ownerState.size === "small"
    ? {
        paddingTop: 0,
        paddingBottom: 0,
        height: "32px",
      }
    : {}),
  ...(ownerState.variant === "rail"
    ? {
        borderRadius: "8px 0 0 8px",
        "&.Mui-selected::after": {
          content: '""',
          position: "absolute",
          top: "50%",
          right: 0,
          transform: "translateY(-50%)",
          height: ownerState.size === "small" ? 24 : 36,
          width: 4,
          borderRadius: "4px 0 0 4px",
          backgroundColor: (theme.vars ?? theme).palette.primary.main,
        },
      }
    : {}),
}));

/**
 * Themed HTML slot: icon wrapper.
 *
 * Positions icon content and recenters it in mini drawer mode.
 */
const DashboardItemIconContainer = styled("div", {
  name: dashboardItemName,
  slot: "iconContainer",
})<{
  /**
   * Computed visual state used to determine drawer/popover positioning behavior.
   */
  ownerState: DashboardItemOwnerState;
}>(({ ownerState }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 34,
  ...(inMiniRail(ownerState)
    ? {
        position: "absolute",
        left: "50%",
        top: hasMiniTooltip(ownerState) ? "50%" : "calc(50% - 6px)",
        transform: "translate(-50%, -50%)",
      }
    : {}),
}));

/**
 * Themed HTML slot: icon content.
 *
 * Hosts either the provided icon or avatar fallback.
 */
const DashboardItemIcon = styled("div", {
  name: dashboardItemName,
  slot: "icon",
})({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 34,
});

/**
 * Themed HTML slot: avatar fallback.
 *
 * Renders initials when no icon is supplied (primarily in mini mode).
 */
const DashboardItemAvatar = styled("div", {
  name: dashboardItemName,
  slot: "avatar",
})<{ ownerState: DashboardItemOwnerState }>(({ ownerState, theme }) => ({
  width: 27,
  height: 27,
  borderRadius: "50%",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 12,
  fontWeight: 500,
  color: ownerState.selected
    ? (theme.vars ?? theme).palette.primary.contrastText
    : (theme.vars ?? theme).palette.background.paper,
  backgroundColor: ownerState.selected
    ? (theme.vars ?? theme).palette.primary.main
    : (theme.vars ?? theme).palette.action.active,
}));

/**
 * Themed HTML slot: text label used in mini drawer.
 *
 * Displays condensed label beneath centered icon/avatar.
 */
const DashboardItemTitle = styled("span", {
  name: dashboardItemName,
  slot: "title",
})<{ ownerState: DashboardItemOwnerState }>(({ ownerState }) =>
  hasMiniTooltip(ownerState)
    ? visuallyHidden
    : {
        position: "absolute",
        bottom: -18,
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: 10,
        fontWeight: 500,
        textAlign: "center",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }
);

/**
 * Themed HTML slot: regular item text.
 *
 * Used for non-mini and popover rendering modes.
 */
const DashboardItemText = styled("div", {
  name: dashboardItemName,
  slot: "text",
})({
  flex: 1,
  marginLeft: 12,
  whiteSpace: "nowrap",
  display: "flex",
  alignItems: "center",
  minHeight: 24,
});

/**
 * Themed HTML slot: nested popover container.
 *
 * Anchors mini-mode flyout navigation adjacent to the drawer.
 */
const DashboardItemPopover = styled(Card, {
  name: dashboardItemName,
  slot: "popover",
})(({ theme }) => ({
  position: "fixed",
  marginLeft: 6,
  paddingTop: 4,
  paddingBottom: 4,
  backgroundImage: "none",
  borderColor: (theme.vars ?? theme).palette.divider,
  borderWidth: 1,
  borderStyle: "solid",
}));

/**
 * Renders a single dashboard navigation page item, including:
 * - icon/avatar/title/action,
 * - selected/disabled states,
 * - nested expansion,
 * - mini-mode flyout behavior.
 *
 * @typeParam TRoute - String union for route/href values used by navigation items.
 * @param inProps - Dashboard item rendering props before theme defaults are resolved.
 * @returns A list row for one page item with optional nested navigation UI.
 */
function DashboardItem<TRoute extends string = string>(
  inProps: DashboardItemProps<TRoute>
) {
  /**
   * Props with theme-level defaults resolved for this component name.
   */
  const themedProps = useThemeProps({
    props: inProps,
    name: dashboardItemName,
  });

  /** Item props with defaults; `href` falls back to the item's path. */
  const {
    item,
    href = getItemPath(item),
    LinkComponent: LinkComponentProp,
    expanded = false,
    selected = false,
    disabled = false,
    id,
    onClick,
    renderNestedNavigation,
    hideIcons = false,
    size = "medium",
    isPopover = false,
    depth,
    ref,
    className,
    classes: classesProp,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    onKeyDown,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(dashboardItemClasses, classesProp);

  /**
   * Dashboard context for drawer mode and transition flags.
   */
  const dashboard = useDashboard();

  /**
   * Item id whose mini-mode flyout is open, via hover, focus or click.
   */
  const [hoveredMiniSidebarItemId, setHoveredMiniSidebarItemId] = useState<
    string | null
  >(null);

  /**
   * Triggers the parent click handler with this item's id and config.
   */
  const handleClick = () => {
    onClick(id, item);
  };

  /**
   * Style variant for the expand/collapse chevron.
   *
   * Variants:
   * - hidden by default
   * - mini collapsed drawer: side chevron indicator
   * - expanded drawer: rotating chevron inline with text
   */
  let nestedNavigationCollapseSx: SxProps<Theme> = { display: "none" };
  if (dashboard.drawerState === "mini" && dashboard.hasCollapsed) {
    nestedNavigationCollapseSx = {
      fontSize: depth ? 24 : 18,
      position: "absolute",
      top: isPopover || dashboard.miniLabel === "tooltip" ? "50%" : "41.5%",
      right: "2px",
      transform: "translateY(-50%) rotate(-90deg)",
    };
  } else if (dashboard.drawerState !== "mini" && dashboard.hasExpanded) {
    nestedNavigationCollapseSx = {
      ml: 0.5,
      transform: `rotate(${expanded ? 0 : -90}deg)`,
      /**
       * Builds a short sharp-eased transition for the chevron rotation.
       *
       * @param theme - Active MUI theme.
       * @returns CSS `transition` value.
       */
      transition: (theme: Theme) =>
        theme.transitions.create("transform", {
          easing: theme.transitions.easing.sharp,
          duration: 100,
        }),
    };
  }

  /**
   * Whether the resolved href appears to be absolute HTTP(S).
   */
  const hasExternalHref =
    href?.startsWith("http://") || href?.startsWith("https://");
  /**
   * Effective external-link status, honoring explicit `item.external` override.
   */
  const isExternalLink = Boolean(item.external ?? hasExternalHref);

  /**
   * Effective link component:
   * - external => native anchor
   * - internal => app link component
   */
  const LinkComponent = LinkComponentProp ?? (isExternalLink ? "a" : Link);
  /**
   * Resolved user-facing item title.
   */
  const title = getItemTitle(item);

  /**
   * Styling owner state shared across styled slots.
   */
  const ownerState: DashboardItemOwnerState = {
    hasExternalHref,
    isExternalLink,
    title,
    size,
    isPopover,
    selected,
    disabled,
    drawerState: dashboard.drawerState,
    variant: dashboard.variant ?? "standard",
    miniLabel: dashboard.miniLabel ?? "below",
  };

  /** Whether the item opens a flyout on hover, focus or click. */
  const hasFlyout = Boolean(item.children) && dashboard.drawerState === "mini";
  /** Whether the item's title shows as a tooltip, in the mini rail. */
  const miniTooltip = hasMiniTooltip(ownerState) && !item.children;

  /** The row's button, wrapped in a tooltip in the mini rail. */
  const button = (
    <DashboardItemButton
      className={classes.button}
      disabled={disabled}
      onClick={
        disabled
          ? undefined
          : !item.children || dashboard.drawerState !== "mini"
            ? handleClick
            : () => setHoveredMiniSidebarItemId(id)
      }
      {...(item.children && dashboard.drawerState === "mini"
        ? {
            "aria-haspopup": true,
            "aria-expanded": id === hoveredMiniSidebarItemId,
          }
        : {})}
      ownerState={ownerState}
      selected={selected}
      {...(!item.children && !disabled
        ? {
            LinkComponent,
            href,
            "aria-current": selected ? "page" : undefined,
            target: item.target ?? (isExternalLink ? "_blank" : undefined),
            rel:
              item.rel ?? (isExternalLink ? "noopener noreferrer" : undefined),
          }
        : {})}
    >
      {(item.icon && !hideIcons) || dashboard.drawerState === "mini" ? (
        <DashboardItemIconContainer ownerState={ownerState}>
          {!hideIcons && (
            <DashboardItemIcon className={classes.icon}>
              {item.icon ?? null}
              {!item.icon && dashboard.drawerState === "mini" && !isPopover ? (
                <DashboardItemAvatar
                  aria-hidden
                  className={classes.avatar}
                  ownerState={ownerState}
                >
                  {title
                    .split(" ")
                    .slice(0, 2)
                    .map((titleWord) => titleWord.charAt(0).toUpperCase())}
                </DashboardItemAvatar>
              ) : null}
            </DashboardItemIcon>
          )}

          {dashboard.drawerState === "mini" && !isPopover ? (
            <DashboardItemTitle
              className={classes.title}
              ownerState={ownerState}
            >
              {title}
            </DashboardItemTitle>
          ) : null}
        </DashboardItemIconContainer>
      ) : null}

      {dashboard.drawerState !== "mini" || isPopover ? (
        <DashboardItemText className={classes.text}>{title}</DashboardItemText>
      ) : null}

      {(dashboard.drawerState !== "mini" || isPopover) && item.badge
        ? item.badge
        : null}

      {item.action &&
      (dashboard.drawerState !== "mini" || isPopover) &&
      dashboard.hasExpanded
        ? item.action
        : null}

      {item.children ? (
        <ExpandMoreIcon
          className={classes.chevron}
          sx={nestedNavigationCollapseSx}
        />
      ) : null}
    </DashboardItemButton>
  );

  return (
    <>
      <DashboardItemRoot
        {...rootProps}
        className={[
          classes.root,
          selected ? classes.selected : "",
          disabled ? classes.disabled : "",
          isPopover ? classes.popover : "",
          hideIcons ? classes.hideIcons : "",
          size === "small" ? classes.sizeSmall : classes.sizeMedium,
          ownerState.variant === "rail" ? classes.variantRail : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        onBlur={(event) => {
          onBlur?.(event);
          if (hasFlyout && !event.currentTarget.contains(event.relatedTarget))
            setHoveredMiniSidebarItemId(null);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          if (hasFlyout) setHoveredMiniSidebarItemId(id);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (hasFlyout && event.key === "Escape")
            setHoveredMiniSidebarItemId(null);
        }}
        onMouseEnter={(event) => {
          onMouseEnter?.(event);
          if (hasFlyout) setHoveredMiniSidebarItemId(id);
        }}
        onMouseLeave={(event) => {
          onMouseLeave?.(event);
          if (hasFlyout) setHoveredMiniSidebarItemId(null);
        }}
        ownerState={ownerState}
        ref={ref}
      >
        {miniTooltip ? (
          <Tooltip placement="right" title={title}>
            {button}
          </Tooltip>
        ) : (
          button
        )}

        {item.children && dashboard.drawerState === "mini" ? (
          <Grow in={id === hoveredMiniSidebarItemId}>
            <DashboardItemPopover
              className={classes.nestedPopover}
              sx={{
                marginTop: depth ? 0 : 5,
                left:
                  dashboard.drawerMiniWidth +
                  depth * (dashboard.drawerExpandedWidth * 0.8 + 6),
              }}
            >
              {renderNestedNavigation(item.children)}
            </DashboardItemPopover>
          </Grow>
        ) : null}
      </DashboardItemRoot>

      {item.children && dashboard.drawerState !== "mini" && !isPopover ? (
        <Collapse component="li" in={expanded} timeout="auto" unmountOnExit>
          {renderNestedNavigation(item.children)}
        </Collapse>
      ) : null}
    </>
  );
}

/**
 * Default export for dashboard navigation list item rendering.
 */
export default DashboardItem;
