"use client";

import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

import useToc from "~/hooks/useToc";

export default function Toc() {
  const { headings, visible } = useToc();
  const currentId = headings.find((heading) =>
    visible?.some((entry) => entry.target.id === heading.id)
  )?.id;

  return (
    <List
      aria-label="Table of contents"
      component="nav"
      dense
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
      }}
    >
      {headings.length ? (
        headings.map((heading) => (
          <ListItemButton
            aria-current={heading.id === currentId ? "location" : undefined}
            component="a"
            href={`#${heading.id}`}
            key={heading.id}
            selected={visible?.some((h) => h.target.id === heading.id)}
            sx={{
              mx: 1,
              borderRadius: (theme) => theme.vars?.shape.borderRadius,
            }}
          >
            <ListItemText
              sx={{
                ml: (theme) => theme.spacing(heading.level),
              }}
            >
              {heading.title}
            </ListItemText>
          </ListItemButton>
        ))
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
