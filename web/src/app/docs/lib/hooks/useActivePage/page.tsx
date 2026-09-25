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
import breadcrumbsSample from "~/examples/useActivePage-breadcrumbs?raw";
import usageSample from "~/examples/useActivePage-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>useActivePage</Code> is a hook that resolves the navigation page
          item matching the current router pathname, along with its breadcrumb
          chain within a navigation tree.
        </Typography>
      </Stack>

      <Divider />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-what-it-does`} level={1}>
            What it does
          </SectionHeading>

          <Typography>
            <Code>useActivePage</Code> reads the current pathname from the
            router context (via <Code>useRouter</Code>) and matches it against a
            supplied <Code>Navigation</Code> tree using <Code>matchPath</Code>.
            When a match is found, it returns:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                The active page&apos;s <Code>title</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                The active page&apos;s <Code>href</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                A <Code>breadcrumbs</Code> array containing every page item from
                the navigation root down to the active page, useful for
                rendering breadcrumb trails or page titles.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            When no navigation item matches the current pathname, the hook
            returns <Code>null</Code>.
          </Typography>

          <Typography>
            The result is memoized and only recomputed when the{" "}
            <Code>navigation</Code> tree or the current pathname changes.
          </Typography>

          <Typography>
            <Code>useActivePage</Code> must be used within a component tree
            wrapped by a router-aware provider (such as <Code>AppProvider</Code>{" "}
            or one of its framework-specific wrappers), since it relies on{" "}
            <Code>useRouter</Code> internally. Calling it outside of a{" "}
            <Code>RouterProvider</Code> throws an error.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-signature`} level={1}>
            Signature
          </SectionHeading>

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
                      useActivePage&lt;TRoute extends string = string&gt;(
                      navigation: Navigation&lt;TRoute&gt; ):
                      ActivePage&lt;TRoute&gt; | null
                    </Code>
                  </TableCell>
                  <TableCell>
                    Resolves the active navigation page item and its breadcrumb
                    chain for the current pathname.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-parameters`} level={1}>
            Parameters
          </SectionHeading>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Parameter</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Required</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>navigation</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Navigation&lt;TRoute&gt;</Code>
                  </TableCell>
                  <TableCell>Yes</TableCell>
                  <TableCell>
                    The navigation tree used to determine the active page. See
                    the <Code>Navigation</Code> type for supported item kinds
                    (page, header, divider).
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-return-value`} level={1}>
            Return value
          </SectionHeading>

          <Typography>
            Returns an <Code>ActivePage&lt;TRoute&gt;</Code> object, or{" "}
            <Code>null</Code> when the current pathname does not match any page
            item in the navigation tree.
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
                    <Code>title</Code>
                  </TableCell>
                  <TableCell>
                    <Code>string</Code>
                  </TableCell>
                  <TableCell>
                    Human-readable title of the active page.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>href</Code>
                  </TableCell>
                  <TableCell>
                    <Code>TRoute</Code>
                  </TableCell>
                  <TableCell>Route of the active page.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>breadcrumbs</Code>
                  </TableCell>
                  <TableCell>
                    <Code>NavigationPageItem&lt;TRoute&gt;[]</Code>
                  </TableCell>
                  <TableCell>
                    Page items from the navigation root to the active page, with
                    the active page as the final entry. Falls back to a
                    single-item array containing the active page if it cannot be
                    re-located in the tree.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-matching-behavior`} level={1}>
            Matching behavior
          </SectionHeading>

          <Typography>
            Page matching is delegated to <Code>matchPath</Code> from the
            navigation utilities. Each page item is evaluated in the following
            order:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                Its <Code>match</Code> strategy (<Code>&quot;exact&quot;</Code>,{" "}
                <Code>&quot;prefix&quot;</Code>, a <Code>RegExp</Code>, or a
                custom predicate function), when provided.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                A legacy <Code>pattern</Code> property, when present.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                Exact equality between the item&apos;s <Code>href</Code> and the
                current pathname.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            The navigation tree is searched breadth-first, and the first
            matching page item is returned. Subheader and divider items are
            skipped, and nested <Code>children</Code> are searched after the
            items in the current level.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>

          <Typography>
            Use <Code>useActivePage</Code> to display the current page title,
            for example in a page header or document title.
          </Typography>

          <CodePreview
            customSetup={{ dependencies }}
            files={{
              "/App.tsx": usageSample,
            }}
            showCode
            showPreview
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-breadcrumbs`} level={1}>
            Rendering breadcrumbs
          </SectionHeading>

          <Typography>
            The <Code>breadcrumbs</Code> array can be used to render a
            breadcrumb trail from the navigation root to the active page.
          </Typography>

          <CodePreview
            customSetup={{ dependencies }}
            files={{
              "/App.tsx": breadcrumbsSample,
            }}
            showCode
            showPreview
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-errors`} level={1}>
            Errors
          </SectionHeading>

          <Typography>
            <Code>useActivePage</Code> relies on the <Code>useRouter</Code> hook
            internally. If used outside of a component tree wrapped by{" "}
            <Code>RouterProvider</Code> (typically provided by{" "}
            <Code>AppProvider</Code> or one of its framework-specific wrappers),
            it throws:
          </Typography>
          <Code>
            Error: `useRouter()` hook can only be used in the
            &gt;RouterProvider&glt; component
          </Code>
        </Stack>
      </Stack>

      <Divider flexItem />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <Typography>
          This hook depends on React, the shared <Code>Navigation</Code> and{" "}
          <Code>Router</Code> types, the <Code>matchPath</Code>,{" "}
          <Code>getItemTitle</Code>, <Code>getItemPath</Code>, and{" "}
          <Code>isPageItem</Code> navigation utilities, and the{" "}
          <Code>useRouter</Code> hook.
        </Typography>
      </Stack>
    </Stack>
  );
}
