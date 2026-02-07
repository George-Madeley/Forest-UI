import { Navigation } from "@toolpad/core/AppProvider";

import { forestUiNavItem } from "./app/forest-ui/item";
import { learnNavItem } from "./app/learn/item";

export const navigation: Navigation = [
  { segment: "forest-ui", title: "Forest-UI", children: forestUiNavItem },
  { segment: "learn", title: "Learn", children: learnNavItem },
];
