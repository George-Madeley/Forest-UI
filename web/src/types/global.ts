import { NavigationPageItem } from "@toolpad/core/AppProvider";
import { ReactNode } from "react";

export type NavigationItemExt = NavigationPageItem & {
  description?: ReactNode;
};
