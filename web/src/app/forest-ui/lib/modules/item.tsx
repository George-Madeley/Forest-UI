import { NavigationItemExt } from "~/types/global";

import { blockerNavItem } from "./blocker/item";
import { downloadNavItem } from "./download/item";
import { grpcNavItem } from "./grpc/item";
import { notiNavItem } from "./noti/item";

export const modulesNavItem: NavigationItemExt = {
  segment: "forest-ui/lib/modules",
  title: "Modules",
  description: "A collection of Forest-UI modules.",
  children: [
    blockerNavItem,
    downloadNavItem,
    grpcNavItem,
    notiNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
