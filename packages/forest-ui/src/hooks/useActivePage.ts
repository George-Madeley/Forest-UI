"use client";

import { useMemo } from "react";

import { Navigation, NavigationPageItem } from "../types/navigation";
import {
  getItemPath,
  getItemTitle,
  isPageItem,
  matchPath,
} from "../utils/navigation";
import useRouter from "./useRouter";

export interface ActivePage<TRoute extends string = string> {
  title: string;
  href: TRoute;
  breadcrumbs: NavigationPageItem<TRoute>[];
}

function findItemChain<TRoute extends string>(
  navigation: Navigation<TRoute>,
  target: NavigationPageItem<TRoute>
): NavigationPageItem<TRoute>[] | null {
  const dfs = (
    items: Navigation<TRoute>,
    acc: NavigationPageItem<TRoute>[]
  ): NavigationPageItem<TRoute>[] | null => {
    for (const item of items) {
      if (!isPageItem(item)) continue;

      const next = [...acc, item];
      if (item === target) return next;

      if (item.children) {
        const found = dfs(item.children, next);
        if (found) return found;
      }
    }
    return null;
  };

  return dfs(navigation, []);
}

export default function useActivePage<TRoute extends string = string>(
  navigation: Navigation<TRoute>
): ActivePage<TRoute> | null {
  const routerContext = useRouter();
  const pathname = (routerContext.pathname ?? "/") as string;

  return useMemo<ActivePage<TRoute> | null>(() => {
    const activeItem = matchPath(navigation, pathname);
    if (!activeItem) return null;

    const breadcrumbs = findItemChain(navigation, activeItem) ?? [activeItem];

    return {
      title: getItemTitle(activeItem),
      href: getItemPath(activeItem),
      breadcrumbs,
    };
  }, [navigation, pathname]);
}
