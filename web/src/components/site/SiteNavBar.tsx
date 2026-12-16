"use client";

import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Stack from "@mui/material/Stack";
import { styled, SxProps, Theme } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import { Route } from "next";
import { usePathname } from "next/navigation";
import { MouseEvent, useState } from "react";

import MenuDocs from "~/components/menu/MenuDocs";
import MenuGuides from "~/components/menu/MenuGuides";
import MenuProject from "~/components/menu/MenuProject";
import NextLink from "~/components/NextLink";
import SiteSearch from "~/components/site/SiteSearch";
import {
  docsLinks,
  GITHUB_LINK,
  guideTracks,
  PORTFOLIO_LINK,
  projectLinks,
} from "~/constants/links";
import branding from "~/styles/branding";

// override media queries injected by theme.mixins.toolbar
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  "@media all": {
    minHeight: 84,
    paddingLeft: 0,
    paddingRight: 0,
  },
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  [theme.breakpoints.down("md")]: {
    "@media all": { minHeight: 72 },
  },
  [theme.breakpoints.down("sm")]: {
    "@media all": { minHeight: 64 },
    paddingTop: theme.spacing(1.5),
    paddingBottom: theme.spacing(1.5),
  },
}));

/** Style of the navbar's menu buttons, highlighted when on one of their pages. */
const menuButtonSx = (active: boolean): SxProps<Theme> => ({
  color: "text.primary",
  py: 1.5,
  typography: "caption2",
  px: { md: 2.25, lg: 3 },
  ...(active && { color: "primary.main", fontWeight: 600 }),
});

/* --------------------------------- navbar --------------------------------- */

type MenuName = "docs" | "guides" | "project";

interface OpenMenu {
  name: MenuName;
  anchor: HTMLElement;
}

/** The search, theme switcher and project links, at the navbar's end. */
const buttons = [
  <SiteSearch key="search" />,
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
];

/**
 * The navbar of the pages outside the docs (the home page, the guides, the
 * contributing guide and the changelog): the brand, a "Docs" menu of every
 * library, a "Guides" menu of the guide tracks, a "Project" menu of the
 * project's links, and the search, theme and project buttons. Below `md`, the
 * menus move into a drawer.
 */
