import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapScaleControlProps } from "./GeoMapScaleControl";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapScaleControl: "root" | "bar";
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
