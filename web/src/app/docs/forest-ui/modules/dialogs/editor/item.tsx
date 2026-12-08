import EditNoteIcon from "@mui/icons-material/EditNote";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import EditorDialogIllustration from "./illustration";

export const editorDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/dialogs/editor",
  title: "Editor Dialog",
  description:
    "Edit longer text, such as a configuration file, in a tall monospace dialog.",
  icon: <EditNoteIcon />,
  illustration: EditorDialogIllustration,
};
