import { NavigationPageItem } from "@forest/ui/types/navigation";
import { ReactNode } from "react";

export type NavigationItemExt<TRoute extends string> =
  NavigationPageItem<TRoute> & {
    description?: ReactNode;
  };
