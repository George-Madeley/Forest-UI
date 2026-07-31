"use client";

import { BlockerItem } from "@forest/ui/contexts/blockerContext";
import useBlocker from "@forest/ui/hooks/useBlocker";
import { useCallback } from "react";

export default function App() {
  const blockerCondition = useCallback<BlockerItem["condition"]>(() => {
    let blocked = false;
    const someCondition = true;
    if (someCondition) blocked = true;
    return blocked;
  }, []);

  const handleBlocked = useCallback<BlockerItem["onBlock"]>(async () => {
    // Ask user if they should proceed
    const proceed = true;
    if (proceed) return "proceed";
    return "reset";
  }, []);

  useBlocker("example", blockerCondition, handleBlocked);
}
