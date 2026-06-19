import { createContext } from "react";

export type DrawerState = "collapsed" | "mini" | "expanded";

export type Viewport = "desktop" | "tablet" | "mobile";

export interface DashboardContext {
  drawerState: DrawerState;
  viewport: Viewport;
  drawerExpanded: boolean;
  hasExpanded: boolean;
  hasCollapsed: boolean;
  hasTransitions: boolean;
  drawerMiniWidth: number;
  drawerExpandedWidth: number;
}

const dashboardContext = createContext<DashboardContext | undefined>(undefined);

export default dashboardContext;
