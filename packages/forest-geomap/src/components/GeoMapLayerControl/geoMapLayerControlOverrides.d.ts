import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapLayerControlProps } from "./GeoMapLayerControl";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapLayerControl: "root" | "button" | "menu";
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
