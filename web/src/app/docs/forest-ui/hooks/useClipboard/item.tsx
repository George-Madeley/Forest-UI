import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseClipboardIllustration from "./illustration";

export const useClipboardNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useClipboard",
  title: "useClipboard",
  description:
    "A hook that copies text to the clipboard and says whether it can and whether it just did.",
  icon: <ContentCopyIcon />,
  illustration: UseClipboardIllustration,
};
