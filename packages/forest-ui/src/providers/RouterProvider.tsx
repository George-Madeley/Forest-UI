import { PropsWithChildren } from "react";

import routerContext from "../contexts/routerContext";
import { Router } from "../types/router";

interface RouterProviderProps extends PropsWithChildren {
  /**
   * Router implementation used inside Toolpad components.
   * @default null
   */
  router?: Router;
}

export default function RouterProvider(props: RouterProviderProps) {
  return (
    <routerContext.Provider value={props.router}>
      {props.children}
    </routerContext.Provider>
  );
}
