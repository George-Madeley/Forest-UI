import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { alertDialogNavItem } from "./AlertDialog/item";
import { confirmDialogNavItem } from "./ConfirmDialog/item";
import { dialogsProviderNavItem } from "./DialogsProvider/item";
import { editorDialogNavItem } from "./EditorDialog/item";
import DialogsIllustration from "./illustration";
import { progressDialogNavItem } from "./ProgressDialog/item";
import { promptDialogNavItem } from "./PromptDialog/item";

export const dialogsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs",
  title: "Dialogs",
  description:
    "An async dialog system: open alert, confirm, prompt, progress, editor and custom dialogs from anywhere.",
  illustration: DialogsIllustration,
  children: [
    dialogsProviderNavItem,
    alertDialogNavItem,
    confirmDialogNavItem,
    promptDialogNavItem,
    progressDialogNavItem,
    editorDialogNavItem,
  ],
};
