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

import BreadcrumbsExample from "./_examples/PageContainer-breadcrumbs";
import breadcrumbsExample from "./_examples/PageContainer-breadcrumbs?raw";
import DynamicExample from "./_examples/PageContainer-dynamic";
import dynamicExample from "./_examples/PageContainer-dynamic?raw";
import ToolbarExample from "./_examples/PageContainer-toolbar";
import toolbarExample from "./_examples/PageContainer-toolbar?raw";
import UsageExample from "./_examples/PageContainer-usage";
import usageExample from "./_examples/PageContainer-usage?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root <Code>Container</Code> element.
        </>
      ),
    },
    {
      name: "content",
      description: (
        <>The wrapper containing the breadcrumb row and page header.</>
      ),
    },
    {
      name: "header",
      description: (
        <>The header row containing the page title and toolbar area.</>
      ),
    },
    {
      name: "title",
      description: (
        <>
          The <Code>Typography</Code> element used to render the page title.
        </>
      ),
    },
    {
      name: "toolbar",
      description: (
        <>
          The default right-aligned toolbar wrapper rendered when{" "}
          <Code>slots.toolbar</Code> is not supplied.
        </>
      ),
    },
    {
      name: "body",
      description: (
        <>
          The body wrapper containing the <Code>PageContainer</Code> children.
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="PageContainer"
        overridePath="/components/PageContainer/pageContainerOverrides"
      />

      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>PageContainer</Code> is a themed page layout component that
          renders navigation-aware breadcrumbs, a page title, an optional
          toolbar area, and the page body within a Material UI{" "}
          <Code>Container</Code>.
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
            Pass the same <Code>LayoutNavigation</Code> tree used by your
            application navigation. <Code>PageContainer</Code> uses{" "}
            <Code>useActivePage</Code> to resolve the current page&apos;s title
            and breadcrumb chain from the active router pathname.
          </Typography>

          <Typography>
            The component must be rendered beneath an <Code>AppProvider</Code>,
            or one of its framework-specific wrappers, because active-page
            resolution relies on the router context.
          </Typography>

          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-resolved-content`} level={1}>
            Resolved page content
          </SectionHeading>

          <Typography>
            By default, <Code>PageContainer</Code> resolves its title and
            breadcrumbs from the active navigation item:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                The title is resolved from <Code>activePage.title</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Breadcrumbs are resolved from{" "}
                <Code>activePage.breadcrumbs</Code>, from the navigation root
                through to the active page.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                The <Code>title</Code> and <Code>breadcrumbs</Code> props take
                precedence when supplied, allowing a page to override the
                navigation-derived values.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            When no active navigation item is found and no explicit{" "}
            <Code>title</Code> or <Code>breadcrumbs</Code> are provided, the
            component renders only its body.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-breadcrumbs`} level={1}>
            Breadcrumbs
          </SectionHeading>

          <Typography>
            Breadcrumbs are rendered as links using the library&apos;s{" "}
            <Code>Link</Code> component. Each breadcrumb can render the{" "}
            <Code>icon</Code> configured on its corresponding{" "}
            <Code>NavigationPageItem</Code>.
          </Typography>

          <Typography>
            Set <Code>hideIcons</Code> to hide navigation icons,{" "}
            <Code>hideBreadcrumbs</Code> to hide the entire breadcrumb row, or{" "}
            <Code>hideLastBreadcrumb</Code> to omit the final breadcrumb item.
          </Typography>

          <Typography>
            Use <Code>breadcrumbLimit</Code> to show only the most recent
            breadcrumb items. When the limit is exceeded, earlier items are
            collapsed behind an overflow button that users can toggle to reveal
            the full path.
          </Typography>

          <CodePreview code={breadcrumbsExample} language="tsx">
            <BreadcrumbsExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-dynamic-routes`} level={1}>
            Dynamic routes
          </SectionHeading>

          <Typography>
            Navigation items can declare dynamic segments in their{" "}
            <Code>href</Code> using <Code>:id</Code>, <Code>$id</Code>, or{" "}
            <Code>[id]</Code>. <Code>PageContainer</Code> resolves them against
            the current router pathname:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                Breadcrumb links point to the resolved path, e.g.{" "}
                <Code>/devices/:deviceId</Code> links to{" "}
                <Code>/devices/sensor-01</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                A <Code>title</Code> function receives an object of the decoded
                values of every dynamic segment in its <Code>href</Code>, keyed
                by name without the <Code>:</Code>, <Code>$</Code> or{" "}
                <Code>[]</Code> syntax, e.g.{" "}
                <Code>{"({ deviceId, logId }) => ..."}</Code>. This works
                whether or not parent items declare the same segments.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Title functions are only accepted on dynamic routes when{" "}
                <Code>TRoute</Code> is a literal union of routes.
              </Typography>
            </BulletListItem>
          </List>

          <CodePreview code={dynamicExample} language="tsx">
            <DynamicExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-toolbar`} level={1}>
            Toolbar
          </SectionHeading>

          <Typography>
            Supply <Code>slots.toolbar</Code> to render actions or other content
            on the right side of the page header. The toolbar is rendered
            alongside the page title and is commonly used for buttons, filters,
            or page-level actions.
          </Typography>

          <CodePreview code={toolbarExample} language="tsx">
            <ToolbarExample />
          </CodePreview>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-props`} level={1}>
            Props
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
                  <TableCell>
                    Navigation tree used to resolve active-page metadata.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>title</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>Active page title</TableCell>
                  <TableCell>
                    Explicit page title. Overrides the title resolved from the
                    active navigation item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>breadcrumbs</Code>
                  </TableCell>
                  <TableCell>
                    <Code>NavigationPageItem&lt;TRoute&gt;[]</Code>
                  </TableCell>
                  <TableCell>Active page breadcrumbs</TableCell>
                  <TableCell>
                    Explicit breadcrumb items. Overrides breadcrumbs resolved
                    from the active navigation item.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slots.toolbar</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ReactNode</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Content rendered in the right-hand side of the page header.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>slotProps.body</Code>
                  </TableCell>
                  <TableCell>
                    <Code>HTMLAttributes&lt;HTMLDivElement&gt;</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Props forwarded to the body wrapper containing the component
                    children.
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
                  <TableCell>Hides icons from breadcrumb items.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hideTitle</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Hides the resolved or explicit page title.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hideBreadcrumbs</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>Hides the breadcrumb row.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>hideLastBreadcrumb</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>
                    <Code>false</Code>
                  </TableCell>
                  <TableCell>
                    Omits the final breadcrumb item from the breadcrumb row.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>breadcrumbLimit</Code>
                  </TableCell>
                  <TableCell>
                    <Code>number</Code>
                  </TableCell>
                  <TableCell>All breadcrumbs</TableCell>
                  <TableCell>
                    Maximum number of recent breadcrumb items shown before
                    leading items are collapsed behind an overflow button.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>maxWidth</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ContainerProps[&quot;maxWidth&quot;]</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Maximum width forwarded to the underlying MUI{" "}
                    <Code>Container</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>fixed</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    Fixed-width behavior forwarded to the underlying MUI{" "}
                    <Code>Container</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>disableGutters</Code>
                  </TableCell>
                  <TableCell>
                    <Code>boolean</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>Disables horizontal container gutters.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>sx</Code>
                  </TableCell>
                  <TableCell>
                    <Code>ContainerProps[&quot;sx&quot;]</Code>
                  </TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>
                    System styles applied to the root container.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Typography color="text.secondary" variant="body2">
            <Code>PageContainerSlotProps</Code> also declares{" "}
            <Code>slotProps.content</Code> for the content wrapper. In the
            current implementation, only <Code>slotProps.body</Code> is
            forwarded to its corresponding slot.
          </Typography>
        </Stack>
      </Stack>

      <Divider flexItem />

      <CssClassesTable
        componentName="ForestPageContainer"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/PageContainer/index.ts" />
      </Stack>
    </Stack>
  );
}
