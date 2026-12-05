"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Box from "@mui/material/Box";
import type { Route } from "next";
import { useSyncExternalStore } from "react";

import NextLink from "~/components/NextLink";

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
export default function HeroTagChip({ facts }: { facts: HeroFact[] }) {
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
