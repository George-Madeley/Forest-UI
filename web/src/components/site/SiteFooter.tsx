import { getItemTitle } from "@forest/ui/utils/navigation";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { ReactNode } from "react";

import { formControllerNavItem } from "~/app/docs/forest-form/controller/item";
import { formEnumFieldsNavItem } from "~/app/docs/forest-form/enum-fields/item";
import { formFieldsNavItem } from "~/app/docs/forest-form/fields/item";
import { formSeverityNavItem } from "~/app/docs/forest-form/severity/item";
import { formUiFieldsNavItem } from "~/app/docs/forest-form/ui-fields/item";
import { geoMapGuideItems } from "~/app/docs/forest-geomap/item";
import { componentsNavItem } from "~/app/docs/forest-ui/components/item";
import { hooksNavItem } from "~/app/docs/forest-ui/hooks/item";
import { modulesNavItem } from "~/app/docs/forest-ui/modules/item";
import { stylesNavItem } from "~/app/docs/forest-ui/styles/item";
import { utilsNavItem } from "~/app/docs/forest-ui/utils/item";
import IconClaudePlugin from "~/components/icons/IconClaudePlugin";
import IconForm from "~/components/icons/IconForm";
import IconGeoMap from "~/components/icons/IconGeoMap";
import IconGuides from "~/components/icons/IconGuides";
import IconUi from "~/components/icons/IconUi";
import NextLink from "~/components/NextLink";
import {
  FOREST_UI_REPO_ISSUES_LINK,
  GITHUB_LINK,
  guideTracks,
  PORTFOLIO_LINK,
} from "~/constants/links";

interface FooterLink {
  title: string;
  /**
   * A docs route, or an external URL opened in a new tab.
   */
  href: Route | `https://${string}`;
}

interface FooterColumn {
  title: string;
  icon: ReactNode;
  links: FooterLink[];
}

const columns: FooterColumn[] = [
  {
    title: "Forest UI",
    icon: <IconUi />,
    links: [
      { title: "Contents", href: "/docs/forest-ui" },
      ...[
        componentsNavItem,
        hooksNavItem,
        modulesNavItem,
        stylesNavItem,
        utilsNavItem,
      ].map((item) => ({ title: getItemTitle(item), href: item.href })),
    ],
  },
  {
    title: "Forest GeoMap",
    icon: <IconGeoMap />,
    links: geoMapGuideItems.map((item) => ({
      title: getItemTitle(item),
      href: item.href,
    })),
  },
  {
    title: "Forest Form",
    icon: <IconForm />,
    links: [
      { title: "Contents", href: "/docs/forest-form" },
      ...[
        formControllerNavItem,
        formSeverityNavItem,
        formFieldsNavItem,
        formEnumFieldsNavItem,
        formUiFieldsNavItem,
      ].map((item) => ({ title: getItemTitle(item), href: item.href })),
    ],
  },
  {
    title: "Guides",
    icon: <IconGuides />,
    links: [
      { title: "All guides", href: "/guides" },
      ...guideTracks.map((track) => ({ title: track.title, href: track.href })),
    ],
  },
  {
    title: "Resources",
    icon: <IconClaudePlugin />,
    links: [
      {
        title: "Claude plugin",
        href: "/docs/forest-ui/getting-started/ClaudePlugin",
      },
      { title: "Contributing", href: "/contributing" },
      { title: "Changelog", href: "/changelog" },
      { title: "Source code", href: GITHUB_LINK },
      { title: "Issues", href: FOREST_UI_REPO_ISSUES_LINK },
    ],
  },
];

const version = process.env.NEXT_PUBLIC_APP_VERSION || "0.0.0";

/**
 * The footer of the pages outside the docs: the brand, then links into each
 * library's docs.
 */
export default function SiteFooter() {
  return (
    <Paper
      component="footer"
      sx={{
        mb: { xs: 2, sm: 3 },
        p: { xs: 3, sm: 4 },
        borderRadius: { xs: 4, sm: 6 },
        backgroundImage: "none",
      }}
      variant="outlined"
    >
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack sx={{ gap: 2, alignItems: "flex-start" }}>
            <Link
              component={NextLink}
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "primary.main",
              }}
              underline="none"
            >
              <IconUi fontSize="large" />
              <Typography
                component="span"
                sx={{ fontWeight: 700 }}
                variant="h6"
              >
                Forest UI
              </Typography>
            </Link>
            <Typography color="text.secondary" variant="body2">
              React components and maps for web apps, with a Claude Code plugin
              that knows them.
            </Typography>
            <Stack direction="row" sx={{ gap: 1, alignItems: "center" }}>
              <Chip label={`v${version}`} size="small" variant="outlined" />
              <IconButton
                aria-label="GitHub"
                href={GITHUB_LINK}
                rel="noopener noreferrer"
                size="small"
                target="_blank"
              >
                <GitHubIcon />
              </IconButton>
              <IconButton
                aria-label="Portfolio"
                href={PORTFOLIO_LINK}
                rel="noopener noreferrer"
                size="small"
                target="_blank"
              >
                <LanguageIcon />
              </IconButton>
            </Stack>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={{ xs: 3, sm: 2 }}>
            {columns.map((column) => (
              <Grid
                aria-labelledby={`footer-${column.title.toLowerCase().replaceAll(" ", "-")}`}
                component="nav"
                key={column.title}
                size={{ xs: 6, sm: 4 }}
              >
                <Stack
                  direction="row"
                  sx={{
                    alignItems: "flex-start",
                    gap: 1,
                    mb: 1.5,
                    color: "primary.main",
                    "& svg": { fontSize: 20 },
                  }}
                >
                  {column.icon}
                  <Typography
                    component="h2"
                    id={`footer-${column.title.toLowerCase().replaceAll(" ", "-")}`}
                    sx={{ fontWeight: 600, color: "text.primary" }}
                    variant="subtitle2"
                  >
                    {column.title}
                  </Typography>
                </Stack>
                <Stack
                  component="ul"
                  sx={{ gap: 1, m: 0, p: 0, listStyle: "none" }}
                >
                  {column.links.map((link) => {
                    const external = link.href.startsWith("https://");
                    return (
                      <li key={link.title}>
                        <Link
                          color="text.secondary"
                          variant="body2"
                          {...(external
                            ? {
                                href: link.href,
                                rel: "noopener noreferrer",
                                target: "_blank",
                              }
                            : { component: NextLink, href: link.href })}
                          sx={{ "&:hover": { color: "primary.main" } }}
                          underline="hover"
                        >
                          {link.title}
                        </Link>
                      </li>
                    );
                  })}
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
      <Divider sx={{ my: { xs: 3, sm: 4 } }} />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          gap: 1,
          justifyContent: "space-between",
          color: "text.secondary",
        }}
      >
        <Typography variant="caption">
          Built with Forest UI and Next.js.
        </Typography>
        <Box sx={{ typography: "caption" }}>
          Found a problem?{" "}
          <Link
            href={FOREST_UI_REPO_ISSUES_LINK}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open an issue
          </Link>
          .
        </Box>
      </Stack>
    </Paper>
  );
}
