"use client";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Container, { ContainerProps } from "@mui/material/Container";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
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
import { mergeClasses } from "../../utils/classes";
import { getItemTitle, resolveRoute } from "../../utils/navigation";
import { default as ForestLink } from "../Link";
import pageContainerClasses, {
  PageContainerClasses,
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
  /**
   * Icon of the back button shown with `backButton`.
   *
   * @defaultValue `<ArrowBackIcon />`
   */
  backIcon?: ReactNode;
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
  /**
   * Props for the back button shown with `backButton`, e.g. its `aria-label`.
   */
  backButton?: Partial<IconButtonProps>;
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
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<PageContainerClasses>;
  /**
   * Hides navigation item icons in the breadcrumbs.
   */
  hideIcons?: boolean;
  /**
   * Hides the page title when `true`.
   */
  hideTitle?: boolean;
  /**
   * Hides the active page's navigation icon, shown before the title at the
   * title's size.
   *
   * @defaultValue false
   */
  hideTitleIcon?: boolean;
  /**
   * Shows a back button before the title, in place of the page's icon, that
   * links to the parent page: the breadcrumb before the current page, not the
   * previous page in the browser history. Top-level pages, which have no
   * parent, show their icon instead.
   *
   * @defaultValue false
   */
  backButton?: boolean;
  /**
   * Element of the page title. It looks like an `h4` whichever element it is;
   * use a lower heading if the page already has an `h1`.
   *
   * @defaultValue "h1"
   */
  titleComponent?: ElementType;
  /**
   * Hides the breadcrumb row when `true`. It is also left out when no
   * breadcrumb is visible.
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
 * The active page's icon before the title, sized to the title's text.
 */
const PageContainerTitleIcon = styled("span", {
  name: pageContainerName,
  slot: "titleIcon",
})(({ theme }) => ({
  display: "inline-flex",
  marginRight: theme.spacing(1.5),
  verticalAlign: "-0.125em",
  [`& .${svgIconClasses.root}`]: {
    fontSize: "inherit",
  },
}));

/**
 * Link to the parent page, before the title.
 */
const PageContainerBackButton = styled(IconButton, {
  name: pageContainerName,
  slot: "backButton",
})(({ theme }) => ({
  alignSelf: "center",
  marginLeft: theme.spacing(-1),
  marginRight: theme.spacing(-1),
})) as typeof IconButton;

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
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(pageContainerClasses, props.classes);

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

    /** The page above the current one, which `backButton` links to. */
    const parentPage = props.backButton
      ? resolvedBreadcrumbs.at(-2)
      : undefined;

    /** The current page's icon, unless hidden or replaced by the back button. */
    const titleIcon =
      props.hideTitleIcon || parentPage
        ? undefined
        : resolvedBreadcrumbs.at(-1)?.icon;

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
        className={classes.root}
        disableGutters={props.disableGutters}
        fixed={props.fixed}
        maxWidth={props.maxWidth}
        ownerState={ownerState}
        ref={ref}
        sx={props.sx}
      >
        <PageContainerContent
          {...props.slotProps?.content}
          className={[classes.content, props.slotProps?.content?.className]
            .filter(Boolean)
            .join(" ")}
        >
          {!props.hideBreadcrumbs && visibleBreadcrumbs.length > 0 && (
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
            className={classes.header}
            ownerState={ownerState}
          >
            {parentPage && resolvedTitle && !props.hideTitle ? (
              <PageContainerBackButton
                aria-label={`Back to ${getItemTitle(parentPage, pathname)}`}
                component={ForestLink}
                href={resolveRoute(parentPage.href, pathname)}
                {...props.slotProps?.backButton}
                className={[
                  classes.backButton,
                  props.slotProps?.backButton?.className,
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {props.slots?.backIcon ?? <ArrowBackIcon />}
              </PageContainerBackButton>
            ) : null}
            {resolvedTitle && !props.hideTitle ? (
              <Typography
                className={classes.title}
                component={props.titleComponent ?? "h1"}
                variant="h4"
              >
                {titleIcon ? (
                  <PageContainerTitleIcon
                    aria-hidden
                    className={classes.titleIcon}
                  >
                    {titleIcon}
                  </PageContainerTitleIcon>
                ) : null}
                {resolvedTitle}
              </Typography>
            ) : null}

            <PageContainerToolbar
              className={classes.toolbar}
              ownerState={ownerState}
            >
              {props.slots?.toolbar}
            </PageContainerToolbar>
          </PageContainerHeader>
        </PageContainerContent>

        <PageContainerBody
          {...props.slotProps?.body}
          className={[classes.body, props.slotProps?.body?.className]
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
