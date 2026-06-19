import { type RouteConfig } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";
import { Register } from "react-router";

export default flatRoutes() satisfies RouteConfig;

/**
 * @typedef {string} RoutePath - A string union of all the possible routes in the
 * application
 */
export type RoutePath = keyof Register["pages"];
