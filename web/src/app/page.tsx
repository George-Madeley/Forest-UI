import Chip from "@mui/material/Chip";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Stack from "@mui/material/Stack";
import Navbar from "./_components/NavBar";
import IconButton from "@mui/material/IconButton";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import branding from "~/styles/branding";
import { Route } from "next";
import { ThemeSwitcher } from "@toolpad/core/DashboardLayout";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NextLink from "next/link";
import Hero from "./_components/Hero";
import Feature from "./_components/Feature";
import Container from "@mui/material/Container";
import TypeSpecimenIcon from "@mui/icons-material/TypeSpecimen";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import StorageIcon from "@mui/icons-material/Storage";
import HomeIcon from "@mui/icons-material/Home";
import DownloadIcon from "@mui/icons-material/Download";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import Footer from "./_components/Footer";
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
                key="portfolio-button"
                color="primary"
                href="https://www.george-madeley-portfolio.co.uk/"
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                key="github-button"
                color="primary"
                href="https://www.george-madeley-portfolio.co.uk/"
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
            sx={{ height: "50vh" }}
            justifyContent="center"
            chip={
              <Stack direction="row" gap={1} alignItems="center">
                Over 20+{" "}
                <Chip
                  label="Components"
                  color="primary"
                  icon={<AutoAwesomeIcon />}
                />
              </Stack>
            }
            button={
              <Button
                href={"/forest-ui/getting-started/Overview" satisfies Route}
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                sx={{ mt: 5 }}
                variant="contained"
              >
                Get Started
              </Button>
            }
            headLine="Forest UI"
            captionLine="A developer-first React component library for web apps"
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
            heading="Components designed for our products"
            caption="Develop quicker, simplify code, and design with cohesion."
            actionBtn={
              <Button
                href={"/forest-ui" satisfies Route}
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                variant="contained"
              >
                Explore all Features
              </Button>
            }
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
          />
          <Footer
            branding={branding}
            actions={[
              <IconButton
                key="portfolio-action"
                href="https://www.george-madeley-portfolio.co.uk/"
                sx={{
                  color: "text.secondary",
                }}
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                key="github-action"
                href="https://github.com/George-Madeley/Forest-UI"
                sx={{
                  color: "text.secondary",
                }}
              >
                <GitHubIcon />
              </IconButton>,
            ]}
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
