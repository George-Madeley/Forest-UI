"use client";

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
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import { Branding, NavigationPageItem } from "@toolpad/core/AppProvider";
import { Route } from "next";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";

export const navbar10Height = { xs: 64, sm: 72, md: 84 };

// override media queries injected by theme.mixins.toolbar
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  "@media all": {
    minHeight: navbar10Height.md,
    paddingLeft: 0,
    paddingRight: 0,
  },
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  [theme.breakpoints.down("md")]: {
    "@media all": { minHeight: navbar10Height.sm },
  },
  [theme.breakpoints.down("sm")]: {
    "@media all": { minHeight: navbar10Height.xs },
    paddingTop: theme.spacing(1.5),
    paddingBottom: theme.spacing(1.5),
  },
}));

/* --------------------------------- navbar --------------------------------- */

interface NavBarProps {
  branding?: Branding;
  items: NavigationPageItem[];
  buttons: ReactNode[];
}

export default function Navbar(props: NavBarProps) {
  const [open, setOpen] = useState<boolean>(false);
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
                spacing={1}
                sx={{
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
                {props.items.map((item, index) => (
                  <Button
                    component={NextLink}
                    href={item.segment ?? "/"}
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
                        spacing: 0.75,
                      }),
                      ...(item.segment &&
                        currentPath === item.segment && {
                          color: "primary.main",
                          fontWeight: 600,
                        }),
                    }}
                  >
                    {item.title}
                    {item?.icon}
                  </Button>
                ))}
              </Card>
            )}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                flex: 1,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ display: { xs: "none", sm: "flex" } }}
              >
                {props.buttons}
              </Stack>
              <IconButton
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
                open={open}
                slotProps={{
                  paper: {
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
                    <IconButton onClick={() => setOpen((prev) => !prev)}>
                      <MenuOpenIcon sx={{ translate: "scaleX(-1)" }} />
                    </IconButton>
                  </Stack>
                  <List sx={{ flex: 1 }}>
                    {props.items.map((item, index) => (
                      <ListItemButton
                        href={item.segment ?? "/"}
                        key={index}
                        selected={currentPath === item.segment}
                        sx={{ py: 1.5, borderRadius: { xs: 0, sm: 4 } }}
                      >
                        <ListItemText primary={item.title} />
                      </ListItemButton>
                    ))}
                  </List>
                  <Stack direction="row" spacing={1}>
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
