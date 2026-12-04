"use client";
import { useRouter } from "next/compat/router.js";

import type { AppProviderProps } from "../AppProvider";
import NextAppProviderApp from "../NextAppProviderApp";
import NextAppProviderPages from "../NextAppProviderPages";

/**
 * {@link AppProvider} adapter for Next.js. Detects whether it is rendered under the
 * pages router or the app router and uses the matching implementation.
 *
 * @param props - {@link AppProviderProps}
 * @returns The app wrapped in an {@link AppProvider} wired to the Next.js router.
 */
export default function NextAppProvider(props: AppProviderProps) {
  /** Pages router instance, or `null` when rendered under the app router. */
  const router = useRouter();
  /** Adapter matching the active Next.js router. */
  const AppProvider = router ? NextAppProviderPages : NextAppProviderApp;
  return <AppProvider {...props} />;
}
