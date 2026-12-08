import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { appNavItem } from "./app/item";
import { blockerNavItem } from "./blocker/item";
import { editorDialogNavItem } from "./dialogs/editor/item";
import { dialogsNavItem } from "./dialogs/item";
import { progressDialogNavItem } from "./dialogs/progress/item";
import { downloadNavItem } from "./download/item";
import { grpcNavItem } from "./grpc/item";
import ModulesIllustration from "./illustration";
import { labelsNavItem } from "./labels/item";
import { notiNavItem } from "./noti/item";

export const modulesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules",
  title: "Modules",
  description: "A collection of Forest-UI modules.",
  illustration: ModulesIllustration,
  children: [
    blockerNavItem,
    downloadNavItem,
    grpcNavItem,
    notiNavItem,
    labelsNavItem,
    appNavItem,
    dialogsNavItem,
    progressDialogNavItem,
    editorDialogNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
