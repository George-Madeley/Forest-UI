import { createContext } from "react";

import { Router } from "../types/router";

export type RouterContext = Router;

const routerContext = createContext<RouterContext | undefined>(undefined);

export default routerContext;
