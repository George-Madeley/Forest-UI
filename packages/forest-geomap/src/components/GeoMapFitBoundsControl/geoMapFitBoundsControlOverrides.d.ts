import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapFitBoundsControlProps } from "./GeoMapFitBoundsControl";
import { GeoMapFitBoundsControlClassKey } from "./geoMapFitBoundsControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapFitBoundsControl: GeoMapFitBoundsControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapFitBoundsControl: Partial<GeoMapFitBoundsControlProps>;
  }

  interface Components {
    ForestGeoMapFitBoundsControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapFitBoundsControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapFitBoundsControl"];
      variants?: ComponentsVariants["ForestGeoMapFitBoundsControl"];
    };
  }
}
