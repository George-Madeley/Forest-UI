import { faCss3Alt } from "@fortawesome/free-brands-svg-icons/faCss3alt";
import { faDev } from "@fortawesome/free-brands-svg-icons/faDev";
import { faHtml5 } from "@fortawesome/free-brands-svg-icons/faHtml5";
import { faNode } from "@fortawesome/free-brands-svg-icons/faNode";
import { faReact } from "@fortawesome/free-brands-svg-icons/faReact";
import { faTypescript } from "@fortawesome/free-brands-svg-icons/faTypescript";
import { faDatabase } from "@fortawesome/free-solid-svg-icons/faDatabase";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import ComputerIcon from "@mui/icons-material/Computer";
import DevicesOtherIcon from "@mui/icons-material/DevicesOther";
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
import { NavigationPageItem } from "@toolpad/core/AppProvider";
import { ThemeSwitcher } from "@toolpad/core/DashboardLayout";
import { Route } from "next";
import NextLink from "next/link";

import ExpressJsIcon from "~/components/icons/ExpressIcon";
import MuiAwesomeIcon from "~/components/icons/MuiAwesomeIcon";
import {
  FOREST_UI_REPO_ISSUES_LINK,
  GITHUB_LINK,
  PORTFOLIO_LINK,
} from "~/constants/link";
import {
  gm01601NavItem,
  gm01602NavItem,
  gm01612NavItem,
  gm01613NavItem,
} from "~/gen/learn";
import branding from "~/styles/branding";

import Courses from "./_components/Courses";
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
                href={PORTFOLIO_LINK}
                key="portfolio-button"
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                color="primary"
                href={GITHUB_LINK}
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
                title: "Learn",
                segment: "/learn" satisfies Route,
              },
              {
                title: "Source Code",
                segment: GITHUB_LINK,
              },
              {
                title: "Issues",
                segment: FOREST_UI_REPO_ISSUES_LINK,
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
          <Courses
            caption="A series of full-stack web development courses take you from zero-to-hero!"
            heading="Learning Resources"
            topics={[
              {
                title: "Frontend",
                subtitle: "Frontend web development",
                description:
                  "Learn how to create responsive, accessible, and stylist frontends",
                icon: <ComputerIcon />,
                image: "/images/code-feature.svg",
                labels: [
                  {
                    startIcon: <MuiAwesomeIcon icon={faHtml5} />,
                    children: "HTML",
                    href: "/learn/gm01601",
                  },
                  {
                    startIcon: <MuiAwesomeIcon icon={faCss3Alt} />,
                    children: "CSS",
                    href: "/learn/gm01602",
                  },
                  {
                    startIcon: <MuiAwesomeIcon icon={faTypescript} />,
                    children: "TypeScript",
                    href: "/learn/gm01612",
                  },
                  {
                    startIcon: <MuiAwesomeIcon icon={faReact} />,
                    children: "React",
                    href: "/learn/gm01613",
                  },
                ],
                button: (
                  <Button
                    component={NextLink}
                    endIcon={<ArrowForwardIcon />}
                    href={"/learn" satisfies Route}
                    variant="contained"
                  >
                    Learn now
                  </Button>
                ),
              },
              {
                title: "Backend",
                subtitle: "Backend API development",
                description:
                  "Learn how to host your websites, create databases, and APIs whilst enforcing high level security.",
                icon: <StorageIcon />,
                image: "/images/server-feature.svg",
                labels: [
                  {
                    startIcon: <MuiAwesomeIcon icon={faNode} />,
                    children: "Node.js",
                    href: "/learn/gm01621",
                  },
                  {
                    startIcon: <ExpressJsIcon />,
                    children: "Express.js",
                    href: "/learn/gm01622",
                  },
                  {
                    startIcon: <MuiAwesomeIcon icon={faDev} />,
                    children: "DevOps",
                    href: "/learn/gm01612",
                  },
                  {
                    startIcon: <MuiAwesomeIcon icon={faDatabase} />,
                    children: "SQL",
                    href: "/learn/gm01651",
                  },
                ],
                button: (
                  <Button
                    component={NextLink}
                    endIcon={<ArrowForwardIcon />}
                    href={"/learn" satisfies Route}
                    variant="contained"
                  >
                    Learn now
                  </Button>
                ),
              },
              {
                title: "Fullstack",
                subtitle: "Fullstack App development",
                description:
                  "Learn how to use web technologies to create mobile and desktop applications",
                icon: <DevicesOtherIcon />,
                image: "/images/wireframe-feature.svg",
                labels: [
                  {
                    startIcon: <MuiAwesomeIcon icon={faReact} />,
                    children: "React Native",
                    href: "/learn/gm01701",
                  },
                ],
                button: (
                  <Button
                    component={NextLink}
                    endIcon={<ArrowForwardIcon />}
                    href={"/learn" satisfies Route}
                    variant="contained"
                  >
                    Learn now
                  </Button>
                ),
              },
            ]}
          />
          <Footer
            actions={[
              <IconButton
                href={PORTFOLIO_LINK}
                key="portfolio-action"
                sx={{
                  color: "text.secondary",
                }}
              >
                <LanguageIcon />
              </IconButton>,
              <IconButton
                href={GITHUB_LINK}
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
                title: "Learn",
                links: [
                  gm01601NavItem as NavigationPageItem,
                  gm01602NavItem as NavigationPageItem,
                  gm01612NavItem as NavigationPageItem,
                  gm01613NavItem as NavigationPageItem,
                ],
              },
              {
                title: "Support",
                links: [
                  {
                    title: "Source Code",
                    segment: GITHUB_LINK,
                  },
                  {
                    title: "Issues",
                    segment: FOREST_UI_REPO_ISSUES_LINK,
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
