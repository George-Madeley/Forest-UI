"use client";

import SearchIcon from "@mui/icons-material/Search";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { useEffect, useState } from "react";

import LibrarySearch from "~/components/LibrarySearch";
import { docsLinks } from "~/constants/links";

const indexUrls = [
  ...docsLinks.map((library) => `${library.href}/search.json`),
  "/guides/search.json",
];

/**
 * A search button that opens a search of every library's docs over the page,
 * also opened with Ctrl+K or ⌘K.
 */
export default function SiteSearch() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    /**
     * Opens the search on Ctrl+K or ⌘K, from anywhere on the page.
     *
     * @param event - The key press.
     */
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return;
      // The navbar also renders its buttons in the mobile drawer; one opens.
      if (!(event.metaKey || event.ctrlKey) || event.defaultPrevented) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <Tooltip title="Search the docs and guides">
        <IconButton
          aria-haspopup="dialog"
          aria-keyshortcuts="Control+K Meta+K"
          aria-label="Search the docs"
          color="primary"
          onClick={() => setOpen(true)}
        >
          <SearchIcon />
        </IconButton>
      </Tooltip>
      <Dialog
        fullWidth
        maxWidth="sm"
        onClose={() => setOpen(false)}
        open={open}
        slotProps={{
          paper: {
            "aria-label": "Search the docs",
            sx: { alignSelf: "flex-start", mt: "10vh", p: 2 },
          },
        }}
      >
        <LibrarySearch
          autoFocus
          indexUrls={indexUrls}
          onNavigate={() => setOpen(false)}
        />
      </Dialog>
    </>
  );
}
