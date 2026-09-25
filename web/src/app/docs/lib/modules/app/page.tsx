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
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import nextAppUsageSample from "~/examples/AppProvider-nextApp?raw";
import nextPagesUsageSample from "~/examples/AppProvider-nextPages?raw";
import reactRouterUsageSample from "~/examples/AppProvider-reactRouter?raw";
import remixUsageSample from "~/examples/AppProvider-remix?raw";
import tanStackUsageSample from "~/examples/AppProvider-tanStack?raw";
import usageSample from "~/examples/AppProvider-usage?raw";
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
          <Code>AppProvider</Code> is the root component that wires up theming,
          color scheme persistence, and routing for the rest of the component
          library. It should be rendered once, near the root of your
          application.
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
            <Code>AppProvider</Code> combines several concerns into a single
            component so that consumers do not need to individually configure
            each one:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <strong>Theming</strong> — wraps the app in Material UI&apos;s{" "}
                <Code>ThemeProvider</Code> using CSS variables, enabling
                light/dark/system color schemes out of the box via{" "}
                <Code>InitColorSchemeScript</Code> and <Code>CssBaseline</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <strong>Color scheme persistence</strong> — the resolved mode
                and color scheme are persisted to storage using the{" "}
                <Code>colorSchemeStorageKey</Code> and{" "}
                <Code>modeStorageKey</Code> props, and re-hydrated on load to
                avoid flashes of incorrect theme.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <strong>Routing abstraction</strong> — exposes a minimal{" "}
                <Code>Router</Code> context (<Code>pathname</Code>,{" "}
                <Code>searchParams</Code>, <Code>navigate</Code>, and an
                optional <Code>Link</Code> component) that other components in
                the library consume via the <Code>useRouter</Code> hook, without
                needing to know which routing framework is in use.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <strong>Window scoping</strong> — accepts an optional{" "}
                <Code>appWindow</Code> so the provider (and anything relying on
                media queries or the DOM) works correctly when rendered inside
                an <Code>iframe</Code>.
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            Because <Code>AppProvider</Code> itself is routing-agnostic (its{" "}
            <Code>router</Code> prop defaults to <Code>undefined</Code>), it is
            typically not used directly. Instead, a framework-specific wrapper
            supplies the <Code>router</Code> prop automatically.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>

          <Typography>
            At a minimum, <Code>AppProvider</Code> requires a <Code>theme</Code>
            . When no <Code>router</Code> is supplied, components that rely on
            routing (such as navigation or breadcrumbs) will simply have no
            active page.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            openCode
            showCode
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-router-wrappers`} level={1}>
            Router wrappers
          </SectionHeading>

          <Typography>
            Each supported routing framework has a dedicated wrapper around{" "}
            <Code>AppProvider</Code>. Every wrapper implements the same{" "}
            <Code>Router</Code> interface — resolving <Code>pathname</Code>,{" "}
            <Code>searchParams</Code>, a <Code>navigate</Code> function, and a{" "}
            <Code>Link</Code> component from the underlying routing library —
            and forwards all other props to <Code>AppProvider</Code>.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Wrapper</TableCell>
                  <TableCell>Framework</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>NextAppProviderApp</Code>
                  </TableCell>
                  <TableCell>Next.js (App Router)</TableCell>
                  <TableCell>
                    Uses <Code>usePathname</Code>, <Code>useSearchParams</Code>,
                    and <Code>useRouter</Code> from <Code>next/navigation</Code>
                    . Renders links with <Code>next/link</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>NextAppProviderPages</Code>
                  </TableCell>
                  <TableCell>Next.js (Pages Router)</TableCell>
                  <TableCell>
                    Uses <Code>useRouter</Code> from <Code>next/router</Code>,
                    deriving <Code>pathname</Code> from <Code>asPath</Code> and{" "}
                    <Code>searchParams</Code> from the router&apos;s{" "}
                    <Code>query</Code> object. Renders links with{" "}
                    <Code>next/link</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>ReactRouterAppProvider</Code>
                  </TableCell>
                  <TableCell>React Router (Data mode)</TableCell>
                  <TableCell>
                    Uses <Code>useLocation</Code>, <Code>useSearchParams</Code>,
                    and <Code>useNavigate</Code> from <Code>react-router</Code>.
                    Renders links with react-router&apos;s <Code>Link</Code>.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>RemixAppProvider</Code>
                  </TableCell>
                  <TableCell>Remix</TableCell>
                  <TableCell>
                    Uses <Code>useLocation</Code> and <Code>useNavigate</Code>{" "}
                    from <Code>react-router</Code>, re-serializing parsed search
                    values back into a <Code>URLSearchParams</Code> instance.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Code>TanStackRouterAppProvider</Code>
                  </TableCell>
                  <TableCell>TanStack Router</TableCell>
                  <TableCell>
                    Uses <Code>useLocation</Code> and <Code>useNavigate</Code>{" "}
                    from <Code>@tanstack/react-router</Code>, re-serializing
                    parsed search values back into a{" "}
                    <Code>URLSearchParams</Code> instance. Renders links with
                    TanStack Router&apos;s <Code>Link</Code>.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Typography>
            All wrappers implement the same <Code>navigate(url, options)</Code>{" "}
            contract: <Code>options.history</Code> can be{" "}
            <Code>&quot;auto&quot;</Code> (default, treated as{" "}
            <Code>&quot;push&quot;</Code>), <Code>&quot;push&quot;</Code>, or{" "}
            <Code>&quot;replace&quot;</Code>, mapped onto the equivalent
            navigation call for the underlying router.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-nextjs-app`} level={1}>
            Next.js (App Router)
          </SectionHeading>

          <Typography>
            Use <Code>NextAppProviderApp</Code> when using the Next.js App
            Router.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": nextAppUsageSample,
            }}
            openCode
            showCode
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-nextjs-pages`} level={1}>
            Next.js (Pages Router)
          </SectionHeading>

          <Typography>
            Use <Code>NextAppProviderPages</Code> when using the Next.js Pages
            Router.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": nextPagesUsageSample,
            }}
            openCode
            showCode
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-react-router`} level={1}>
            React Router
          </SectionHeading>

          <Typography>
            Use <Code>ReactRouterAppProvider</Code> when using React
            Router&apos;s data APIs.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": reactRouterUsageSample,
            }}
            openCode
            showCode
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-remix`} level={1}>
            Remix
          </SectionHeading>

          <Typography>
            Use <Code>RemixAppProvider</Code> when using Remix.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": remixUsageSample,
            }}
            openCode
            showCode
          />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-tanstack-router`} level={1}>
            TanStack Router
          </SectionHeading>

          <Typography>
            Use <Code>TanStackRouterAppProvider</Code> when using TanStack
            Router.
          </Typography>

          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": tanStackUsageSample,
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
        <DependencyTable file="providers/AppProvider/index.ts" />
      </Stack>
    </Stack>
  );
}
