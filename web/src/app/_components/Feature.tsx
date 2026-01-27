"use client";

import Grid, { GridProps } from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import { motion } from "motion/react";
import { ReactNode } from "react";
import Card from "@mui/material/Card";
import { svgIconClasses } from "@mui/material/SvgIcon";
import FormExample from "./FormExample";
import PlateButton from "@forest-ui/components/PlateButton";
import GitHubIcon from "@mui/icons-material/GitHub";

interface FeatureItem {
  title: string;
  caption: string;
  icon?: ReactNode;
}

interface FeatureProps {
  heading: string;
  caption?: string;
  features?: FeatureItem[];
  actionBtn?: ReactNode;
  secondaryBtn?: ReactNode;
}

export default function Feature({
  heading,
  caption,
  features,
  actionBtn,
  secondaryBtn,
}: FeatureProps) {
  const featureSize = {
    xs: 12,
    sm: 6,
    md: 4,
  } satisfies GridProps["size"];

  return (
    <Stack sx={{ gap: { xs: 3, sm: 4, md: 5 } }}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 0.3,
        }}
      >
        <Stack
          sx={{
            gap: { xs: 1, sm: 1.5 },
            maxWidth: { md: 500 },
          }}
        >
          <Typography variant="h2">{heading}</Typography>
          {caption && (
            <Typography
              component="p"
              variant="h6"
              sx={{ color: "text.secondary" }}
            >
              {caption}
            </Typography>
          )}
        </Stack>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 0.4,
        }}
      >
        <Box sx={{ position: "relative", overflow: "visible" }}>
          <FormExample
            sx={{
              width: "300px",
              position: "absolute",
              top: -300,
              right: 80,
              display: { xs: "none", md: "block" },
              transform: "rotate(-10deg)",
            }}
          />
          <PlateButton
            color="primary"
            seed={0.35}
            startIcon={<GitHubIcon />}
            sx={{
              width: "220px",
              position: "absolute",
              top: -120,
              right: 30,
              display: { xs: "none", md: "block" },
              transform: "rotate(15deg)",
              boxShadow: "-15px 15px 25px 0px #000000",
              "&:hover": {
                boxShadow: "-5px 5px 25px 0px #000000",
              },
            }}
          >
            GitHub
          </PlateButton>
          <Grid
            container
            spacing={1}
            sx={{
              position: "relative",
              bgcolor: "background.default",
              zIndex: 1,
            }}
            alignItems="stretch"
          >
            {features &&
              features.map((item, index) => (
                <Grid key={index} size={featureSize}>
                  <Card sx={{ height: "100%" }}>
                    <Stack
                      sx={{
                        gap: { xs: 3, sm: 4 },
                        height: 1,
                        py: { xs: 1.5, sm: 3, md: 4 },
                        px: { xs: 0, sm: 3, md: 4 },

                        [`& .${svgIconClasses.root}`]: {
                          boxSizing: "content-box",
                          border: "1px solid var(--mui-palette-divider)",
                          background:
                            "rgba(var(--mui-palette-primary-darkChannel) / 0.2)",
                          p: 1,
                          borderRadius: "15px",
                          boxShadow:
                            "50px 50px 150px 50px rgba(var(--mui-palette-primary-darkChannel) / 0.5)",
                        },
                      }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: index * 0.1 }}
                      >
                        {item.icon}
                      </motion.div>
                      <Stack sx={{ gap: { xs: 0.5, md: 1 } }}>
                        <motion.div
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                          {item.title && (
                            <Typography variant="h4">{item.title}</Typography>
                          )}
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.3 }}
                        >
                          {item.caption && (
                            <Typography sx={{ color: "text.secondary" }}>
                              {item.caption}
                            </Typography>
                          )}
                        </motion.div>
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              ))}
          </Grid>
        </Box>
      </motion.div>
      <Stack sx={{ alignItems: "center", gap: 3 }}>
        <Typography
          variant="h6"
          sx={{
            color: "text.secondary",
            maxWidth: { xs: "75%", sm: "45%" },
            textAlign: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.4,
            }}
          >
            {caption}
          </motion.div>
        </Typography>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: 0.5,
          }}
        >
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "center", gap: 1.5 }}
          >
            {secondaryBtn && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                whileHover={{ scale: 1.06 }}
              >
                {secondaryBtn}
              </motion.div>
            )}
            {actionBtn && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                whileHover={{ scale: 1.06 }}
              >
                {actionBtn}
              </motion.div>
            )}
          </Stack>
        </motion.div>
      </Stack>
    </Stack>
  );
}
