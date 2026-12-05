"use client";

import { createSvgIcon } from "@mui/material/utils";

const ClaudePluginIcon = createSvgIcon(
  <svg
    fill="currentColor"
    height="24"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 9.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25z" />
    <path
      d="m19 9 1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25z"
      style={{ fill: "#8fbfa9", fillOpacity: 1, strokeWidth: 0 }}
    />
  </svg>,
  "ClaudePlugin"
);

export default ClaudePluginIcon;
