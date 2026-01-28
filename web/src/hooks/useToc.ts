import { useContext } from "react";

import tocContext from "~/contexts/tocContext";

/**
 * Hok to access the Table of Contents context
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
