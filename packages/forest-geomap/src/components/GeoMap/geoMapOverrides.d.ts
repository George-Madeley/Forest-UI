import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapProps } from "./GeoMap";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMap:
      | "root"
      | "map"
      | "focused"
      | "drawing"
      | "handle"
      | "handleMidpoint"
      | "handleSelected";
  }

  interface ComponentsPropsList {
    ForestGeoMap: Partial<GeoMapProps>;
  }

  interface Components {
    ForestGeoMap?: {
      defaultProps?: ComponentsPropsList["ForestGeoMap"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMap"];
      variants?: ComponentsVariants["ForestGeoMap"];
    };
  }
}
