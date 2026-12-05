"use client";

import AltRouteIcon from "@mui/icons-material/AltRoute";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import CommentIcon from "@mui/icons-material/Comment";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PasswordIcon from "@mui/icons-material/Password";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceIcon from "@mui/icons-material/Place";
import StorageIcon from "@mui/icons-material/Storage";
import TypeSpecimenIcon from "@mui/icons-material/TypeSpecimen";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { ComponentType, ReactElement, ReactNode, useState } from "react";

import CoordinateExample from "~/app/docs/forest-ui/components/CoordinateField/_examples/CoordinateField-usage";
import coordinateCode from "~/app/docs/forest-ui/components/CoordinateField/_examples/CoordinateField-usage?raw";
import PasswordExample from "~/app/docs/forest-ui/components/PasswordField/_examples/PasswordField-strength";
import passwordCode from "~/app/docs/forest-ui/components/PasswordField/_examples/PasswordField-strength?raw";
import PhoneExample from "~/app/docs/forest-ui/components/PhoneField/_examples/PhoneField-usage";
import phoneCode from "~/app/docs/forest-ui/components/PhoneField/_examples/PhoneField-usage?raw";
import DialogsExample from "~/app/docs/forest-ui/modules/dialogs/_examples/dialogs-confirm";
import dialogsCode from "~/app/docs/forest-ui/modules/dialogs/_examples/dialogs-confirm?raw";
import NotiExample from "~/app/docs/forest-ui/modules/noti/_examples/Noti-add";
import notiCode from "~/app/docs/forest-ui/modules/noti/_examples/Noti-add?raw";
import CodeBlock from "~/components/code/CodeBlock";
import NextLink from "~/components/NextLink";

interface Demo {
  id: string;
  icon: ReactElement;
  title: string;
  description: string;
  /**
   * Docs page of what the demo shows.
   */
  href: Route;
  /**
   * The docs example the demo renders, and its source.
   */
  Example: ComponentType;
  code: string;
}

const demos: Demo[] = [
  {
    id: "password",
    icon: <PasswordIcon />,
    title: "Passwords",
    description: "A password field that rates the password as it's typed.",
    href: "/docs/forest-ui/components/PasswordField",
    Example: PasswordExample,
    code: passwordCode,
  },
  {
    id: "phone",
    icon: <PhoneIcon />,
    title: "Phone numbers",
    description: "International numbers with a country code picker.",
    href: "/docs/forest-ui/components/PhoneField",
    Example: PhoneExample,
    code: phoneCode,
  },
  {
    id: "coordinates",
    icon: <PlaceIcon />,
    title: "Coordinates",
    description: "Latitude and longitude in decimal, DDM or DMS.",
    href: "/docs/forest-ui/components/CoordinateField",
    Example: CoordinateExample,
    code: coordinateCode,
  },
  {
    id: "dialogs",
    icon: <CommentIcon />,
    title: "Dialogs",
    description: "Alerts, confirmations and prompts you can await.",
    href: "/docs/forest-ui/modules/dialogs",
    Example: DialogsExample,
    code: dialogsCode,
  },
  {
    id: "notifications",
    icon: <NotificationsIcon />,
    title: "Notifications",
    description: "Toasts with a history drawer, from a single hook.",
    href: "/docs/forest-ui/modules/noti",
    Example: NotiExample,
    code: notiCode,
  },
];

interface Benefit {
  icon: ReactNode;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: <TypeSpecimenIcon />,
    title: "Type-safe",
    description: "Every component, hook and utility is written in TypeScript.",
  },
  {
    icon: <ColorLensIcon />,
    title: "Built on MUI",
    description: "Themed, styled and extended the same way as Material UI.",
  },
  {
    icon: <StorageIcon />,
    title: "Server-rendered",
    description: "Works in server-rendered apps such as Next.js and Remix.",
  },
  {
    icon: <AltRouteIcon />,
    title: "Any router",
    description: "Adapters for Next.js, React Router, Remix and TanStack.",
  },
  {
    icon: <DocumentScannerIcon />,
    title: "Documented",
    description: "Guides, a full API reference and live examples.",
  },
];

/**
 * Example source without its `"use client"` directive, which only matters to
 * the docs site.
 *
 * @param code - The example's source.
 * @returns The source to show.
 */
function toShownCode(code: string): string {
  return code.replace(/^"use client";\s*/, "");
}

/**
 * Home page section introducing Forest UI: pick a tab to try a docs example
 * live next to its source.
 */
