"use client";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Container, { ContainerProps } from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import { svgIconClasses } from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import {
  ElementType,
  ForwardedRef,
  forwardRef,
  HTMLAttributes,
  PropsWithChildren,
  ReactNode,
  useContext,
  useState,
} from "react";

import routerContext from "../../contexts/routerContext";
import useActivePage from "../../hooks/useActivePage";
import { LayoutNavigation, NavigationPageItem } from "../../types/navigation";
import { getItemTitle, resolveRoute } from "../../utils/navigation";
import { default as ForestLink } from "../Link";
import pageContainerClasses, {
  pageContainerName,
} from "./pageContainerClasses";

/**
 * Slot-based custom render targets for `PageContainer`.
 */
export interface PageContainerSlots {
  /**
   * Optional toolbar content rendered in the page header's right-side area.
   */
  toolbar: ReactNode;
}

/**
 * Optional prop bags forwarded to internal slots.
 */
export interface PageContainerSlotProps {
  /**
   * Props for the content wrapper element.
   */
  content?: HTMLAttributes<HTMLDivElement>;
  /**
   * Props for the body wrapper element.
   */
  body?: HTMLAttributes<HTMLDivElement>;
}

/**
 * Props for the `PageContainer` layout component.
 *
 * @typeParam TRoute - String route type used by your navigation system.
 */
export interface PageContainerProps<TRoute extends string = string>
  extends
    Pick<ContainerProps, "maxWidth" | "fixed" | "disableGutters" | "sx">,
    PropsWithChildren {
  /**
   * Navigation tree/config used to resolve the current active page metadata.
   */
  navigation: LayoutNavigation<TRoute>;
  /**
   * Explicit page title override.
   *
   * @remarks
   * If omitted, the title is resolved from the active navigation page.
   */
  title?: string;
  /**
   * Explicit breadcrumb list override.
   *
   * @remarks
   * If omitted, breadcrumbs are resolved from the active navigation page.
   * Dynamic segments in breadcrumb `href`s and function `title`s are resolved
   * against the current pathname.
   */
  breadcrumbs?: NavigationPageItem<TRoute>[];
  /**
   * Props forwarded to internal layout slots.
   */
  slotProps?: PageContainerSlotProps;
  /**
   * Optional slot overrides for replaceable UI regions.
   */
  slots?: PageContainerSlots;
  /**
   * Hides navigation item icons in the breadcrumbs.
   */
  hideIcons?: boolean;
  /**
   * Hides the page title when `true`.
   */
  hideTitle?: boolean;
  /**
   * Element of the page title. It looks like an `h4` whichever element it is;
   * use a lower heading if the page already has an `h1`.
   *
   * @defaultValue "h1"
   */
  titleComponent?: ElementType;
  /**
   * Hides the breadcrumb row when `true`.
   */
  hideBreadcrumbs?: boolean;
  /**
   * Hides the final breadcrumb item when `true`.
   */
  hideLastBreadcrumb?: boolean;
  /**
   * Maximum number of breadcrumbs to show before collapsing earlier items.
   *
   * @remarks
   * If the total number exceeds this value, leading breadcrumb items are hidden
   * and can be toggled via the overflow button. A breadcrumb hidden by
   * `hideLastBreadcrumb` doesn't count.
   */
  breadcrumbLimit?: number;
}

/**
 * Internal owner state for styled slots.
 */
interface PageContainerOwnerState extends PageContainerProps {
  /**
   * Indicates whether a title is currently rendered.
   */
  hasTitle: boolean;

  /**
   * Indicates whether custom toolbar content was supplied via `slots.toolbar`.
   */
  hasToolbar: boolean;
}

/**
 * Root container slot for `PageContainer`.
 *
 * @remarks
 * This is intentionally based on MUI `Container` (not a raw HTML element) so
 * consumers retain native container behavior while still supporting themed
 * overrides through the component slot.
 */
const PageContainerRoot = styled(Container, {
  name: pageContainerName,
  slot: "root",
})<{ ownerState: PageContainerOwnerState }>(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

/**
 * Content wrapper containing breadcrumbs and header row.
 */
const PageContainerContent = styled("div", {
  name: pageContainerName,
  slot: "content",
})({
  display: "flex",
  flexDirection: "column",
});

/**
 * Root wrapper for title and toolbar row.
 */
const PageContainerHeader = styled("div", {
  name: pageContainerName,
  slot: "header",
})<{ ownerState: PageContainerOwnerState }>(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  gap: theme.spacing(2),
}));

/**
 * Right-aligned toolbar wrapper.
 */
const PageContainerToolbar = styled("div", {
  name: pageContainerName,
  slot: "toolbar",
})<{ ownerState: PageContainerOwnerState }>(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  gap: theme.spacing(1),
  marginLeft: "auto",
}));

/**
 * Wrapper used to normalize breadcrumb icon sizing.
 */
const PageContainerBreadcrumbIcon = styled(Stack, {
  name: pageContainerName,
  slot: "icon",
})({
  justifyContent: "center",
  [`& .${svgIconClasses.root}`]: {
    fontSize: "inherit",
  },
});

