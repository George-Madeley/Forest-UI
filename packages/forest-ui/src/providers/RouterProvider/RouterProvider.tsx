import { PropsWithChildren } from "react";

import routerContext from "../../contexts/routerContext";
import { Router } from "../../types/router";

/** Props for {@link RouterProvider}. */
interface RouterProviderProps extends PropsWithChildren {
  /**
   * Router used by the library's components to read and change the URL.
   * @default null
   */
  router?: Router;
}

/**
 * Makes a {@link Router} available to `@forest/ui` components through `routerContext`.
 *
 * @param props - {@link RouterProviderProps}
 * @returns The children wrapped in the router context provider.
 */
export default function RouterProvider(props: RouterProviderProps) {
  return (
    <routerContext.Provider value={props.router}>
      {props.children}
    </routerContext.Provider>
  );
}
