"use client";

import { Branding } from "@forest/ui/components/DashboardLayout";
import { NavigationPageItem } from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import { Route } from "next";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";

import LibraryMenu from "~/components/layout/LibraryMenu";
import NextLink from "~/components/NextLink";
import { docsLibraries } from "~/constants/libraries";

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

/* --------------------------------- navbar --------------------------------- */

interface NavBarProps {
  branding?: Branding;
  items: NavigationPageItem[];
  buttons: ReactNode[];
  /**
   * Whether to start the links with a "Docs" menu of every library.
   */
  docsMenu?: boolean;
}

export default function Navbar(props: NavBarProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [docsAnchor, setDocsAnchor] = useState<HTMLElement | null>(null);
  const currentPath = usePathname();

  return (
    <AppBar
      color="inherit"
      component="nav"
      elevation={0}
      position="static"
      sx={{ background: "transparent" }}
    >
      <StyledToolbar>
        <Container>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <NextLink
              href={(props.branding?.homeUrl ?? "/") as Route}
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
                {props.branding?.logo}
                {props.branding?.title}
              </Stack>
            </NextLink>
            {props.items && (
              <Card
                sx={{
                  flexBasis: "auto",
                  borderRadius: 10,
                  display: { xs: "none", md: "block" },
                }}
              >
                {props.docsMenu && (
                  <>
                    <Button
                      aria-controls={docsAnchor ? "docs-menu" : undefined}
                      aria-expanded={Boolean(docsAnchor)}
                      aria-haspopup="menu"
                      endIcon={<ExpandMoreIcon />}
                      onClick={(event) => setDocsAnchor(event.currentTarget)}
                      size="small"
                      sx={{
                        color: "text.primary",
                        py: 1.5,
                        typography: "caption2",
                        pl: { md: 2.25, lg: 3 },
                        pr: { md: 2.25, lg: 3 },
                        ...(currentPath.startsWith("/docs") && {
                          color: "primary.main",
                          fontWeight: 600,
                        }),
                      }}
                    >
                      Docs
                    </Button>
                    <LibraryMenu
                      anchorEl={docsAnchor}
                      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                      id="docs-menu"
                      onClose={() => setDocsAnchor(null)}
                    />
                  </>
                )}
                {props.items.map((item, index) => (
                  <Button
                    component={NextLink}
                    href={item.href}
                    key={index}
                    size="small"
                    sx={{
                      color: "text.primary",
                      py: 1.5,
                      typography: "caption2",
                      pl: { md: 2.25, lg: 3 },
                      pr: { md: 2.25, lg: 3 },
                      ...(item.icon && {
                        justifyContent: "center",
                        gap: 0.75,
                      }),
                      ...(currentPath === item.href && {
                        color: "primary.main",
                        fontWeight: 600,
                      }),
                    }}
                  >
                    {getItemTitle(item)}
                    {item?.icon}
                  </Button>
                ))}
              </Card>
            )}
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
                {props.buttons}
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
                    {props.docsMenu && (
                      <>
                        <ListSubheader sx={{ background: "transparent" }}>
                          Docs
                        </ListSubheader>
                        {docsLibraries.map((library) => (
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
                          Links
                        </ListSubheader>
                      </>
                    )}
                    {props.items.map((item, index) => (
                      <ListItemButton
                        href={item.href}
                        key={index}
                        selected={currentPath === item.href}
                        sx={{ py: 1.5, borderRadius: { xs: 0, sm: 4 } }}
                      >
                        <ListItemText primary={getItemTitle(item)} />
                      </ListItemButton>
                    ))}
                  </List>
                  <Stack direction="row" sx={{ gap: 1 }}>
                    {props.buttons}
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
