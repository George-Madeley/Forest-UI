import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { useActivePageNavItem } from "./useActivePage/item";
import { useArrayNavItem } from "./useArray/item";
import { useEventListenerNavItem } from "./useEventListener/item";
import { useLocalStorageNavItem } from "./useLocalStorage/item";
import { useOnMountNavItem } from "./useOnMount/item";
import { usePostDebounceNavItem } from "./usePostDebounce/item";
import { usePreDebounceNavItem } from "./usePreDebounce/item";
import { usePreviousNavItem } from "./usePrevious/item";
import { useSessionStorageNavItem } from "./useSessionStorage/item";
import { useSizeNavItem } from "./useSize/item";
import { useStateValidationNavItem } from "./useStateValidation/item";
import { useStateWithHistoryNavItem } from "./useStateWithHistory/item";
import { useTimeoutNavItem } from "./useTimeout/item";
import { useToggleNavItem } from "./useToggle/item";
import { useUpdateEffectNavItem } from "./useUpdateEffect/item";
import { useWindowSizeNavItem } from "./useWindowSize/item";

export const hooksNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/hooks",
  title: "Hooks",
  description: "A collection of Forest-UI hooks.",
  children: [
    useActivePageNavItem,
    useArrayNavItem,
    usePostDebounceNavItem,
    usePreDebounceNavItem,
    useEventListenerNavItem,
    useLocalStorageNavItem,
    useOnMountNavItem,
    usePreviousNavItem,
    useSessionStorageNavItem,
    useSizeNavItem,
    useStateValidationNavItem,
    useStateWithHistoryNavItem,
    useTimeoutNavItem,
    useToggleNavItem,
    useUpdateEffectNavItem,
    useWindowSizeNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
