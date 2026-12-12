import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapFocusControlProps } from "./GeoMapFocusControl";
import { GeoMapFocusControlClassKey } from "./geoMapFocusControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapFocusControl: GeoMapFocusControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapFocusControl: Partial<GeoMapFocusControlProps>;
  }

  interface Components {
    ForestGeoMapFocusControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapFocusControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapFocusControl"];
      variants?: ComponentsVariants["ForestGeoMapFocusControl"];
    };
  }
}
