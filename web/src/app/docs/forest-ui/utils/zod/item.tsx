import RuleIcon from "@mui/icons-material/Rule";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ZodIllustration from "./illustration";

export const zodNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/zod",
  title: "Zod",
  description:
    "Zod schemas for common form fields: 32-bit integers, JSON, unique keys, hosts, paths and colours.",
  icon: <RuleIcon />,
  illustration: ZodIllustration,
};
