import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapZoomControlProps } from "./GeoMapZoomControl";
import { GeoMapZoomControlClassKey } from "./geoMapZoomControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapZoomControl: GeoMapZoomControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapZoomControl: Partial<GeoMapZoomControlProps>;
  }

  interface Components {
    ForestGeoMapZoomControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapZoomControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapZoomControl"];
      variants?: ComponentsVariants["ForestGeoMapZoomControl"];
    };
  }
}
