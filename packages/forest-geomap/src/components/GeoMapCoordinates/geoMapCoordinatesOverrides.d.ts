import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapCoordinatesProps } from "./GeoMapCoordinates";
import { GeoMapCoordinatesClassKey } from "./geoMapCoordinatesClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapCoordinates: GeoMapCoordinatesClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapCoordinates: Partial<GeoMapCoordinatesProps>;
  }

  interface Components {
    ForestGeoMapCoordinates?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapCoordinates"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapCoordinates"];
      variants?: ComponentsVariants["ForestGeoMapCoordinates"];
    };
  }
}
