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
import CssClassesTable, {
  CssClassDescriptor,
} from "~/components/CssClassesTable";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import getPageId from "~/utils/getPageId";

import BrandingExample from "./_examples/DashboardLayout-branding";
import brandingExample from "./_examples/DashboardLayout-branding?raw";
import CollapsibleExample from "./_examples/DashboardLayout-collapsible";
import collapsibleExample from "./_examples/DashboardLayout-collapsible?raw";
import NestedExample from "./_examples/DashboardLayout-nested";
import nestedExample from "./_examples/DashboardLayout-nested?raw";
import ToolbarExample from "./_examples/DashboardLayout-toolbar";
import toolbarExample from "./_examples/DashboardLayout-toolbar?raw";
import UsageExample from "./_examples/DashboardLayout-usage";
import usageExample from "./_examples/DashboardLayout-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dashboardLayoutCssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: <>The root layout container element.</>,
    },
    {
      name: "appBar",
      description: <>The top app bar element.</>,
    },
    {
      name: "toolbar",
      description: <>The toolbar inside the app bar.</>,
    },
    {
      name: "titleArea",
      description: <>The wrapper around the branding title/logo block.</>,
    },
    {
      name: "titleLink",
      description: <>The clickable link wrapping the branding block.</>,
    },
    {
      name: "titleLogo",
      description: <>The wrapper around the branding logo.</>,
    },
    {
      name: "titleText",
      description: <>The branding title text element.</>,
    },
    {
      name: "actions",
      description: <>The right-aligned toolbar actions container.</>,
    },
    {
      name: "navigationDrawer",
      description: <>The navigation drawer element.</>,
    },
    {
      name: "navigationNav",
      description: (
        <>
          The <Code>&lt;nav&gt;</Code> element wrapping the rendered navigation
          list.
        </>
      ),
    },
    {
      name: "main",
      description: <>The main content area rendered beside the drawer.</>,
    },
    {
      name: "menuButton",
      description: <>The drawer open/collapse toggle button.</>,
    },
    {
      name: "drawerOpen",
      description: <>Applied to the drawer when it is expanded/open.</>,
    },
    {
      name: "drawerClosed",
      description: <>Applied to the drawer when it is collapsed/closed.</>,
    },
    {
      name: "viewportDesktop",
      description: <>Applied to the root element on desktop viewports.</>,
    },
    {
      name: "viewportTablet",
      description: <>Applied to the root element on tablet viewports.</>,
    },
    {
      name: "viewportMobile",
      description: <>Applied to the root element on mobile viewports.</>,
    },
  ];

  const dashboardItemCssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>ListItem</Code> element for a dashboard page item.
        </>
      ),
    },
    {
      name: "button",
      description: (
        <>
          The interactive <Code>ListItemButton</Code> used for the item row.
        </>
      ),
    },
    {
      name: "iconContainer",
      description: (
        <>
          Wrapper around the item icon or avatar. In mini-drawer mode, this also
          controls icon positioning.
        </>
      ),
    },
    {
      name: "icon",
      description: <>The container for the configured navigation icon.</>,
    },
    {
      name: "avatar",
      description: (
        <>
          The fallback avatar displayed in mini-drawer mode when no icon is
          provided. It contains initials derived from the item title.
        </>
      ),
    },
    {
      name: "title",
      description: (
        <>
          The condensed item title displayed below the icon in mini-drawer mode.
        </>
      ),
    },
    {
      name: "text",
      description: (
        <>
          The regular item text container displayed in expanded and popover
          modes.
        </>
      ),
    },
    {
      name: "chevron",
      description: (
        <>
          The <Code>ExpandMoreIcon</Code> used to indicate nested navigation.
        </>
      ),
    },
    {
      name: "nestedPopover",
      description: (
        <>
          The <Code>Card</Code> containing nested navigation in mini-drawer
          flyout mode.
        </>
      ),
    },
    {
      name: "selected",
      description: (
        <>State modifier applied when the item represents the active page.</>
      ),
    },
    {
      name: "disabled",
      description: <>State modifier applied when the item is disabled.</>,
    },
    {
      name: "popover",
      description: (
        <>Modifier applied when the item is rendered inside a nested popover.</>
      ),
    },
    {
      name: "hideIcons",
      description: (
        <>
          Modifier applied when item icons are hidden through{" "}
          <Code>hideIcons</Code>.
        </>
      ),
    },
    {
      name: "sizeSmall",
      description: (
        <>
          Modifier applied when the item uses{" "}
          <Code>size=&quot;small&quot;</Code>.
        </>
      ),
    },
    {
      name: "sizeMedium",
      description: (
        <>
          Modifier applied when the item uses{" "}
          <Code>size=&quot;medium&quot;</Code>.
        </>
      ),
    },
  ];

  const dashboardListCssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>&lt;ul&gt;</Code> element for one navigation level.
        </>
      ),
    },
    {
      name: "header",
      description: (
        <>
          Section header text rendered for navigation items with{" "}
          <Code>kind=&quot;header&quot;</Code>.
        </>
      ),
    },
    {
      name: "divider",
      description: (
        <>
          The divider rendered for navigation items with{" "}
          <Code>kind=&quot;divider&quot;</Code>.
        </>
      ),
    },
    {
      name: "popover",
      description: (
        <>
          Modifier applied when the list is rendered in mini-drawer flyout mode.
        </>
      ),
    },
    {
      name: "depth0",
      description: <>Modifier applied to the root navigation level.</>,
    },
    {
      name: "depth1",
      description: <>Modifier applied to the first nested navigation level.</>,
    },
    {
      name: "depth2",
      description: <>Modifier applied to the second nested navigation level.</>,
    },
    {
      name: "depth3",
      description: (
        <>Modifier applied to the third and deeper nested navigation levels.</>
      ),
    },
    {
      name: "hiddenIcons",
      description: (
        <>
          Modifier applied when list item icons are hidden through{" "}
          <Code>hideIcons</Code>.
        </>
      ),
    },
    {
      name: "sizeSmall",
      description: (
        <>
          Modifier applied when the list uses{" "}
          <Code>size=&quot;small&quot;</Code>.
        </>
      ),
    },
    {
      name: "sizeMedium",
      description: (
        <>
          Modifier applied when the list uses{" "}
          <Code>size=&quot;medium&quot;</Code>.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="DashboardLayout"
        overridePath="/components/DashboardLayout/dashboardLayoutOverrides"
      />

      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>DashboardLayout</Code> is a responsive application shell
          composed of a top app bar and a navigation drawer, driven entirely by
          a declarative <Code>navigation</Code> tree. It automatically switches
          between mobile, tablet, and desktop drawer behaviors, and supports a
          collapsible mini/icon-only rail on desktop.
        </Typography>
      </Stack>

      <Divider />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>

          <Typography>
            Render <Code>DashboardLayout</Code> with a <Code>navigation</Code>{" "}
            tree and your page content as children. <Code>DashboardLayout</Code>{" "}
            must be rendered beneath an <Code>AppProvider</Code> (or one of its
            framework-specific wrappers), since active-page highlighting relies
            on the router context.
          </Typography>

          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-responsive-behavior`} level={1}>
            Responsive behavior
          </SectionHeading>

          <Typography>
            <Code>DashboardLayout</Code> adapts the drawer based on the current
            viewport:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <strong>Mobile</strong> (below the <Code>sm</Code> breakpoint) —
                the drawer renders as a temporary, overlaying panel that closes
                automatically after a navigation link is clicked.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <strong>Tablet</strong> (<Code>sm</Code> to below{" "}
                <Code>md</Code>) — the drawer behaves similarly to mobile,
                without a mini/collapsed rail state.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <strong>Desktop</strong> (<Code>md</Code> and above) — the
                drawer renders as a permanent panel that can be toggled between
                fully expanded and a narrow &quot;mini&quot; icon rail, unless{" "}
                <Code>disableCollapsibleSidebar</Code> is set.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            Set <Code>defaultSidebarCollapsed</Code> to start the desktop drawer
            in its mini state, or <Code>disableCollapsibleSidebar</Code> to
            force the drawer to remain fully expanded on desktop and tablet.
          </Typography>

          <CodePreview code={collapsibleExample} language="tsx">
            <CollapsibleExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-branding`} level={1}>
            Branding
          </SectionHeading>

          <Typography>
            Use the <Code>branding</Code> prop to configure the app title, logo,
            and home link shown in the app bar. Pass{" "}
            <Code>branding={"{ null }"}</Code> to remove the default title block
            entirely, or use <Code>slots.appTitle</Code> to fully replace it
            with custom content.
          </Typography>

          <CodePreview code={brandingExample} language="tsx">
            <BrandingExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-toolbar-actions`} level={1}>
            Toolbar actions
          </SectionHeading>

          <Typography>
            Use <Code>slots.toolbarActions</Code> to render content — such as
            search, notifications, or a user menu — on the right side of the top
            app bar.
          </Typography>

          <CodePreview code={toolbarExample} language="tsx">
            <ToolbarExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-nested-navigation`} level={1}>
            Nested navigation
          </SectionHeading>

          <Typography>
            Navigation page items can declare <Code>children</Code> to create
            nested groups. On desktop with an expanded drawer, nested items
            expand inline via a collapsible section. In mini-drawer mode, nested
            items are instead shown in a flyout popover anchored beside the
            parent item.
          </Typography>

          <Typography>
            Use <Code>match</Code> on navigation items (
            <Code>&quot;exact&quot;</Code>, <Code>&quot;prefix&quot;</Code>, a{" "}
            <Code>RegExp</Code>, or a custom function) to control how active
            state is determined, and <Code>defaultExpanded</Code> to open a
            group by default.
          </Typography>

          <Typography>
            A group is expanded automatically the first time it appears with{" "}
            <Code>defaultExpanded</Code>, or the first time the active page is
            nested beneath it. This includes groups added to{" "}
            <Code>navigation</Code> after mount, for example once a query
            resolves, so the navigation does not need to be complete on the
            first render. Groups the user collapses are not re-expanded.
          </Typography>

          <Typography>
            Items whose <Code>href</Code> contains a dynamic segment (e.g.{" "}
            <Code>/devices/:deviceId</Code>) are not rendered in the sidebar,
            because their target cannot be determined without a pathname. A
            parent left without children is rendered as a leaf. Keep dynamic
            items in the tree so <Code>PageContainer</Code> and{" "}
            <Code>useActivePage</Code> can resolve titles and breadcrumbs for
            them.
          </Typography>

          <CodePreview code={nestedExample} language="tsx">
            <NestedExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-visibility`} level={1}>
            Hiding and disabling items
          </SectionHeading>

          <Typography>
            Navigation page items support <Code>hidden</Code> and{" "}
            <Code>disabled</Code>, each of which may be a boolean or a function
            receiving a <Code>NavigationPageItemVisibility</Code> context
            (containing the current <Code>pathname</Code>). This allows
            visibility and availability to be computed dynamically, for example
            based on feature flags or the current route.
          </Typography>

          <Typography>
            A parent whose children are all hidden is rendered as a plain link
            to its own <Code>href</Code> rather than an empty group. Set{" "}
            <Code>hidden</Code> or <Code>disabled</Code> on the parent itself if
            it should not be navigable.
          </Typography>

          <pre>
            <code>{`{
  title: "Admin",
  href: "/admin",
  hidden: (ctx) => !ctx.pathname.startsWith("/app"),
  disabled: (ctx) => (userIsAdmin ? false : "Requires admin access"),
}`}</code>
          </pre>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-icons-and-density`} level={1}>
            Icons and density
          </SectionHeading>

          <Typography>
            Set <Code>hideIcons</Code> to hide navigation icons across the
            drawer, and <Code>size</Code> (<Code>&quot;small&quot;</Code> or{" "}
            <Code>&quot;medium&quot;</Code>) to control the vertical density of
            each navigation row.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-props`} level={1}>
            <Code>DashboardLayout</Code> props
          </SectionHeading>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Prop</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Default</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>navigation</Code>
                  </TableCell>
                  <TableCell>
                    <Code>LayoutNavigation&lt;TRoute&gt;</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>Navigation tree rendered in the drawer.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>branding</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Branding | null</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    App title, logo, and home link configuration. Pass{" "}
                    <Code>null</Code> to hide the default branding block.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>defaultSidebarCollapsed</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Starts the desktop drawer in its mini (collapsed) state.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>disableCollapsibleSidebar</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Disables mini-collapse behavior, keeping the drawer fully
                    expanded on desktop and tablet.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hideNavigation</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Hides the navigation drawer and the menu toggle button
                    entirely.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hideIcons</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Hides navigation item icons throughout the drawer.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>drawerExpandedWidth</Code>
                  </TableCell>
                  <TableCell>
                    <Code>number</Code>
                  </TableCell>
                  <TableCell>
                    <Code>280</Code>
                  </TableCell>
                  <TableCell>
                    Width of the drawer when fully expanded.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>drawerMiniWidth</Code>
                  </TableCell>
                  <TableCell>
                    <Code>number</Code>
                  </TableCell>
                  <TableCell>
                    <Code>84</Code>
                  </TableCell>
                  <TableCell>
                    Width of the drawer in its mini (icon-only) state.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.appTitle</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Replaces the default title/logo block entirely.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.toolbarActions</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Content rendered on the right side of the top app bar.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.sidebarHeader</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>
                    <Code>null</Code>
                  </TableCell>
                  <TableCell>
                    Content rendered above the navigation list inside the
                    drawer.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.sidebarFooter</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>
                    <Code>null</Code>
                  </TableCell>
                  <TableCell>
                    Content rendered below the navigation list inside the
                    drawer.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.dashboardItem</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ComponentType&lt;DashboardItemProps&gt;</Code>
                  </TableCell>
                  <TableCell>
                    <Code>DashboardItem</Code>
                  </TableCell>
                  <TableCell>
                    Overrides the component used to render each page item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slotProps.appBar</Code>
                  </TableCell>
                  <TableCell>
                    <Code>AppBarProps</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Props forwarded to the top app bar element.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>size</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;small&quot; | &quot;medium&quot;</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;medium&quot;</Code>
                  </TableCell>
                  <TableCell>
                    Adjusts the height/density of each navigation item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>sx</Code>
                  </TableCell>
                  <TableCell>
                    <Code>SxProps</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    System styles applied to the layout root.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-advanced-usage`} level={1}>
            Advanced usage
          </SectionHeading>

          <Typography>
            <Code>DashboardLayout</Code> is composed from two supporting
            components — <Code>DashboardList</Code> and{" "}
            <Code>DashboardItem</Code> — and a <Code>useDashboard</Code> hook.
            These are exposed for advanced customization (for example, building
            a fully custom navigation surface that still respects drawer state),
            but most consumers will only need <Code>DashboardLayout</Code> and
            its <Code>slots.dashboardItem</Code> override.
          </Typography>

          <SectionHeading id={`${pageId}-use-dashboard`} level={2}>
            <Code>useDashboard</Code>
          </SectionHeading>

          <Typography>
            Reads the current dashboard layout state from context. Must be
            called from a component rendered beneath{" "}
            <Code>DashboardLayout</Code>; otherwise it throws an error.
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
                    <Code>drawerState</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &quot;collapsed&quot; | &quot;mini&quot; |
                      &quot;expanded&quot;
                    </Code>
                  </TableCell>
                  <TableCell>Current drawer presentation mode.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>viewport</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &quot;desktop&quot; | &quot;tablet&quot; |
                      &quot;mobile&quot;
                    </Code>
                  </TableCell>
                  <TableCell>Current responsive viewport bucket.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>drawerExpanded</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    Whether the drawer is currently expanded/open.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hasExpanded</Code> / <Code>hasCollapsed</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    Latched flags indicating whether the expand/collapse
                    transition has fully completed.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hasTransitions</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    Whether transition-driven style mixins are currently
                    enabled.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>drawerMiniWidth</Code> /{" "}
                    <Code>drawerExpandedWidth</Code>
                  </TableCell>
                  <TableCell>
                    <Code>number</Code>
                  </TableCell>
                  <TableCell>
                    Configured drawer widths for the mini and expanded states.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionHeading id={`${pageId}-dashboard-list`} level={2}>
            <Code>DashboardList</Code>
          </SectionHeading>

          <Typography>
            Renders one level of a navigation tree, including headers, dividers,
            and page items, recursively rendering nested{" "}
            <Code>DashboardList</Code> instances for items with{" "}
            <Code>children</Code>. It resolves active/selected state via{" "}
            <Code>useActivePage</Code>, evaluates <Code>hidden</Code> and{" "}
            <Code>disabled</Code> predicates, and manages expansion state for
            nested groups.
          </Typography>

          <SectionHeading id={`${pageId}-dashboard-item`} level={2}>
            <Code>DashboardItem</Code>
          </SectionHeading>

          <Typography>
            Renders a single navigation page item row, including its icon,
            label, badge, action, and expand/collapse chevron. It adapts its
            rendering for mini-drawer mode (centered icon with condensed label,
            or an avatar fallback with initials when no icon is provided) and
            for popover/flyout rendering of nested items.
          </Typography>

          <Typography>
            Override the item renderer for all levels via{" "}
            <Code>DashboardLayout</Code>&apos;s <Code>slots.dashboardItem</Code>{" "}
            prop, which is passed down through <Code>DashboardList</Code> to
            every nested level automatically.
          </Typography>
        </Stack>
      </Stack>

      <Divider flexItem />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-css-classes`}>
          CSS classes
        </SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-dashboard-item-css-classes`} level={2}>
            <Code>DashboardItem</Code> CSS classes
          </SectionHeading>
          <Typography>
            <Code>DashboardItem</Code> exposes utility classes for its rendered
            slots and state modifiers. These classes are useful when replacing
            the default item renderer or applying targeted styling to individual
            navigation rows.
          </Typography>
          <CssClassesTable
            componentName="ForestDashboardItem"
            cssClasses={dashboardItemCssClasses}
            hideHeading
            id={`${pageId}-dashboard-item-css-classes-table`}
          />
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-dashboard-list-css-classes`} level={2}>
            <Code>DashboardList</Code> CSS classes
          </SectionHeading>
          <Typography>
            <Code>DashboardList</Code> exposes utility classes for each
            navigation level, section headers, dividers, and rendering-state
            modifiers. These classes apply independently to each recursive list
            instance.
          </Typography>
          <CssClassesTable
            componentName="ForestDashboardList"
            cssClasses={dashboardListCssClasses}
            hideHeading
            id={`${pageId}-dashboard-list-css-classes-table`}
          />
        </Stack>
        <Stack spacing={2}>
          <SectionHeading
            id={`${pageId}-dashboard-layout-css-classes`}
            level={2}
          >
            <Code>DashboardLayout</Code> CSS classes
          </SectionHeading>
          <Typography>
            <Code>DashboardLayout</Code> exposes utility classes for its
            rendered slots and state modifiers. These classes are useful when
            replacing the default item renderer or applying targeted styling to
            individual navigation rows.
          </Typography>
          <CssClassesTable
            componentName="ForestDashboardLayout"
            cssClasses={dashboardLayoutCssClasses}
            hideHeading
            id={`${pageId}-dashboard-layout-css-classes-table`}
          />
        </Stack>
      </Stack>

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/DashboardLayout/index.ts" />
      </Stack>
    </Stack>
  );
}
