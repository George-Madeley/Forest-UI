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
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/navigation-usage?raw";
import getPageId from "~/utils/getPageId";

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
                starts with the item&apos;s <Code>href</Code>.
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

          <SectionHeading id={`${pageId}-page-item`} level={2}>
            <Code>NavigationPageItem</Code>
          </SectionHeading>

          <Typography>
            A clickable page entry in the navigation tree.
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
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>Yes</TableCell>
                  <TableCell>
                    Human-readable label displayed for the item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>href</Code>
                  </TableCell>
                  <TableCell>
                    <Code>TRoute</Code>
                  </TableCell>
                  <TableCell>Yes</TableCell>
                  <TableCell>
                    Explicit route or path targeted by the item.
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
                    <Code>Navigation&lt;TRoute&gt;</Code>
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
                    Whether a group item is expanded on its initial render.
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
            <Code>Navigation</Code>
          </SectionHeading>

          <Typography>
            An ordered array of <Code>NavigationItem</Code> values. Because page
            items can contain their own <Code>children</Code>, navigation trees
            can be nested to any depth.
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
                      isPageItem(item: NavigationItem): item is
                      NavigationPageItem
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
                      NavigationSubheaderItem): string
                    </Code>
                  </TableCell>
                  <TableCell>
                    Returns the page title or subheader title. Page items fall
                    back to their <Code>href</Code> when no title is available.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-get-item-path`} level={2}>
            <Code>getItemPath</Code>
          </SectionHeading>

          <Typography>
            Returns the route associated with a page item.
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

          <Typography>Matching is evaluated in the following order:</Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                The item&apos;s <Code>match</Code> strategy, when provided.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                A legacy <Code>pattern</Code> property, when present.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Exact equality between <Code>href</Code> and the pathname.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            The navigation tree is traversed breadth-first. Nested children are
            checked after the items in the current level.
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
                      matchPath(navigation: Navigation, path: string):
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
                    Returns <Code>true</Code> when a descendant page item has an{" "}
                    <Code>href</Code> equal to <Code>activePagePath</Code>.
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
            variants and active matching strategies.
          </Typography>
          <CodePreview
            files={{
              "/App.tsx": usageSample,
            }}
            openCode
            showCode
          />
        </Stack>
      </Stack>

      <Divider flexItem />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <Typography>
          These types and utilities use React, <Code>path-to-regexp</Code>, and
          the application&apos;s shared <Code>Link</Code> and router types.
        </Typography>
      </Stack>
    </Stack>
  );
}
