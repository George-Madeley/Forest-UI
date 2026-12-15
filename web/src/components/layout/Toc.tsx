"use client";

import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { MouseEvent, useEffect, useRef } from "react";

import useToc from "~/hooks/useToc";

/**
 * Whether a click should be left to the browser, e.g. to open a new tab.
 *
 * @param event - The click.
 * @returns True for modified or non-primary clicks.
 */
export function isModifiedClick(event: MouseEvent): boolean {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export default function Toc() {
  const { headings, activeId, ready, scrollToHeading } = useToc();
  const listRef = useRef<HTMLUListElement>(null);

  // Keep the active item in view inside a long table of contents, without
  // scrolling the page as `scrollIntoView` would.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !item) return;
    const top = item.offsetTop - list.offsetTop;
    if (top < list.scrollTop + 40) {
      list.scrollTop = top - 40;
    } else if (top + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = top + item.offsetHeight - list.clientHeight;
    }
  }, [activeId]);

  if (ready && !headings.length) return null;

  return (
    <List
      aria-label="Table of contents"
      component="nav"
      dense
      ref={listRef}
      subheader={
        <ListSubheader
          sx={{
            fontSize: "12px",
            fontWeight: 700,
            height: "40px",
            lineHeight: "48px",
            color: (theme) => theme.vars?.palette.text.primary,
          }}
        >
          Table of contents
        </ListSubheader>
      }
      sx={{
        width: 250,
        bgcolor: "background.paper",
        overflowY: "auto",
        pb: 2,
      }}
    >
      {ready ? (
        headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <ListItemButton
              aria-current={active ? "location" : undefined}
              component="a"
              href={`#${heading.id}`}
              key={heading.id}
              onClick={(event: MouseEvent) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                scrollToHeading(heading.id);
              }}
              selected={active}
              sx={{
                mx: 1,
                py: 0.25,
                borderRadius: (theme) => theme.vars?.shape.borderRadius,
                borderLeft: 2,
                borderColor: active ? "primary.main" : "divider",
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                transition: (theme) =>
                  theme.transitions.create([
                    "border-color",
                    "background-color",
                  ]),
              }}
            >
              <ListItemText
                slotProps={{
                  primary: {
                    color: active ? "primary" : "textSecondary",
                    sx: { fontWeight: active ? 600 : undefined },
                  },
                }}
                sx={{ ml: (theme) => theme.spacing(heading.level) }}
              >
                {heading.title}
              </ListItemText>
            </ListItemButton>
          );
        })
      ) : (
        <Stack spacing={1} sx={{ px: 1 }}>
          {Array(3)
            .fill(0)
            .map((_, index) => (
              <Skeleton
                key={index}
                sx={{ width: "100%" }}
                variant="rectangular"
              />
            ))}
        </Stack>
      )}
    </List>
  );
}
