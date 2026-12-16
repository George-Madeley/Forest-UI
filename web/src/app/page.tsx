import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { Route } from "next";

import NextLink from "~/components/NextLink";

import ClaudePluginShowcase from "./_components/ClaudePluginShowcase";
import ConfigShowcase from "./_components/ConfigShowcase";
import DottedBackground from "./_components/DottedBackground";
import Footer from "./_components/Footer";
import FormShowcase from "./_components/FormShowcase";
import GeoMapShowcase from "./_components/GeoMapShowcase";
import GuidesShowcase from "./_components/GuidesShowcase";
import Hero from "./_components/Hero";
import HeroTag from "./_components/HeroTag";
import OriginStory from "./_components/OriginStory";
import SiteNavbar from "./_components/SiteNavbar";
import UiShowcase from "./_components/UiShowcase";

export default function Page() {
  return (
    <DottedBackground>
      <Container>
        <Stack sx={{ gap: 20 }}>
          <SiteNavbar />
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
            <OriginStory />
            <UiShowcase />
            <GeoMapShowcase />
            <FormShowcase />
            <ConfigShowcase />
            <ClaudePluginShowcase />
            <GuidesShowcase />
          </Stack>
          <Footer />
        </Stack>
      </Container>
    </DottedBackground>
  );
}
