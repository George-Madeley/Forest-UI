"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import MenuDocs from "~/components/menu/MenuDocs";
import NextLink from "~/components/NextLink";
import { DocsLibraryId, docsLinks } from "~/constants/links";

interface DocsLibrarySwitcherProps {
  /**
   * The library whose docs are open.
   */
  current: DocsLibraryId;
}

const version = process.env.NEXT_PUBLIC_APP_VERSION || "0.0.0";

/**
 * The docs title: the current library's icon, linking home, its name, which
 * opens a menu for switching to another library's docs, and the version the
 * docs describe, linking to the changelog.
 */
export default function DocsLibrarySwitcher(props: DocsLibrarySwitcherProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const current =
    docsLinks.find((library) => library.id === props.current) ?? docsLinks[0];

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
      <MenuDocs
        anchorEl={anchor}
        current={current.id}
        id="library-switcher"
        onClose={() => setAnchor(null)}
      />
      <Chip
        aria-label={`Version ${version}, see the changelog`}
        clickable
        color="primary"
        component={NextLink}
        href={`/changelog#v${version}`}
        label={`v${version}`}
        size="small"
        sx={{ display: { xs: "none", sm: "inline-flex" } }}
        variant="outlined"
      />
    </Stack>
  );
}
