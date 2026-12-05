"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import NextLink from "~/components/NextLink";
import { docsLibraries, DocsLibraryId } from "~/constants/libraries";

import LibraryMenu from "./LibraryMenu";

interface LibrarySwitcherProps {
  /**
   * The library whose docs are open.
   */
  current: DocsLibraryId;
}

/**
 * The docs title: the current library's icon, linking home, and its name,
 * which opens a menu for switching to another library's docs.
 */
export default function LibrarySwitcher(props: LibrarySwitcherProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const current =
    docsLibraries.find((library) => library.id === props.current) ??
    docsLibraries[0];

  return (
    <Stack direction="row" sx={{ alignItems: "center", gap: 0.5 }}>
      <IconButton
        aria-label="Home"
        color="primary"
        component={NextLink}
        href="/"
      >
        {current.icon}
      </IconButton>
      <Button
        aria-controls={anchor ? "library-switcher" : undefined}
        aria-expanded={Boolean(anchor)}
        aria-haspopup="menu"
        aria-label={`${current.title}, switch library`}
        color="inherit"
        endIcon={<ExpandMoreIcon />}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{
          minWidth: 0,
          fontWeight: 700,
          textTransform: "none",
          whiteSpace: "nowrap",
          "& .MuiButton-endIcon": { ml: { xs: 0, sm: 1 } },
        }}
      >
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          {current.title}
        </Box>
      </Button>
      <LibraryMenu
        anchorEl={anchor}
        current={current.id}
        id="library-switcher"
        onClose={() => setAnchor(null)}
      />
    </Stack>
  );
}
