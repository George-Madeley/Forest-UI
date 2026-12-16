"use client";

import useClipboard from "@forest/ui/hooks/useClipboard";
import useTimeout from "@forest/ui/hooks/useTimeout";
import CheckIcon from "@mui/icons-material/Check";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import Button from "@mui/material/Button";
import { useState } from "react";

interface DocsCopyMarkdownButtonProps {
  /**
   * Route of the docs page to copy, e.g. `/docs/forest-ui/components/Account`.
   */
  route: string;
}

/**
 * Copies a docs page as markdown, e.g. to paste into an AI assistant. Links
 * to other pages are made absolute so they still work outside the site.
 */
export default function DocsCopyMarkdownButton({
  route,
}: DocsCopyMarkdownButtonProps) {
  const { canCopy, copied, copy } = useClipboard();
  const [failed, setFailed] = useState(false);
  const failedTimeout = useTimeout(() => setFailed(false), 3000);

  if (!canCopy) return null;

  const handleClick = async () => {
    try {
      const response = await fetch(`/api/markdown${route}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const markdown = await response.text();
      await copy(markdown.replace(/\]\(\//g, `](${window.location.origin}/`));
      setFailed(false);
    } catch {
      setFailed(true);
      failedTimeout.reset();
    }
  };

  let icon = <ContentCopyIcon />;
  let label = "Copy page as Markdown";
  if (copied) {
    icon = <CheckIcon />;
    label = "Copied";
  } else if (failed) {
    icon = <ErrorOutlineIcon />;
    label = "Couldn't copy the page";
  }

  return (
    <Button
      aria-live="polite"
      color={failed ? "error" : "primary"}
      onClick={handleClick}
      size="small"
      startIcon={icon}
      sx={{ textTransform: "none" }}
    >
      {label}
    </Button>
  );
}
