"use client";

import { createContext } from "react";

import { Router } from "../../types/router";

/**
 * Router exposed via {@link routerContext}.
 */
export type RouterContext = Router;

/**
 * Holds the active router adapter. `undefined` when no `RouterProvider` is mounted,
 * which makes `useRouter` throw.
 */
const routerContext = createContext<RouterContext | undefined>(undefined);

export default routerContext;
