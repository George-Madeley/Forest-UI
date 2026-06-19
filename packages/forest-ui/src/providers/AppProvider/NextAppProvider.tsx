"use client";
import { useRouter } from "next/compat/router.js";

import type { AppProviderProps } from "./AppProvider";
import NextAppProviderApp from "./NextAppProviderApp";
import NextAppProviderPages from "./NextAppProviderPages";

export default function NextAppProvider(props: AppProviderProps) {
  const router = useRouter();
  const AppProvider = router ? NextAppProviderPages : NextAppProviderApp;
  return <AppProvider {...props} />;
}
