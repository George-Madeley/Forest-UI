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

import nextAppUsageExample from "./_examples/AppProvider-nextApp?raw";
import nextPagesUsageExample from "./_examples/AppProvider-nextPages?raw";
import reactRouterUsageExample from "./_examples/AppProvider-reactRouter?raw";
import remixUsageExample from "./_examples/AppProvider-remix?raw";
import sessionExample from "./_examples/AppProvider-session?raw";
import tanStackUsageExample from "./_examples/AppProvider-tanStack?raw";
import usageExample from "./_examples/AppProvider-usage?raw";
import { appNavItem } from "./item";

export const metadata = pageMetadata(appNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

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
            active page, and <Code>Link</Code> renders a native link. With a
            router, <Code>Link</Code> navigates client-side and keeps the
            link&apos;s query string and hash.
          </Typography>

          <CodePreview code={usageExample} language="tsx" />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-session`} level={1}>
            Session and authentication
          </SectionHeading>

          <Typography>
            Pass the signed-in user as <Code>session</Code> and your sign-in and
            sign-out functions as <Code>authentication</Code>. Every router
            adapter accepts them too. <Code>session</Code> holds an optional{" "}
            <Code>user</Code> with <Code>id</Code>, <Code>name</Code>,{" "}
            <Code>email</Code>, and <Code>image</Code>; pass <Code>null</Code>{" "}
            while signed out. Memoise both values so components using them only
            re-render when they change.
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>useSession()</Code> returns the session, or{" "}
                <Code>null</Code> when none is provided. Extend{" "}
                <Code>Session</Code> with your own fields and read them with{" "}
                <Code>useSession&lt;MySession&gt;()</Code>.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>useAuthentication()</Code> returns <Code>signIn</Code> and{" "}
                <Code>signOut</Code>, and throws if <Code>authentication</Code>{" "}
                wasn&apos;t provided.
              </Typography>
            </BulletListItem>
          </List>

          <CodePreview code={sessionExample} language="tsx" />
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
                    . Renders links with <Code>next/link</Code>.{" "}
                    <Code>useSearchParams</Code> is read inside its own{" "}
                    <Code>Suspense</Code> boundary, so prerendered pages keep
                    their server-rendered content; <Code>searchParams</Code> is
                    empty until the page hydrates.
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
          <SectionHeading id={`${pageId}-nextjs-app`} level={2}>
            Next.js (App Router)
          </SectionHeading>

          <Typography>
            Use <Code>NextAppProviderApp</Code> when using the Next.js App
            Router.
          </Typography>

          <CodePreview code={nextAppUsageExample} language="tsx" />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-nextjs-pages`} level={2}>
            Next.js (Pages Router)
          </SectionHeading>

          <Typography>
            Use <Code>NextAppProviderPages</Code> when using the Next.js Pages
            Router.
          </Typography>
          <CodePreview code={nextPagesUsageExample} language="tsx" />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-react-router`} level={2}>
            React Router
          </SectionHeading>

          <Typography>
            Use <Code>ReactRouterAppProvider</Code> when using React
            Router&apos;s data APIs.
          </Typography>

          <CodePreview code={reactRouterUsageExample} language="tsx" />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-remix`} level={2}>
            Remix
          </SectionHeading>

          <Typography>
            Use <Code>RemixAppProvider</Code> when using Remix.
          </Typography>

          <CodePreview code={remixUsageExample} language="tsx" />
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-tanstack-router`} level={2}>
            TanStack Router
          </SectionHeading>

          <Typography>
            Use <Code>TanStackRouterAppProvider</Code> when using TanStack
            Router. String search params are read as-is; other values are
            JSON-encoded.
          </Typography>

          <CodePreview code={tanStackUsageExample} language="tsx" />
        </Stack>
      </Stack>

      <SeeMore href="/docs/forest-ui/modules/app" />
    </Stack>
  );
}
