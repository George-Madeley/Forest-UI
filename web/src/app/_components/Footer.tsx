"use client";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Grid, { GridProps } from "@mui/material/Grid";
import Link from "@mui/material/Link";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Branding, NavigationPageItem } from "@toolpad/core/AppProvider";
import { motion } from "framer-motion";
import NextLink from "next/link";
import { Fragment, ReactNode } from "react";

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
      transition={{
        duration: 0.5,
        delay: 0.4,
      }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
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
            rel="noopener noreferrer"
            role="contentinfo"
            sx={{ spacing: { xs: 3, sm: 4, md: 5 } }}
          >
            <Grid
              container
              spacing={{ xs: 4, sm: 2, md: 3 }}
              sx={{
                justifyContent: "space-between",
                py: { xs: 2, sm: 1.5 },
                px: { xs: 2, sm: 3 },
              }}
            >
              <Grid size={{ xs: 12, sm: 4 }}>
                <Stack
                  direction={{ sm: "row", md: "column" }}
                  spacing={1}
                  sx={{ height: 1, justifyContent: "space-between" }}
                >
                  <Stack
                    sx={{
                      alignItems: "flex-start",
                      spacing: { xs: 1.5, sm: 3 },
                    }}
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
                        direction="row"
                        spacing={1}
                        sx={{
                          textDecoration: "none",
                          color: "primary.main",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {branding.logo}
                        <Typography variant="h5">{branding.title}</Typography>
                      </Stack>
                    </NextLink>
                    <Typography
                      sx={{ maxWidth: { sm: 280 }, mb: { xs: -1, sm: -2.5 } }}
                      variant="h6"
                    >
                      v{process.env.NEXT_PUBLIC_APP_VERSION || "0.0.0"}
                    </Typography>
                    <Typography sx={{ maxWidth: { sm: 280 } }} variant="body2">
                      Explore the what {branding.title} offers.
                    </Typography>
                  </Stack>
                  <Stack sx={{ spacing: { xs: 2, sm: 2.5, md: 3 } }}>
                    {links &&
                      links.map((item, index) => (
                        <Stack
                          direction="row"
                          key={index}
                          sx={{ spacing: 1, alignItems: "center" }}
                        >
                          {item.icon}
                          <Link
                            aria-label="Useful Links"
                            color="text.secondary"
                            href={item.segment}
                            rel="noopener noreferrer"
                            target="_blank"
                            variant="body2"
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
                  flexItem
                  orientation="vertical"
                  sx={{ display: { xs: "none", sm: "flex" } }}
                />
              )}
              {menus &&
                menus.map((menu, index) => (
                  <Fragment key={index}>
                    {index !== 0 && (
                      <Divider
                        flexItem
                        orientation="vertical"
                        sx={{
                          display: { xs: "none", sm: "flex" },
                        }}
                      />
                    )}
                    <Grid size="auto">
                      <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
                        <Typography variant="h6">{menu.title}</Typography>
                        <MenuList>
                          {menu?.links &&
                            menu?.links.map((link, i) => {
                              console.log(link.segment);
                              return (
                                <Link
                                  color="inherit"
                                  href={`/${link.segment ?? ""}`}
                                  key={i}
                                  underline="none"
                                >
                                  <MenuItem
                                    aria-label={link.title}
                                    disableRipple
                                    sx={{
                                      typography: "caption2",
                                      fontWeight: 400,
                                      borderRadius: (theme) =>
                                        theme.vars?.shape.borderRadius,
                                    }}
                                    tabIndex={0}
                                  >
                                    {link.title}
                                  </MenuItem>
                                </Link>
                              );
                            })}
                        </MenuList>
                      </Stack>
                    </Grid>
                  </Fragment>
                ))}
            </Grid>
            <Card sx={{ borderRadius: { xs: 6, sm: 8 } }}>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "flex-end",
                  spacing: 1.5,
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
