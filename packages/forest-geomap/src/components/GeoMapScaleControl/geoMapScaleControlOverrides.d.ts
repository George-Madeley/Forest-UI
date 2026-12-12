import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapScaleControlProps } from "./GeoMapScaleControl";
import { GeoMapScaleControlClassKey } from "./geoMapScaleControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapScaleControl: GeoMapScaleControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapScaleControl: Partial<GeoMapScaleControlProps>;
  }

  interface Components {
    ForestGeoMapScaleControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapScaleControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapScaleControl"];
      variants?: ComponentsVariants["ForestGeoMapScaleControl"];
    };
  }
}
