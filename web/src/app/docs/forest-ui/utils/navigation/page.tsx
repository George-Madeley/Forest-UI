import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import usageExample from "./_examples/navigation-usage?raw";
import { navigationNavItem } from "./item";

export const metadata = pageMetadata(navigationNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The navigation types and utilities provide the shared data model and
          helper functions used by navigation components, routing providers,
          breadcrumbs, active-page detection, and dashboard menus.
        </Typography>
      </Stack>

      <Divider />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-router-types`} level={1}>
            Router types
          </SectionHeading>

          <Typography>
            The router types define the routing abstraction consumed by Toolpad
            components. Components can use this interface without depending
            directly on Next.js, React Router, Remix, or TanStack Router.
          </Typography>

          <SectionHeading id={`${pageId}-navigate-options`} level={2}>
            <Code>NavigateOptions</Code>
          </SectionHeading>

          <Typography>
            Options accepted by the <Code>navigate</Code> function.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Default</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>history</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &quot;auto&quot; | &quot;push&quot; | &quot;replace&quot;
                    </Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;auto&quot;</Code>
                  </TableCell>
                  <TableCell>
                    Controls how the destination is added to the browser
                    history. <Code>&quot;push&quot;</Code> adds a new entry,
                    while <Code>&quot;replace&quot;</Code> replaces the current
                    entry.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-navigate`} level={2}>
            <Code>Navigate</Code>
          </SectionHeading>

          <Typography>
            A function that navigates to a URL using the active routing
            framework.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      (url: string | URL, options?: NavigateOptions) =&gt; void
                    </Code>
                  </TableCell>
                  <TableCell>
                    Navigates to the supplied URL using the requested history
                    behavior.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-router`} level={2}>
            <Code>Router</Code>
          </SectionHeading>

          <Typography>
            The router implementation supplied through the router context.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>pathname</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>
                    The current URL pathname, excluding the query string.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>searchParams</Code>
                  </TableCell>
                  <TableCell>
                    <Code>URLSearchParams</Code>
                  </TableCell>
                  <TableCell>
                    The query-string parameters for the current URL.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>navigate</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Navigate</Code>
                  </TableCell>
                  <TableCell>
                    Framework-independent navigation function.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>Link</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ComponentType&lt;LinkProps&gt; | undefined</Code>
                  </TableCell>
                  <TableCell>
                    Optional link component supplied by the active routing
                    framework.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-navigation-types`} level={1}>
            Navigation types
          </SectionHeading>

          <Typography>
            Navigation is represented as a recursive tree. A navigation tree can
            contain clickable page items, non-clickable section headers, and
            visual dividers.
          </Typography>

          <SectionHeading id={`${pageId}-visibility-context`} level={2}>
            <Code>NavigationPageItemVisibility</Code>
          </SectionHeading>

          <Typography>
            Runtime context passed to <Code>hidden</Code> and{" "}
            <Code>disabled</Code> evaluator functions.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>pathname</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>
                    Current URL pathname used to determine item visibility and
                    availability.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-active-matcher`} level={2}>
            <Code>ActiveMatcher</Code>
          </SectionHeading>

          <Typography>
            Defines how a page item determines whether it is active for the
            current pathname.
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <Code>&quot;exact&quot;</Code> — active when the pathname equals
                the item&apos;s <Code>href</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>&quot;prefix&quot;</Code> — active when the pathname
                equals the item&apos;s <Code>href</Code> or is nested below it,
                so <Code>/devices</Code> is active for <Code>/devices/42</Code>{" "}
                but not for <Code>/devices-old</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>RegExp</Code> — active when the regular expression matches
                the pathname.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>(pathname) =&gt; boolean</Code> — custom matching function
                evaluated against the pathname.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            <Code>&quot;exact&quot;</Code> and <Code>&quot;prefix&quot;</Code>{" "}
            honour dynamic segments in <Code>href</Code>, so{" "}
            <Code>/devices/:deviceId</Code> is active for{" "}
            <Code>/devices/42</Code>.
          </Typography>

          <SectionHeading id={`${pageId}-dynamic-segment`} level={2}>
            <Code>DynamicSegment</Code>
          </SectionHeading>

          <Typography>
            Route segment syntaxes recognised as dynamic. A dynamic segment
            matches any single value in that position of the pathname.
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <Code>:id</Code> — React Router and Remix.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>$id</Code> — TanStack Router.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>[id]</Code> — Next.js.
              </Typography>
            </BulletListItem>
          </List>

          <SectionHeading id={`${pageId}-route-params`} level={2}>
            <Code>RouteParams&lt;THref&gt;</Code>
          </SectionHeading>

          <Typography>
            Object mapping each dynamic segment name in <Code>THref</Code>,
            without its <Code>:</Code>, <Code>$</Code> or <Code>[]</Code>{" "}
            syntax, to its pathname value.{" "}
            <Code>
              RouteParams&lt;&quot;/devices/:deviceId/logs/[logId]&quot;&gt;
            </Code>{" "}
            is <Code>{"{ deviceId: string; logId: string }"}</Code>. Resolves to{" "}
            <Code>Record&lt;string, string&gt;</Code> when <Code>THref</Code> is
            not a literal type. <Code>RouteParamName&lt;THref&gt;</Code> is the
            union of its keys.
          </Typography>

          <SectionHeading id={`${pageId}-is-dynamic-route-type`} level={2}>
            <Code>IsDynamicRoute&lt;THref&gt;</Code>
          </SectionHeading>

          <Typography>
            Resolves to <Code>true</Code> when <Code>THref</Code> contains a{" "}
            <Code>DynamicSegment</Code>, <Code>false</Code> when it does not,
            and <Code>boolean</Code> when <Code>THref</Code> is not a literal
            type.
          </Typography>

          <SectionHeading id={`${pageId}-title-resolver`} level={2}>
            <Code>NavigationTitleResolver&lt;THref&gt;</Code>
          </SectionHeading>

          <Typography>
            <Code>(params: RouteParams&lt;THref&gt;) =&gt; string</Code>.
            Computes a title from the decoded pathname values of all dynamic
            segments in the item&apos;s <Code>href</Code>. For{" "}
            <Code>/devices/:deviceId</Code> and the pathname{" "}
            <Code>/devices/42</Code>, it receives{" "}
            <Code>{'{ deviceId: "42" }'}</Code>. With a literal{" "}
            <Code>TRoute</Code> union, accessing an undeclared segment name is a
            type error.
          </Typography>

          <SectionHeading id={`${pageId}-navigation-title`} level={2}>
            <Code>NavigationTitle&lt;THref&gt;</Code>
          </SectionHeading>

          <Typography>
            The <Code>title</Code> accepted by a page item:{" "}
            <Code>string | NavigationTitleResolver</Code> when{" "}
            <Code>THref</Code> is dynamic, otherwise <Code>string</Code>.
          </Typography>

          <SectionHeading id={`${pageId}-page-item`} level={2}>
            <Code>NavigationPageItem</Code>
          </SectionHeading>

          <Typography>
            A clickable page entry in the navigation tree. It is defined as{" "}
            <Code>
              NavigationPageItemBase&lt;TRoute&gt; &amp;
              NavigationPageItemTarget&lt;THref&gt;
            </Code>
            , distributed over each <Code>THref</Code> in <Code>TRoute</Code>.
            When <Code>TRoute</Code> is a literal union, each item&apos;s{" "}
            <Code>title</Code> is checked against its own <Code>href</Code>, so
            only dynamic routes accept a title function. With plain{" "}
            <Code>string</Code> routes, any item may use one.
          </Typography>

          <Typography>
            <Code>NavigationPageItemTarget</Code> holds <Code>href</Code> and{" "}
            <Code>title</Code>; <Code>NavigationPageItemBase</Code> holds every
            other property.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Required</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>id</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Stable unique identifier for the navigation item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>title</Code>
                  </TableCell>
                  <TableCell>
                    <Code>NavigationTitle&lt;THref&gt;</Code>
                  </TableCell>
                  <TableCell>Yes</TableCell>
                  <TableCell>
                    Human-readable label displayed for the item. Dynamic routes
                    may pass a <Code>NavigationTitleResolver</Code>, resolved
                    with <Code>getItemTitle</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>href</Code>
                  </TableCell>
                  <TableCell>
                    <Code>THref</Code>
                  </TableCell>
                  <TableCell>Yes</TableCell>
                  <TableCell>
                    Explicit route or path targeted by the item. May contain one
                    or more <Code>DynamicSegment</Code>s, e.g.{" "}
                    <Code>/devices/:deviceId</Code>. Dynamic items are not
                    rendered in the dashboard sidebar.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>icon</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>Optional icon displayed with the item.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>action</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Optional trailing content such as a chip, counter, or status
                    indicator.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>badge</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Optional badge displayed alongside the label or icon.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>children</Code>
                  </TableCell>
                  <TableCell>
                    <Code>LayoutNavigation&lt;TRoute&gt;</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Nested navigation items rendered below the page item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>defaultExpanded</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Whether a group item is expanded when it first appears in
                    the navigation, including items added after the initial
                    render. A group the user collapses stays collapsed.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>disabled</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean | string | (ctx) =&gt; boolean | string</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Controls whether the item is disabled. A string can be used
                    as a consumer-defined reason or message.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hidden</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean | (ctx) =&gt; boolean</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>Controls whether the item is hidden.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>external</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>Marks the item as an external link.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>kind</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;page&quot;</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Optional discriminator. Page items default to{" "}
                    <Code>&quot;page&quot;</Code> when omitted.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>match</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ActiveMatcher</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    Active-state matching strategy for the item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>rel</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    <Code>rel</Code> attribute forwarded to an anchor.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>target</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;_self&quot; | &quot;_blank&quot;</Code>
                  </TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>
                    <Code>target</Code> attribute forwarded to an anchor.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-subheader-item`} level={2}>
            <Code>NavigationSubheaderItem</Code>
          </SectionHeading>

          <Typography>
            A non-clickable section header used to label a group of navigation
            items.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>kind</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;header&quot;</Code>
                  </TableCell>
                  <TableCell>
                    Discriminator identifying the item as a subheader.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>title</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>Header text displayed above the group.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-divider-item`} level={2}>
            <Code>NavigationDividerItem</Code>
          </SectionHeading>

          <Typography>A visual separator between navigation groups.</Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>kind</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;divider&quot;</Code>
                  </TableCell>
                  <TableCell>
                    Discriminator identifying the item as a divider.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-navigation-item`} level={2}>
            <Code>NavigationItem</Code>
          </SectionHeading>

          <Typography>
            A union of all supported navigation item variants:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <Code>NavigationPageItem</Code>
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>NavigationSubheaderItem</Code>
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>NavigationDividerItem</Code>
              </Typography>
            </BulletListItem>
          </List>

          <SectionHeading id={`${pageId}-navigation`} level={2}>
            <Code>LayoutNavigation</Code>
          </SectionHeading>

          <Typography>
            An ordered array of <Code>NavigationItem</Code> values. Because page
            items can contain their own <Code>children</Code>, navigation trees
            can be nested to any depth.
          </Typography>

          <Typography>
            <Code>Navigation</Code> is a deprecated alias of{" "}
            <Code>LayoutNavigation</Code>, kept for backwards compatibility. It
            shadows the browser&apos;s global <Code>Navigation</Code> type, so
            prefer <Code>LayoutNavigation</Code>.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-utility-functions`} level={1}>
            Navigation utility functions
          </SectionHeading>

          <Typography>
            The navigation utilities provide common operations for inspecting
            navigation items and determining the active page.
          </Typography>

          <SectionHeading id={`${pageId}-get-item-kind`} level={2}>
            <Code>getItemKind</Code>
          </SectionHeading>

          <Typography>
            Returns the effective kind of a navigation item. Page items without
            an explicit <Code>kind</Code> are treated as{" "}
            <Code>&quot;page&quot;</Code>.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>getItemKind(item: NavigationItem): string</Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>&quot;page&quot;</Code>,{" "}
                    <Code>&quot;header&quot;</Code>, or{" "}
                    <Code>&quot;divider&quot;</Code>.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-is-page-item`} level={2}>
            <Code>isPageItem</Code>
          </SectionHeading>

          <Typography>
            Type guard that determines whether a navigation item is a clickable
            page item.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      isPageItem&lt;TRoute&gt;(item:
                      NavigationItem&lt;TRoute&gt;): item is
                      NavigationPageItem&lt;TRoute&gt;
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> for page items and narrows the
                    TypeScript type accordingly.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-get-item-title`} level={2}>
            <Code>getItemTitle</Code>
          </SectionHeading>

          <Typography>
            Returns the display title for a page item or subheader item.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      getItemTitle(item: NavigationPageItem |
                      NavigationSubheaderItem, pathname?: string): string
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns the page title or subheader title. Function titles
                    are called with the item&apos;s route params from{" "}
                    <Code>pathname</Code>. Page items fall back to their{" "}
                    <Code>href</Code> when no title can be resolved.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-get-item-path`} level={2}>
            <Code>getItemPath</Code>
          </SectionHeading>

          <Typography>
            Returns the route associated with a page item, as declared. Use{" "}
            <Code>resolveRoute</Code> to fill in dynamic segments.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>getItemPath(item: NavigationPageItem): TRoute</Code>
                  </TableCell>
                  <TableCell>
                    Returns the item&apos;s explicit <Code>href</Code> value.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-match-path`} level={2}>
            <Code>matchPath</Code>
          </SectionHeading>

          <Typography>
            Searches a navigation tree and returns the first page item that
            matches a pathname.
          </Typography>

          <Typography>
            An item matches when <Code>isItemActive</Code> passes or, as a
            fallback, when its <Code>href</Code> exactly matches the pathname.
            Dynamic segments are honoured in both cases.
          </Typography>

          <Typography>
            The navigation tree is traversed breadth-first. Nested children are
            checked after the items in the current level, so a shallower match
            wins. Within a level, the match with the fewest dynamic segments
            wins, so <Code>/devices/settings</Code> beats{" "}
            <Code>/devices/:id</Code> whatever their order.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      matchPath(navigation: LayoutNavigation, path: string):
                      NavigationPageItem | null
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns the matching page item, or <Code>null</Code> when no
                    item matches.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading
            id={`${pageId}-has-selected-navigation-children`}
            level={2}
          >
            <Code>hasSelectedNavigationChildren</Code>
          </SectionHeading>

          <Typography>
            Determines whether a page item contains the active page in its
            nested navigation tree.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      hasSelectedNavigationChildren(item: NavigationPageItem,
                      activePagePath?: string): boolean
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> when a descendant page item&apos;s{" "}
                    <Code>href</Code> matches <Code>activePagePath</Code>,
                    including dynamic segments.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-is-item-active`} level={2}>
            <Code>isItemActive</Code>
          </SectionHeading>

          <Typography>
            Checks whether a page item is active for a pathname using its{" "}
            <Code>match</Code> strategy, which defaults to{" "}
            <Code>&quot;exact&quot;</Code>.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      isItemActive(item: NavigationPageItem, pathname: string):
                      boolean
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> when the item is active.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-filter-navigation`} level={2}>
            <Code>filterNavigation</Code>
          </SectionHeading>

          <Typography>
            Recursively removes page items that fail a predicate. Parents left
            without children become leaf items, and subheaders and dividers are
            kept. <Code>DashboardLayout</Code> uses this to drop hidden and
            dynamic-route items, so a parent whose children are all hidden
            renders as a link instead of an empty group.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>
                      filterNavigation(navigation: LayoutNavigation, predicate:
                      (item: NavigationPageItem) =&gt; boolean):
                      LayoutNavigation
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns a new tree containing only page items for which{" "}
                    <Code>predicate</Code> returns <Code>true</Code>.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-route-utility-functions`} level={1}>
            Route utility functions
          </SectionHeading>

          <Typography>
            Lower-level helpers for matching and resolving routes that contain
            dynamic segments. Static routes are compared by string equality.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Signature</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>isDynamicSegment(segment: string): boolean</Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> for a single <Code>:id</Code>,{" "}
                    <Code>$id</Code>, or <Code>[id]</Code> segment.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>isDynamicRoute(href: string): boolean</Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> when any segment of{" "}
                    <Code>href</Code> is dynamic.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>
                      matchesRoute(href: string, pathname: string, prefix?:
                      boolean): boolean
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns <Code>true</Code> when <Code>pathname</Code> matches{" "}
                    <Code>href</Code>. With <Code>prefix</Code>, pathnames
                    nested below <Code>href</Code> also match.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>
                      getRouteParams(href: string, pathname: string):
                      RouteParams | undefined
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns the decoded values of every dynamic segment of{" "}
                    <Code>href</Code>, keyed by name, or <Code>undefined</Code>{" "}
                    when <Code>pathname</Code> does not match.{" "}
                    <Code>
                      getRouteParams(&quot;/devices/:deviceId&quot;,
                      &quot;/devices/42/logs&quot;)
                    </Code>{" "}
                    returns <Code>{'{ deviceId: "42" }'}</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>
                      resolveRoute(href: string, pathname: string): string
                    </Code>
                  </TableCell>
                  <TableCell>
                    Replaces the dynamic segments of <Code>href</Code> with
                    their values from <Code>pathname</Code>.{" "}
                    <Code>
                      resolveRoute(&quot;/devices/:deviceId&quot;,
                      &quot;/devices/42/logs&quot;)
                    </Code>{" "}
                    returns <Code>&quot;/devices/42&quot;</Code>. Returns{" "}
                    <Code>href</Code> unchanged when it is static or does not
                    match.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-example`} level={1}>
            Example navigation tree
          </SectionHeading>

          <Typography>
            The following example demonstrates the supported navigation item
            variants, active matching strategies, and a dynamic route with a
            title function.
          </Typography>
          <CodePreview code={usageExample} language="tsx" />
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/utils/navigation" />
    </Stack>
  );
}
