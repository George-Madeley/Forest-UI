import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapCoordinatesProps } from "./GeoMapCoordinates";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapCoordinates: "root" | "position" | "zoom";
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
