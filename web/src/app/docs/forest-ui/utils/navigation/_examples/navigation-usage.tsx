"use client";
import { LayoutNavigation } from "@forest/ui/types/navigation";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const navigation: LayoutNavigation = [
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
    title: "Devices",
    href: "/devices",
    match: "prefix",
    children: [
      {
        title: ({ deviceId }) => `Device ${deviceId}`,
        href: "/devices/:deviceId",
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
