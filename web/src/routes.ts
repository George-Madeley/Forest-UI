import { Navigation } from "@forest/ui/types/navigation";
import { Route } from "next";

import { forestUiNavItem } from "./app/docs/item";
import { learnNavItem } from "./app/learn/item";

export const navigation: Navigation<Route> = [
  { href: "/docs", title: "Forest-UI", children: forestUiNavItem },
  {
    href: "/learn",
    title: "Learn",
    children: learnNavItem as Navigation<Route>,
  },
];
