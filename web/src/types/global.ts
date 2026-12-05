import { NavigationPageItem } from "@forest/ui/types/navigation";
import { ComponentType, ReactNode } from "react";

export type NavigationItemExt<TRoute extends string> =
  NavigationPageItem<TRoute> & {
    description?: ReactNode;
    /**
     * Picture of the page's subject on contents cards.
     */
    illustration?: ComponentType;
  };
