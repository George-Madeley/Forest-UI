"use client";

import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Box from "@mui/material/Box";
import Button, { buttonClasses, ButtonProps } from "@mui/material/Button";
import Card, { cardClasses } from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Tab, { TabProps } from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import { ReactNode, useState } from "react";

interface Topic {
  icon: TabProps["icon"];
  title: string;
  subtitle: string;
  description: string;
  image: string;
  labels: ButtonProps[];
  button: ReactNode;
}

interface CoursesProps {
  heading: string;
  caption?: string;
  topics: Topic[];
}

export default function Courses({ heading, caption, topics }: CoursesProps) {
  const boxPadding = { xs: 3, md: 5 };

  const [value, setValue] = useState("1");

  // Handle tab change
  const handleChange = (_: unknown, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Stack
      gap={{ xs: 3, sm: 4 }}
      sx={{
        [`& .${cardClasses.root}`]: {
          borderRadius: "1.5rem",
        },
      }}
    >
      <Stack
        alignItems="center"
        gap={{ xs: 1, sm: 1.5 }}
        sx={{
          maxWidth: { sm: 470, md: 615 },
          mx: "auto",
        }}
        textAlign="center"
      >
        <Typography variant="h2">{heading}</Typography>
        {caption && (
          <Typography color="text.secondary" component="p" variant="h6">
            {caption}
          </Typography>
        )}
      </Stack>
      <Stack alignItems="center" gap={1.5}>
        <TabContext value={value}>
          <Card sx={{ width: { xs: 1, sm: "unset" } }}>
            <Box sx={{ p: 0.25 }}>
              <TabList
                onChange={handleChange}
                slotProps={{ indicator: { sx: { display: "none" } } }}
                sx={{ minHeight: "unset", p: 0.25 }}
                variant="scrollable"
              >
                {topics.map((item, index) => (
                  <Tab
                    disableFocusRipple
                    icon={item.icon}
                    iconPosition="start"
                    key={index}
                    label={item.title}
                    sx={{
                      minHeight: 44,
                      minWidth: { xs: 112, md: 160, sm: 156 },
                      "& svg ": { mr: 1 },
                    }}
                    tabIndex={0}
                    value={String(index + 1)}
                  />
                ))}
              </TabList>
            </Box>
          </Card>
          {topics.map((item, index) => (
            <TabPanel
              key={index}
              sx={{ p: 0, width: 1 }}
              value={String(index + 1)}
            >
              <Grid container spacing={1.5}>
                <Grid
                  size={{ xs: 12, md: 5 }}
                  sx={{ aspectRatio: { xs: 1, sm: 2 / 1, md: "unset" } }}
                >
                  <Card sx={{ width: "100%", height: "100%" }}>
                    <motion.div
                      initial={{ opacity: 0, x: 100, y: 100 }}
                      style={{ height: "100%" }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      viewport={{ once: true }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                    >
                      <Stack
                        alignItems="center"
                        sx={{
                          height: "100% ",
                        }}
                      >
                        <CardMedia
                          image={item.image}
                          sx={{
                            height: 1,
                            aspectRatio: 1,
                            objectPosition: "center",
                            objectFit: "contain",
                          }}
                        />
                      </Stack>
                    </motion.div>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex" }}>
                  <Card sx={{ width: "100%" }}>
                    <Stack
                      gap={5}
                      justifyContent="space-between"
                      sx={{
                        height: {
                          sm: "calc(100% - 98px)",
                          md: "calc(100%  - 114px)",
                        },
                        pt: boxPadding,
                        px: boxPadding,
                      }}
                    >
                      <motion.div
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        initial={{ opacity: 0, x: -30 }}
                        key={index}
                        transition={{
                          duration: 0.2,
                          ease: "linear",
                          delay: index * 0.1,
                        }}
                      >
                        <Stack direction="row" sx={{ gap: 1 }}>
                          {item.icon}
                          <Typography
                            color="text.secondary"
                            variant="subtitle2"
                          >
                            {item.title}
                          </Typography>
                        </Stack>
                      </motion.div>
                      <Stack gap={{ xs: 2, md: 3 }} sx={{ pb: boxPadding }}>
                        <Stack gap={0.5}>
                          <Typography variant="h4">{item.subtitle}</Typography>
                          {item.description && (
                            <Typography sx={{ color: "text.secondary" }}>
                              {item.description}
                            </Typography>
                          )}
                        </Stack>
                        {item.labels && (
                          <Grid container spacing={{ xs: 0.75, md: 1 }}>
                            {item.labels.map((label, index) => (
                              <Grid key={index} size={{ xs: 12, md: 6 }}>
                                <motion.div
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -30 }}
                                  initial={{ opacity: 0, x: -30 }}
                                  key={index}
                                  transition={{
                                    duration: 0.2,
                                    ease: "linear",
                                    delay: index * 0.1,
                                  }}
                                >
                                  <Button
                                    {...label}
                                    color="inherit"
                                    sx={{
                                      ...label?.sx,
                                      [`& .${buttonClasses.icon}`]: {
                                        width: { xs: 16, md: 24 },
                                        height: { xs: 16, md: 24 },
                                      },
                                    }}
                                    variant="text"
                                  />
                                </motion.div>
                              </Grid>
                            ))}
                          </Grid>
                        )}
                      </Stack>
                    </Stack>
                    <Stack
                      direction="row"
                      sx={{
                        alignItems: "flex-start",
                        gap: 1.5,
                        p: { xs: 2, sm: 3, md: 4 },
                        [`& .${buttonClasses.root}`]: {
                          boxShadow:
                            "50px -25px 250px 50px rgba(var(--mui-palette-primary-darkChannel) / 0.5)",
                        },
                      }}
                    >
                      <motion.div
                        animate={{ opacity: 1, y: 0 }}
                        initial={{ opacity: 0, y: 30 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        whileHover={{ scale: 1.06 }}
                      >
                        {item.button}
                      </motion.div>
                    </Stack>
                  </Card>
                </Grid>
              </Grid>
            </TabPanel>
          ))}
        </TabContext>
      </Stack>
    </Stack>
  );
}