export default function UiShowcase() {
  const [selectedId, setSelectedId] = useState(demos[0].id);
  const selected = demos.find((demo) => demo.id === selectedId) ?? demos[0];
  const { Example } = selected;

  return (
    <Stack component="section" sx={{ gap: { xs: 3, md: 5 } }}>
      <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
        <Chip
          color="primary"
          label="Forest UI"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography component="h2" sx={{ fontWeight: 700 }} variant="h4">
          Components that already know your app
        </Typography>
        <Typography color="text.secondary">
          React components, hooks and utilities built on MUI for the things web
          products keep needing. Try one, then copy the code beside it.
        </Typography>
      </Stack>
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "divider",
        }}
      >
        <Tabs
          allowScrollButtonsMobile
          aria-label="Forest UI examples"
          onChange={(_, id: string) => setSelectedId(id)}
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: "divider", px: 1 }}
          value={selected.id}
          variant="scrollable"
        >
          {demos.map((demo) => (
            <Tab
              aria-controls={`ui-showcase-panel-${demo.id}`}
              icon={demo.icon}
              iconPosition="start"
              id={`ui-showcase-tab-${demo.id}`}
              key={demo.id}
              label={demo.title}
              sx={{ minHeight: 56 }}
              value={demo.id}
            />
          ))}
        </Tabs>
        <Grid
          aria-labelledby={`ui-showcase-tab-${selected.id}`}
          container
          id={`ui-showcase-panel-${selected.id}`}
          role="tabpanel"
        >
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: { xs: 240, md: 360 },
              p: { xs: 3, sm: 5 },
            }}
          >
            <Box sx={{ width: "100%", maxWidth: 420 }}>
              <Example key={selected.id} />
            </Box>
          </Grid>
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              borderLeft: { md: 1 },
              borderTop: { xs: 1, md: 0 },
              borderColor: { xs: "divider", md: "divider" },
              position: "relative",
              minHeight: { xs: 0, md: 360 },
            }}
          >
            <Box
              sx={{
                position: { md: "absolute" },
                inset: 0,
                maxHeight: { xs: 320, md: "none" },
                overflow: "auto",
                // Grid stretches the code block, and its pre, to the height.
                display: "grid",
                "& > *": { display: "grid" },
              }}
            >
              <CodeBlock
                customStyle={{
                  margin: 0,
                  padding: "16px 20px",
                  borderRadius: 0,
                  fontSize: 13,
                }}
                language="tsx"
              >
                {toShownCode(selected.code)}
              </CodeBlock>
            </Box>
          </Grid>
        </Grid>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            gap: 1,
            px: 2,
            py: 1.5,
            alignItems: { sm: "center" },
            justifyContent: "space-between",
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Typography color="text.secondary" variant="body2">
            {selected.description}
          </Typography>
          <Button
            component={NextLink}
            endIcon={<ArrowForwardIcon />}
            href={selected.href}
            size="small"
            sx={{ flexShrink: 0 }}
          >
            {selected.title} guide
          </Button>
        </Stack>
      </Paper>
      <Grid component="ul" container spacing={2} sx={{ m: 0, p: 0 }}>
        {benefits.map((benefit) => (
          <Grid
            component="li"
            key={benefit.title}
            size={{ xs: 12, sm: 6, md: "grow" }}
            sx={{ listStyle: "none" }}
          >
            <Paper
              sx={{
                p: 2.5,
                height: "100%",
                borderRadius: 3,
                transition: "all 200ms",
                "&:hover": {
                  borderColor: "primary.main",
                  transform: "translateY(-2px)",
                  boxShadow: 4,
                },
              }}
              variant="outlined"
            >
              <Stack direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
                <Box
                  sx={{
                    display: "flex",
                    p: 1,
                    borderRadius: 2,
                    color: "primary.main",
                    bgcolor: "action.hover",
                  }}
                >
                  {benefit.icon}
                </Box>
                <Typography
                  component="h3"
                  sx={{ fontWeight: 600 }}
                  variant="subtitle1"
                >
                  {benefit.title}
                </Typography>
              </Stack>
              <Typography
                color="text.secondary"
                sx={{ mt: 1.5 }}
                variant="body2"
              >
                {benefit.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
      <Button
        component={NextLink}
        endIcon={<ArrowForwardIcon />}
        href={"/docs/forest-ui" satisfies Route}
        sx={{ alignSelf: "center" }}
        variant="contained"
      >
        Explore Forest UI
      </Button>
    </Stack>
  );
}
