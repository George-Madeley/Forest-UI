"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack, { StackProps } from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import type { Route } from "next";
import Image from "next/image";
import { ReactNode, useSyncExternalStore } from "react";

import NextLink from "~/components/NextLink";
import Wave from "~/components/Wave";

/**
 * A fact about the libraries, shown in the tag above the headline.
 */
export interface HeroFact {
  /**
   * Highlighted part, e.g. a count.
   */
  value: string;
  label: string;
  /**
   * Page that backs the fact up.
   */
  href: Route;
}

/**
 * Fixed per page load, so a refresh picks a new fact but re-renders don't.
 */
const factSeed = Math.random();

/**
 * The seed never changes, so there is nothing to subscribe to.
 *
 * @returns A no-op unsubscribe.
 */
function subscribeToNothing(): () => void {
  return () => {};
}

/**
 * Pill linking to one of `facts`, picked at random per page load. The server
 * and hydration render the first fact; the random one replaces it after.
 *
 * @param props - The facts to pick from.
 * @param props.facts - The facts to pick from.
 * @returns The tag.
 */
function HeroTag({ facts }: { facts: HeroFact[] }) {
  const fact =
    facts[
      useSyncExternalStore(
        subscribeToNothing,
        () => Math.floor(factSeed * facts.length),
        () => 0
      )
    ];

  return (
    <Box
      component={NextLink}
      href={fact.href}
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        py: 0.75,
        pl: 1.25,
        pr: 1.5,
        borderRadius: 999,
        border: 1,
        borderColor: `rgba(${theme.vars?.palette.primary.mainChannel} / 0.35)`,
        bgcolor: `rgba(${theme.vars?.palette.primary.mainChannel} / 0.06)`,
        backdropFilter: "blur(6px)",
        color: "primary.main",
        typography: "body2",
        textDecoration: "none",
        transition: theme.transitions.create([
          "border-color",
          "background-color",
        ]),
        "&:hover": {
          borderColor: "primary.main",
          bgcolor: `rgba(${theme.vars?.palette.primary.mainChannel} / 0.12)`,
        },
        "&:hover .HeroTag-arrow": { transform: "translateX(3px)" },
        "&:focus-visible": {
          outline: `2px solid ${theme.vars?.palette.primary.main}`,
          outlineOffset: 2,
        },
      })}
    >
      <AutoAwesomeIcon color="primary" sx={{ fontSize: 18 }} />
      <span>
        <strong>{fact.value}</strong> {fact.label}
      </span>
      <ArrowForwardIcon
        className="HeroTag-arrow"
        sx={(theme) => ({
          fontSize: 16,
          color: "primary.main",
          transition: theme.transitions.create("transform"),
        })}
      />
    </Box>
  );
}

interface TechLabel {
  label: string;
  src: string;
  href: string;
}

interface HeroProps extends StackProps {
  /**
   * Facts for the tag above the headline, one picked per page load.
   */
  facts: HeroFact[];
  headLine: string;
  captionLine: string;
  button?: ReactNode;
  techLabels: TechLabel[];
}

export default function Hero({
  facts,
  headLine,
  captionLine,
  button,
  techLabels,
  ...stackProps
}: HeroProps) {
  const theme = useTheme();

  return (
    <Stack
      {...stackProps}
      sx={{ gap: 2, alignItems: "center", ...stackProps.sx }}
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
        <HeroTag facts={facts} />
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
        sx={{ gap: 1, flexWrap: "wrap", justifyContent: "center" }}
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
            <Chip
              clickable
              component="a"
              href={item.href}
              icon={
                <Image
                  alt=""
                  height={16}
                  src={item.src}
                  style={{ marginRight: 1 }}
                  width={16}
                />
              }
              label={item.label}
              rel="noopener noreferrer"
              slotProps={{
                label: {
                  sx: { py: 0.75, px: 1, typography: "caption2" },
                },
              }}
              sx={{ height: 32, px: 1 }}
              target="_blank"
              variant="filled"
            />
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
