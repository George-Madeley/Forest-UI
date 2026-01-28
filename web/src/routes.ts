import { Navigation } from "@toolpad/core/AppProvider";

import { forestUiNavItem } from "./app/forest-ui/item";

export const navigation: Navigation = [
  { segment: "forest-ui", title: "Forest-UI", children: forestUiNavItem },
];
