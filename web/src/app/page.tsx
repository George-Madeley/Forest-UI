import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import DownloadIcon from "@mui/icons-material/Download";
import GitHubIcon from "@mui/icons-material/GitHub";
import HomeIcon from "@mui/icons-material/Home";
import LanguageIcon from "@mui/icons-material/Language";
import StorageIcon from "@mui/icons-material/Storage";
import TypeSpecimenIcon from "@mui/icons-material/TypeSpecimen";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { ThemeSwitcher } from "@toolpad/core/DashboardLayout";
import { Route } from "next";
import NextLink from "next/link";

import branding from "~/styles/branding";

import Feature from "./_components/Feature";
import Footer from "./_components/Footer";
import Hero from "./_components/Hero";
import Navbar from "./_components/NavBar";
import { componentsNavItem } from "./forest-ui/lib/components/item";
import { hooksNavItem } from "./forest-ui/lib/hooks/item";
import { modulesNavItem } from "./forest-ui/lib/modules/item";
import { stylesNavItem } from "./forest-ui/lib/styles/item";
import { utilsNavItem } from "./forest-ui/lib/utils/item";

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
        <Stack gap={20}>
          <Navbar
            branding={branding}
            buttons={[
              <ThemeSwitcher key="theme-switcher" />,
              <IconButton
                color="primary"
                href="https://www.george-madeley-portfolio.co.uk/"
                key="portfolio-button"
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                color="primary"
                href="https://www.george-madeley-portfolio.co.uk/"
                key="github-button"
              >
                <GitHubIcon />
              </IconButton>,
            ]}
            items={[
              {
                title: "Docs",
                segment: "/forest-ui/lib" satisfies Route,
              },
              {
                title: "Source Code",
                segment: "https://github.com/George-Madeley/Forest-UI",
              },
              {
                title: "Issues",
                segment: "https://github.com/George-Madeley/Forest-UI/issues",
              },
            ]}
          />
          <Hero
            button={
              <Button
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                href={"/forest-ui/getting-started/Overview" satisfies Route}
                sx={{ mt: 5 }}
                variant="contained"
              >
                Get Started
              </Button>
            }
            captionLine="A developer-first React component library for web apps"
            chip={
              <Stack alignItems="center" direction="row" gap={1}>
                Over 20+{" "}
                <Chip
                  color="primary"
                  icon={<AutoAwesomeIcon />}
                  label="Components"
                />
              </Stack>
            }
            headLine="Forest UI"
            justifyContent="center"
            sx={{ height: "50vh" }}
            techLabels={[
              {
                label: "React",
                alt: "React Docs",
                src: "/images/react.svg",
                href: "https://react.dev/",
              },
              {
                label: "Next.JS",
                alt: "Next.Js Docs",
                src: "/images/next-js.svg",
                href: "https://nextjs.org/",
              },
              {
                label: "Material UI",
                alt: "Material UI Docs",
                src: "/images/material-ui.svg",
                href: "https://mui.com/",
              },
              {
                label: "TypeScript",
                alt: "TypeScript Docs",
                src: "/images/typescript.svg",
                href: "https://www.typescriptlang.org/",
              },
              {
                label: "JavaScript",
                alt: "JavaScript Docs",
                src: "/images/javascript.svg",
                href: "https://www.javascript.com/",
              },
            ]}
          />
          <Feature
            actionBtn={
              <Button
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                href={"/forest-ui" satisfies Route}
                variant="contained"
              >
                Explore all Features
              </Button>
            }
            caption="Develop quicker, simplify code, and design with cohesion."
            features={[
              {
                icon: <TypeSpecimenIcon />,
                title: "Type-safe",
                caption:
                  "Each component and function designed with TypeScript safety.",
              },
              {
                icon: <ColorLensIcon />,
                title: "Compatible with MUI",
                caption:
                  "Designed to integrate into the Material UI ecosystem.",
              },
              {
                icon: <StorageIcon />,
                title: "Server-Side Rendering",
                caption:
                  "Each component is designed to operate in SSR components such as Next.JS and React Router.",
              },
              {
                icon: <HomeIcon />,
                title: "In house built",
                caption:
                  "Designed in house with easy contribution rules for possible expansions and amendments.",
              },
              {
                icon: <DownloadIcon />,
                title: "Easy Installation",
                caption: "Easy installation with Git Submodule or NPM (TBD)",
              },
              {
                icon: <DocumentScannerIcon />,
                title: "High-level Documentation",
                caption: "Thoroughly documented with interactive examples.",
              },
            ]}
            heading="Components designed for our products"
          />
          <Footer
            actions={[
              <IconButton
                href="https://www.george-madeley-portfolio.co.uk/"
                key="portfolio-action"
                sx={{
                  color: "text.secondary",
                }}
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                href="https://github.com/George-Madeley/Forest-UI"
                key="github-action"
                sx={{
                  color: "text.secondary",
                }}
              >
                <GitHubIcon />
              </IconButton>,
            ]}
            branding={branding}
            menus={[
              {
                title: "Forest-UI",
                links: [
                  componentsNavItem,
                  hooksNavItem,
                  modulesNavItem,
                  stylesNavItem,
                  utilsNavItem,
                ],
              },
              {
                title: "Support",
                links: [
                  {
                    title: "Source Code",
                    segment: "https://github.com/George-Madeley/Forest-UI",
                  },
                  {
                    title: "Issues",
                    segment:
                      "https://github.com/George-Madeley/Forest-UI/issues",
                  },
                ],
              },
            ]}
          />
        </Stack>
      </Container>
    </Stack>
  );
}