/**
 * Body wrapper that renders page children.
 */
const PageContainerBody = styled("div", {
  name: pageContainerName,
  slot: "body",
})<{ ownerState: PageContainerOwnerState }>(() => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
}));

/**
 * Themed page layout container with optional breadcrumbs, heading, toolbar, and body.
 *
 * @typeParam TRoute - String route type used by your navigation system.
 * @param inProps - Component props before theme default resolution.
 * @param ref - Forwarded ref to the root container element.
 * @returns A composed page container layout.
 */
const PageContainer = forwardRef<HTMLDivElement, PageContainerProps>(
  function PageContainer<TRoute extends string = string>(
    inProps: PageContainerProps<TRoute>,
    ref: ForwardedRef<HTMLDivElement>
  ) {
    /**
     * Props resolved with theme defaultProps via `components.ForestPageContainer`.
     */
    const props = useThemeProps({
      props: inProps,
      name: pageContainerName,
    }) as PageContainerProps<TRoute>;

    /**
     * Active page metadata resolved from navigation.
     */
    const activePage = useActivePage(props.navigation);

    /** Current router pathname, falling back to the site root. */
    const pathname = useContext(routerContext)?.pathname ?? "/";

    /**
     * Toggles whether collapsed breadcrumbs are expanded.
     */
    const [showBreadcrumbs, setShowBreadcrumbs] = useState<boolean>(false);

    /**
     * Effective breadcrumbs used for rendering.
     */
    const resolvedBreadcrumbs =
      props.breadcrumbs ?? activePage?.breadcrumbs ?? [];

    /**
     * Effective title used for rendering.
     */
    const resolvedTitle = props.title ?? activePage?.title ?? "";

    /**
     * Breadcrumbs that can be shown, without the last one when it is hidden.
     */
    const visibleBreadcrumbs = props.hideLastBreadcrumb
      ? resolvedBreadcrumbs.slice(0, -1)
      : resolvedBreadcrumbs;

    /**
     * Slice start index when breadcrumb collapsing is enabled.
     */
    const startIndex =
      visibleBreadcrumbs.length -
      Math.min(
        visibleBreadcrumbs.length,
        props.breadcrumbLimit ?? Number.MAX_VALUE
      );

    /**
     * Shared owner state used by styled component slots.
     */
    const ownerState: PageContainerOwnerState = {
      ...props,
      hasTitle: Boolean(resolvedTitle && !props.hideTitle),
      hasToolbar: Boolean(props.slots?.toolbar),
    };

    return (
      <PageContainerRoot
        className={pageContainerClasses.root}
        disableGutters={props.disableGutters}
        fixed={props.fixed}
        maxWidth={props.maxWidth}
        ownerState={ownerState}
        ref={ref}
        sx={props.sx}
      >
        <PageContainerContent
          {...props.slotProps?.content}
          className={[
            pageContainerClasses.content,
            props.slotProps?.content?.className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {!props.hideBreadcrumbs && (
            <Breadcrumbs aria-label="Breadcrumb">
              {startIndex > 0 && (
                <Button
                  aria-expanded={showBreadcrumbs}
                  aria-label="Show all breadcrumbs"
                  color="inherit"
                  onClick={() => setShowBreadcrumbs((prev) => !prev)}
                  sx={{ minWidth: "unset", p: "unset", px: 0.5 }}
                  variant="text"
                >
                  ...
                </Button>
              )}

              {visibleBreadcrumbs
                .slice(showBreadcrumbs ? 0 : startIndex)
                .map((item, index, shown) => (
                  <Link
                    aria-current={
                      !props.hideLastBreadcrumb && index === shown.length - 1
                        ? "page"
                        : undefined
                    }
                    color="inherit"
                    component={ForestLink}
                    href={resolveRoute(item.href, pathname)}
                    key={index}
                    sx={{
                      display: "flex",
                      direction: "row",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                    underline="hover"
                  >
                    {!props.hideIcons && (
                      <PageContainerBreadcrumbIcon>
                        {item.icon}
                      </PageContainerBreadcrumbIcon>
                    )}
                    {getItemTitle(item, pathname)}
                  </Link>
                ))}
            </Breadcrumbs>
          )}

          <PageContainerHeader
            className={pageContainerClasses.header}
            ownerState={ownerState}
          >
            {resolvedTitle && !props.hideTitle ? (
              <Typography
                className={pageContainerClasses.title}
                component={props.titleComponent ?? "h1"}
                variant="h4"
              >
                {resolvedTitle}
              </Typography>
            ) : null}

            <PageContainerToolbar
              className={pageContainerClasses.toolbar}
              ownerState={ownerState}
            >
              {props.slots?.toolbar}
            </PageContainerToolbar>
          </PageContainerHeader>
        </PageContainerContent>

        <PageContainerBody
          {...props.slotProps?.body}
          className={[
            pageContainerClasses.body,
            props.slotProps?.body?.className,
          ]
            .filter(Boolean)
            .join(" ")}
          ownerState={ownerState}
        >
          {props.children}
        </PageContainerBody>
      </PageContainerRoot>
    );
  }
);

export default PageContainer;
