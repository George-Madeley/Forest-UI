import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { Route } from "next";

import NextLink from "~/components/NextLink";
import SiteDottedBackground from "~/components/site/SiteDottedBackground";
import SiteFooter from "~/components/site/SiteFooter";
import SiteNavBar from "~/components/site/SiteNavBar";
import { apiCategories, ApiLibraryId } from "~/utils/api";

import Hero, { HeroFact } from "./_components/Hero";
import OriginStory from "./_components/OriginStory";
import ShowcaseClaudePlugin from "./_components/ShowcaseClaudePlugin";
import ShowcaseConfig from "./_components/ShowcaseConfig";
import ShowcaseForm from "./_components/ShowcaseForm";
import ShowcaseGeoMap from "./_components/ShowcaseGeoMap";
import ShowcaseGuides from "./_components/ShowcaseGuides";
import ShowcaseUi from "./_components/ShowcaseUi";

/**
 * Number of modules in a category of a library's API, counted from the
 * generated reference so it stays in step with each release.
 *
 * @param library - The library.
 * @param category - Top-level source folder, e.g. `components`.
 * @returns How many modules the category has; 0 if it has none.
 */
function countModules(library: ApiLibraryId, category: string): number {
  return (
    apiCategories[library].find(({ path }) => path === category)?.modules
      .length ?? 0
  );
}

const iconCount =
  apiCategories.ui
    .find(({ path }) => path === "icons")
    ?.modules.flatMap(({ symbols }) => symbols)
    .filter(({ kind }) => kind === "component").length ?? 0;

/**
 * The facts of the hero's tag, counted here on the server so the API reference
 * they come from never reaches the browser.
 */
const facts: HeroFact[] = [
  {
    value: `${countModules("ui", "components")}`,
    label: "components",
    href: "/docs/forest-ui/components",
  },
  {
    value: `${countModules("ui", "hooks")}`,
    label: "hooks",
    href: "/docs/forest-ui/hooks",
  },
  {
    value: `${iconCount}`,
    label: "custom icons",
    href: "/docs/forest-ui/components/Icons",
  },
  {
    value: `${countModules("geomap", "components")}`,
    label: "map components",
    href: "/docs/forest-geomap",
  },
  {
    value: "Claude Code",
    label: "plugin included",
    href: "/docs/forest-ui/getting-started/ClaudePlugin",
  },
  {
    value: "4",
    label: "router adapters",
    href: "/docs/forest-ui/modules/app",
  },
];

export default function Page() {
  return (
    <SiteDottedBackground>
      <Container>
        <Stack sx={{ gap: 20 }}>
          <SiteNavBar />
          <Stack component="main" sx={{ gap: 20 }}>
            <Hero
              button={
                <Button
                  component={NextLink}
                  endIcon={<ArrowForwardIcon />}
                  href={
                    "/docs/forest-ui/getting-started/Overview" satisfies Route
                  }
                  sx={{ mt: 5 }}
                  variant="contained"
                >
                  Get Started
                </Button>
              }
              captionLine="A developer-first React component library for web apps"
              facts={facts}
              headLine="Forest UI"
              sx={{ height: "40vh", justifyContent: "center" }}
              techLabels={[
                {
                  label: "React",
                  src: "/images/react.svg",
                  href: "https://react.dev/",
                },
                {
                  label: "Next.JS",
                  src: "/images/next-js.svg",
                  href: "https://nextjs.org/",
                },
                {
                  label: "Material UI",
                  src: "/images/material-ui.svg",
                  href: "https://mui.com/",
                },
                {
                  label: "TypeScript",
                  src: "/images/typescript.svg",
                  href: "https://www.typescriptlang.org/",
                },
                {
                  label: "JavaScript",
                  src: "/images/javascript.svg",
                  href: "https://www.javascript.com/",
                },
              ]}
            />
            <OriginStory />
            <ShowcaseUi />
            <ShowcaseGeoMap />
            <ShowcaseForm />
            <ShowcaseConfig />
            <ShowcaseClaudePlugin />
            <ShowcaseGuides />
          </Stack>
          <SiteFooter />
        </Stack>
      </Container>
    </SiteDottedBackground>
  );
}
