import { useContext } from "react";

import routerContext from "../contexts/routerContext";

export default function useRouter() {
  const ctx = useContext(routerContext);

  if (ctx === undefined) {
    throw new Error(
      "`useRouter()` hook can only be used in the `<RouterProvider>` component"
    );
  }

  return ctx;
}
