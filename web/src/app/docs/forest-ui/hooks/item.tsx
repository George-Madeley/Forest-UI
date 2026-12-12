import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import HooksIllustration from "./illustration";
import { useActivePageNavItem } from "./useActivePage/item";
import { useArrayNavItem } from "./useArray/item";
import { useClipboardNavItem } from "./useClipboard/item";
import { useDebounceNavItem } from "./useDebounce/item";
import { useEventListenerNavItem } from "./useEventListener/item";
import { useLoadingNavItem } from "./useLoading/item";
import { useLocalStorageNavItem } from "./useLocalStorage/item";
import { useOnMountNavItem } from "./useOnMount/item";
import { usePreviousNavItem } from "./usePrevious/item";
import { useSelectorContextNavItem } from "./useSelectorContext/item";
import { useSessionStorageNavItem } from "./useSessionStorage/item";
import { useSizeNavItem } from "./useSize/item";
import { useSsrNavItem } from "./useSsr/item";
import { useStableValueNavItem } from "./useStableValue/item";
import { useStateWithHistoryNavItem } from "./useStateWithHistory/item";
import { useTimeoutNavItem } from "./useTimeout/item";
import { useToggleNavItem } from "./useToggle/item";
import { useUpdateEffectNavItem } from "./useUpdateEffect/item";
import { useWindowSizeNavItem } from "./useWindowSize/item";

export const hooksNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks",
  title: "Hooks",
  description: "A collection of Forest-UI hooks.",
  illustration: HooksIllustration,
  children: [
    useActivePageNavItem,
    useArrayNavItem,
    useClipboardNavItem,
    useDebounceNavItem,
    useEventListenerNavItem,
    useLoadingNavItem,
    useLocalStorageNavItem,
    useOnMountNavItem,
    usePreviousNavItem,
    useSelectorContextNavItem,
    useSessionStorageNavItem,
    useSizeNavItem,
    useSsrNavItem,
    useStableValueNavItem,
    useStateWithHistoryNavItem,
    useTimeoutNavItem,
    useToggleNavItem,
    useUpdateEffectNavItem,
    useWindowSizeNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
