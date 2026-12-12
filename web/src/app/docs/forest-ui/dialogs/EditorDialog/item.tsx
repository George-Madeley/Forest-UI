import EditNoteIcon from "@mui/icons-material/EditNote";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import EditorDialogIllustration from "./illustration";

export const editorDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/EditorDialog",
  title: "Editor Dialog",
  description:
    "Edit longer text, such as configuration files, in a tall monospace editor.",
  icon: <EditNoteIcon />,
  illustration: EditorDialogIllustration,
};
