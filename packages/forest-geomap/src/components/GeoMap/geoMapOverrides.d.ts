import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapProps } from "./GeoMap";
import { GeoMapClassKey } from "./geoMapClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMap: GeoMapClassKey;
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