export default function SiteNavBar() {
  const [open, setOpen] = useState<boolean>(false);
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const currentPath = usePathname();
  const docsAnchor = menu?.name === "docs" ? menu.anchor : null;
  const guidesAnchor = menu?.name === "guides" ? menu.anchor : null;
  const projectAnchor = menu?.name === "project" ? menu.anchor : null;
  const closeMenu = () => setMenu(null);

  const menuButtonHandlers = (name: MenuName) => ({
    onClick: (event: MouseEvent<HTMLElement>) => {
      const anchor = event.currentTarget;
      setMenu((prev) => (prev?.name === name ? null : { name, anchor }));
    },
    onMouseEnter: (event: MouseEvent<HTMLElement>) => {
      const anchor = event.currentTarget;
      setMenu((prev) => (prev && prev.name !== name ? { name, anchor } : prev));
    },
  });

  return (
    <AppBar
      color="inherit"
      component="nav"
      elevation={0}
      position="static"
      sx={{ background: "transparent" }}
    >
      <StyledToolbar>
        <Container maxWidth={false}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <NextLink
              href={(branding.homeUrl ?? "/") as Route}
              style={{
                flex: 1,
                textDecoration: "none",
                color: "var(--mui-palette-primary)",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  gap: 1,
                  alignItems: "center",
                }}
              >
                {branding.logo}
                {branding.title}
              </Stack>
            </NextLink>
            <Card
              sx={{
                flexBasis: "auto",
                borderRadius: 10,
                display: { xs: "none", md: "block" },
                // Above the open menu's backdrop, so hovering the other button can switch menus.
                ...(menu && {
                  position: "relative",
                  zIndex: (theme) => theme.zIndex.modal + 1,
                }),
              }}
            >
              <Button
                aria-controls={docsAnchor ? "docs-menu" : undefined}
                aria-expanded={Boolean(docsAnchor)}
                aria-haspopup="menu"
                endIcon={<ExpandMoreIcon />}
                {...menuButtonHandlers("docs")}
                size="small"
                sx={menuButtonSx(currentPath.startsWith("/docs"))}
              >
                Docs
              </Button>
              <MenuDocs
                anchorEl={docsAnchor}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                id="docs-menu"
                onClose={closeMenu}
                transformOrigin={{
                  horizontal: "right",
                  vertical: "top",
                }}
              />
              <Button
                aria-controls={guidesAnchor ? "guides-menu" : undefined}
                aria-expanded={Boolean(guidesAnchor)}
                aria-haspopup="menu"
                endIcon={<ExpandMoreIcon />}
                {...menuButtonHandlers("guides")}
                size="small"
                sx={menuButtonSx(currentPath.startsWith("/guides"))}
              >
                Guides
              </Button>
              <MenuGuides
                anchorEl={guidesAnchor}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                id="guides-menu"
                onClose={closeMenu}
                transformOrigin={{ horizontal: "center", vertical: "top" }}
              />
              <Button
                aria-controls={projectAnchor ? "project-menu" : undefined}
                aria-expanded={Boolean(projectAnchor)}
                aria-haspopup="menu"
                endIcon={<ExpandMoreIcon />}
                {...menuButtonHandlers("project")}
                size="small"
                sx={menuButtonSx(
                  projectLinks.some((link) => link.href === currentPath)
                )}
              >
                Project
              </Button>
              <MenuProject
                anchorEl={projectAnchor}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                id="project-menu"
                onClose={closeMenu}
              />
            </Card>
            <Stack
              direction="row"
              sx={{
                gap: 1,
                flex: 1,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Stack
                direction="row"
                sx={{ gap: 1, display: { xs: "none", sm: "flex" } }}
              >
                {buttons}
              </Stack>
              <IconButton
                aria-controls="site-menu"
                aria-expanded={open}
                aria-label="Open menu"
                onClick={() => setOpen((prev) => !prev)}
                sx={{ display: { xs: "inline-flex", md: "none" } }}
              >
                {open ? (
                  <MenuOpenIcon sx={{ translate: "scaleX(-1)" }} />
                ) : (
                  <MenuIcon />
                )}
              </IconButton>
              <Drawer
                anchor="right"
                elevation={0}
                id="site-menu"
                onClose={() => setOpen(false)}
                open={open}
                slotProps={{
                  paper: {
                    "aria-label": "Site menu",
                    sx: {
                      minWidth: { xs: "100vw", sm: "300px" },
                    },
                  },
                }}
              >
                <Stack
                  sx={{
                    height: "100%",
                    p: 1,
                    pt: (theme) => theme.spacing(2),
                    pr: (theme) => theme.spacing(3),
                  }}
                >
                  <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
                    <IconButton
                      aria-label="Close menu"
                      onClick={() => setOpen(false)}
                    >
                      <MenuOpenIcon sx={{ translate: "scaleX(-1)" }} />
                    </IconButton>
                  </Stack>
                  <List sx={{ flex: 1 }}>
                    <ListSubheader sx={{ background: "transparent" }}>
                      Docs
                    </ListSubheader>
                    {docsLinks.map((library) => (
                      <ListItemButton
                        href={library.href}
                        key={library.id}
                        sx={{ py: 1.5, borderRadius: { xs: 0, sm: 4 } }}
                      >
                        <ListItemIcon sx={{ color: "primary.main" }}>
                          {library.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={library.title}
                          secondary={library.description}
                        />
                      </ListItemButton>
                    ))}
                    <ListSubheader sx={{ background: "transparent" }}>
                      Guides
                    </ListSubheader>
                    {guideTracks.map((track) => (
                      <ListItemButton
                        href={track.href}
                        key={track.id}
                        selected={currentPath.startsWith(track.href)}
                        sx={{ py: 1.5, borderRadius: { xs: 0, sm: 4 } }}
                      >
                        <ListItemIcon sx={{ color: "primary.main" }}>
                          {track.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={track.title}
                          secondary={track.description}
                        />
                      </ListItemButton>
                    ))}
                    <ListSubheader sx={{ background: "transparent" }}>
                      Project
                    </ListSubheader>
                    {projectLinks.map((link) => (
                      <ListItemButton
                        href={link.href}
                        key={link.title}
                        selected={currentPath === link.href}
                        sx={{ py: 1.5, borderRadius: { xs: 0, sm: 4 } }}
                        {...(link.href.startsWith("https://") && {
                          rel: "noopener noreferrer",
                          target: "_blank",
                        })}
                      >
                        <ListItemIcon sx={{ color: "text.secondary" }}>
                          {link.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={link.title}
                          secondary={link.description}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                  <Stack direction="row" sx={{ gap: 1 }}>
                    {buttons}
                  </Stack>
                </Stack>
              </Drawer>
            </Stack>
          </Stack>
        </Container>
      </StyledToolbar>
    </AppBar>
  );
}
