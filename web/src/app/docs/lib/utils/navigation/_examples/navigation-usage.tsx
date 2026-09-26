"use client";
import { Navigation } from "@forest/ui/types/navigation";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const navigation: Navigation = [
  {
    kind: "header",
    title: "Workspace",
  },
  {
    title: "Overview",
    href: "/",
    match: "exact",
  },
  {
    title: "Settings",
    href: "/settings",
    match: "prefix",
    children: [
      {
        title: "Team",
        href: "/settings/team",
      },
      {
        title: "Billing",
        href: "/settings/billing",
      },
    ],
  },
  {
    kind: "divider",
  },
  {
    title: "Documentation",
    href: "https://example.com/docs",
    external: true,
    target: "_blank",
    rel: "noopener noreferrer",
  },
];
