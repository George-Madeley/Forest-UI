"use client";

import { useContext } from "react";

import forestAppContext from "../contexts/forestAppContext";

/**
 * Hok to access the authentication context
 */
export default function useForestApp() {
  const context = useContext(forestAppContext);

  if (!context) {
    throw new Error(
      "`useForestApp()` hook can only be used in the `<ForestAppProvider>` component"
    );
  }

  return context;
}
