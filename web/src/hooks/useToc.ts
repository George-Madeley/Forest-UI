import { useContext } from "react";

import tocContext, { tocRegistryContext } from "~/contexts/tocContext";

/**
 * Hook to access the Table of Contents context
 */
export default function useToc() {
  const context = useContext(tocContext);

  if (!context) {
    throw new Error(
      "`useToc()` hook can only be used in the `<TocProvider>` component"
    );
  }

  return context;
}

/**
 * Hook to register a heading in the Table of Contents, without re-rendering
 * as the active heading changes.
 */
export function useTocRegistry() {
  const registerHeading = useContext(tocRegistryContext);

  if (!registerHeading) {
    throw new Error(
      "`useTocRegistry()` hook can only be used in the `<TocProvider>` component"
    );
  }

  return registerHeading;
}
