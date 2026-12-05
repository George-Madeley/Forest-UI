import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { Route } from "next";

import NextLink from "~/components/NextLink";
import {
  FOREST_UI_REPO_ISSUES_LINK,
  GITHUB_LINK,
  PORTFOLIO_LINK,
} from "~/constants/link";
import branding from "~/styles/branding";

import ClaudePluginShowcase from "./_components/ClaudePluginShowcase";
import Footer from "./_components/Footer";
import GeoMapShowcase from "./_components/GeoMapShowcase";
import Hero from "./_components/Hero";
import HeroTag from "./_components/HeroTag";
import Navbar from "./_components/NavBar";
import UiShowcase from "./_components/UiShowcase";

const getBackgroundDots = (fill?: string, dotSize = 2, spacing = 30) => {
  return {
    backgroundImage: `radial-gradient(circle ${dotSize}px, ${fill} ${dotSize}px, transparent 0)`,
    backgroundSize: `${spacing}px ${spacing}px`,
    backgroundRepeat: "repeat",
  };
};

export default function Page() {
  return (
    <Stack
      sx={{
        ...getBackgroundDots(
          `rgba(var(--mui-palette-text-secondaryChannel) / 0.1)`,
          2,
          35
        ),
        minHeight: "100vh",
      }}
    >
      <Container>
        <Stack sx={{ gap: 20 }}>
          <Navbar
            branding={branding}
            buttons={[
              <ThemeSwitcher key="theme-switcher" />,
              <IconButton
                aria-label="Portfolio"
                color="primary"
                href={PORTFOLIO_LINK}
                key="portfolio-button"
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                aria-label="GitHub"
                color="primary"
                href={GITHUB_LINK}
                key="github-button"
              >
                <GitHubIcon />
              </IconButton>,
            ]}
            docsMenu
            items={[
              {
                title: "Source Code",
                href: GITHUB_LINK,
                external: true,
              },
              {
                title: "Issues",
                href: FOREST_UI_REPO_ISSUES_LINK,
                external: true,
              },
            ]}
          />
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
              headLine="Forest UI"
              sx={{ height: "40vh", justifyContent: "center" }}
              tag={<HeroTag />}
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
            <UiShowcase />
            <GeoMapShowcase />
            <ClaudePluginShowcase />
          </Stack>
          <Footer />
        </Stack>
      </Container>
    </Stack>
  );
}
