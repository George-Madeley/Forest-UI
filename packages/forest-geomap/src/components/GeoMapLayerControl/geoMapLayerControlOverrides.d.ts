import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapLayerControlProps } from "./GeoMapLayerControl";
import { GeoMapLayerControlClassKey } from "./geoMapLayerControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapLayerControl: GeoMapLayerControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapLayerControl: Partial<GeoMapLayerControlProps>;
  }

  interface Components {
    ForestGeoMapLayerControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapLayerControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapLayerControl"];
      variants?: ComponentsVariants["ForestGeoMapLayerControl"];
    };
  }
}
