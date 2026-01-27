"use client";

import NextLink from "next/link";

import Grid, { GridProps } from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { motion } from "framer-motion";
import { Branding, NavigationPageItem } from "@toolpad/core/AppProvider";
import { Fragment, ReactNode } from "react";
import Card from "@mui/material/Card";
import MenuList from "@mui/material/MenuList";
import MenuItem from "@mui/material/MenuItem";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";

interface Menu {
  gridProps?: GridProps;
  title: string;
  links: NavigationPageItem[];
}

interface FooterProps {
  branding: Branding;
  actions?: ReactNode[];
  links?: NavigationPageItem[];
  menus?: Menu[];
}

export default function Footer({
  actions,
  branding,
  links,
  menus,
}: FooterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: 0.4,
      }}
    >
      <Card
        sx={{
          backgroundImage: "none",
          borderRadius: { xs: 6, sm: 8 },
          mb: { xs: 2, sm: 3 },
        }}
      >
        <CardContent>
          <Stack
            role="contentinfo"
            rel="noopener noreferrer"
            sx={{ gap: { xs: 3, sm: 4, md: 5 } }}
          >
            <Grid
              container
              spacing={{ xs: 4, sm: 2, md: 3 }}
              justifyContent="space-between"
              sx={{
                py: { xs: 2, sm: 1.5 },
                px: { xs: 2, sm: 3 },
              }}
            >
              <Grid size={{ xs: 12, sm: 4 }}>
                <Stack
                  direction={{ sm: "row", md: "column" }}
                  gap={1}
                  justifyContent="space-between"
                  sx={{ height: 1 }}
                >
                  <Stack
                    sx={{ alignItems: "flex-start", gap: { xs: 1.5, sm: 3 } }}
                  >
                    <NextLink
                      href="/"
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                        fontWeight: 700,
                      }}
                    >
                      <Stack
                        justifyContent="center"
                        alignItems="center"
                        direction="row"
                        gap={1}
                        sx={{ textDecoration: "none", color: "primary.main" }}
                      >
                        {branding.logo}
                        <Typography variant="h5">{branding.title}</Typography>
                      </Stack>
                    </NextLink>
                    <Typography
                      variant="h6"
                      sx={{ maxWidth: { sm: 280 }, mb: { xs: -1, sm: -2.5 } }}
                    >
                      {process.env.NEXT_PUBLIC_VERSION ?? "0.0.0"}
                    </Typography>
                    <Typography variant="body2" sx={{ maxWidth: { sm: 280 } }}>
                      Explore the what {branding.title} offers.
                    </Typography>
                  </Stack>
                  <Stack sx={{ gap: { xs: 2, sm: 2.5, md: 3 } }}>
                    {links &&
                      links.map((item, index) => (
                        <Stack
                          direction="row"
                          sx={{ gap: 1, alignItems: "center" }}
                          key={index}
                        >
                          {item.icon}
                          <Link
                            variant="body2"
                            color="text.secondary"
                            href={item.segment}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Useful Links"
                          >
                            {item.title}
                          </Link>
                        </Stack>
                      ))}
                  </Stack>
                </Stack>
              </Grid>
              {menus && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ display: { xs: "none", sm: "flex" } }}
                />
              )}
              {menus &&
                menus.map((menu, index) => (
                  <Fragment key={index}>
                    <Grid size="auto">
                      <Stack alignItems="flex-start" gap={1}>
                        <Typography variant="h6">{menu.title}</Typography>
                        <MenuList>
                          {menu?.links &&
                            menu?.links.map((link, i) => (
                              <MenuItem
                                key={i}
                                disableRipple
                                sx={{
                                  typography: "caption2",
                                  fontWeight: 400,
                                  borderRadius: (theme) =>
                                    theme.vars?.shape.borderRadius,
                                }}
                                href={link.segment ?? "/"}
                                tabIndex={0}
                                aria-label={link.title}
                              >
                                {link.title}
                              </MenuItem>
                            ))}
                        </MenuList>
                      </Stack>
                    </Grid>
                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{
                        display: { xs: "none", sm: "flex" },
                        visibility:
                          index < menus.length - 1 ? "visible" : "hidden",
                      }}
                    />
                  </Fragment>
                ))}
            </Grid>
            <Card sx={{ borderRadius: { xs: 6, sm: 8 } }}>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 1.5,
                  py: { xs: 2, sm: 1.5 },
                  px: { xs: 2, sm: 3 },
                }}
              >
                {actions}
              </Stack>
            </Card>
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );
}
