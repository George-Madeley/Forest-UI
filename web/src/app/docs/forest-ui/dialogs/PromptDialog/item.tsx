import KeyboardIcon from "@mui/icons-material/Keyboard";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PromptDialogIllustration from "./illustration";

export const promptDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/PromptDialog",
  title: "Prompt Dialog",
  description: "Ask the user for a line of text.",
  icon: <KeyboardIcon />,
  illustration: PromptDialogIllustration,
};
