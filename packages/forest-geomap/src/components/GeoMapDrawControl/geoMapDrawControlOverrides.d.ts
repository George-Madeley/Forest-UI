import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapDrawControlProps } from "./GeoMapDrawControl";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapDrawControl: "root" | "button" | "deleteVertex" | "clear";
  }

  interface ComponentsPropsList {
    ForestGeoMapDrawControl: Partial<GeoMapDrawControlProps>;
  }

  interface Components {
    ForestGeoMapDrawControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapDrawControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapDrawControl"];
      variants?: ComponentsVariants["ForestGeoMapDrawControl"];
    };
  }
}
