"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack, { StackProps } from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import Image from "next/image";
import { ReactNode } from "react";

import Wave from "~/components/Wave";

interface TechLabel {
  label: string;
  alt: string;
  src: string;
  href: string;
}

interface HeroProps extends StackProps {
  chip: ReactNode;
  headLine: string;
  captionLine: string;
  button?: ReactNode;
  techLabels: TechLabel[];
}

export default function Hero({
  chip,
  headLine,
  captionLine,
  button,
  techLabels,
  ...stackProps
}: HeroProps) {
  const theme = useTheme();
  return (
    <Stack
      spacing={2}
      sx={{ alignItems: "center", ...stackProps.sx }}
      {...stackProps}
    >
      <motion.div
        animate={{
          boxShadow: [
            `0 0 0px rgba(${theme.vars?.palette.primary.darkChannel} / 0)`,
            `0 0 20px rgba(${theme.vars?.palette.primary.mainChannel} / 0.8)`,
            `0 0 0px rgba(${theme.vars?.palette.primary.darkChannel} / 0)`,
          ],
          borderRadius: "74px",
        }}
        initial={{ opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.6, delay: 0.8, ease: "linear" }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, scale: [0.6, 1.15, 0.95, 1] }}
      >
        <Chip
          label={chip}
          slotProps={{
            label: {
              sx: {
                p: 0.5,
                pl: 1.5,
              },
            },
          }}
          sx={{ height: "unset", borderRadius: "1000px" }}
          variant="outlined"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "linear" }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, scale: 1 }}
      >
        <Typography align="center" sx={{ maxWidth: 800 }} variant="h1">
          {headLine}
        </Typography>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: [0.215, 0.61, 0.355, 1],
        }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <Box sx={{ pt: 0.5, pb: 0.75 }}>
          <Wave />
        </Box>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{
          duration: 1,
          delay: 0.3,
          ease: [0.215, 0.61, 0.355, 1],
        }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <Typography
          align="center"
          sx={{ color: "text.secondary", maxWidth: 650 }}
          variant="h6"
        >
          {captionLine}
        </Typography>
      </motion.div>
      <Stack
        direction="row"
        sx={{ spacing: 1, flexWrap: "wrap", justifyContent: "center" }}
      >
        {techLabels.map((item, index) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            key={index}
            transition={{
              duration: 0.9,
              delay: index * 0.08,
              ease: "linear",
            }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <Link
              href={item.href}
              sx={{
                textDecoration: "none",
                color: "unset",
              }}
            >
              <Chip
                icon={
                  <Image
                    alt={item.alt}
                    height={16}
                    src={item.src}
                    style={{
                      marginRight: 1,
                    }}
                    width={16}
                  />
                }
                label={item.label}
                onClick={() => {
                  // Done to render an onHover animation
                  console.log(`Navigating to ${item.href}`);
                }}
                slotProps={{
                  label: {
                    sx: { py: 0.75, px: 1, typography: "caption2" },
                  },
                }}
                sx={{ height: 32, px: 1 }}
                variant="filled"
              />
            </Link>
          </motion.div>
        ))}
      </Stack>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        whileHover={{ scale: 1.06 }}
      >
        {button}
      </motion.div>
    </Stack>
  );
}
