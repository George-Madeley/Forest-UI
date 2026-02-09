"use client";

import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { Heading } from "~/contexts/tocContext";
import useToc from "~/hooks/useToc";

export default function Toc() {
  const { headings } = useToc();
  const [activeId, setActiveId] = useState<string>(headings.at(0)?.id ?? "");

  const sortedHeadings = useMemo((): Required<Heading>[] => {
    const result: Required<Heading>[] = [];
    const cache = new Map<number, Required<Heading>[]>();
    let currentLevel = 0;
    let highestLevel = 0;
    for (const heading of headings) {
      highestLevel = Math.max(highestLevel, heading.level);
      if (currentLevel <= heading.level) {
        if (cache.has(heading.level)) {
          cache.set(heading.level, [
            ...(cache.get(heading.level) ?? []),
            heading,
          ]);
        } else {
          cache.set(heading.level, [heading]);
        }
      } else {
        const temp = [heading];
        for (let level = heading.level + 1; level <= highestLevel; level++) {
          temp.push(...(cache.get(level) ?? []));
          cache.set(level, []);
        }
        if (cache.has(heading.level)) {
          cache.set(heading.level, [
            ...(cache.get(heading.level) ?? []),
            ...temp,
          ]);
        } else {
          cache.set(heading.level, temp);
        }
      }
      currentLevel = heading.level;
    }
    for (let level = 0; level <= highestLevel; level++) {
      result.push(...(cache.get(level) ?? []));
    }
    return result;
  }, [headings]);

  useEffect(() => {
    if (sortedHeadings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        // Adjust these values based on your header height and preference
        rootMargin: "-80px 0px -80% 0px",
        threshold: 0,
      }
    );

    // Observe all heading elements
    sortedHeadings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup
    return () => {
      sortedHeadings.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [sortedHeadings]);

  return (
    <List
      component="aside"
      dense
      subheader={
        <Typography sx={{ pl: 1 }} variant="caption">
          Table of contents
        </Typography>
      }
      sx={{
        width: 250,
        bgcolor: "background.paper",
        overflowY: "auto",
      }}
    >
      {sortedHeadings.map((heading) => (
        <ListItemButton
          key={heading.id}
          onClick={() => setActiveId(heading.id)}
          selected={heading.id === activeId}
          sx={{
            pr: 1,
            pl: 2,
            "&.Mui-selected": {
              "&::before": {
                content: "''",
                position: "relative",
                right: "16px",
                width: "3px",
                height: "25px",
                borderRadius: "0 100px 100px 0",
                backgroundColor: (theme) => theme.vars?.palette.primary.main,
              },
            },
          }}
        >
          <Link
            href={`#${heading.id}`}
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            <ListItemText
              sx={{
                ml: (theme) => theme.spacing(heading.level),
              }}
            >
              {heading.title}
            </ListItemText>
          </Link>
        </ListItemButton>
      ))}
    </List>
  );
}
