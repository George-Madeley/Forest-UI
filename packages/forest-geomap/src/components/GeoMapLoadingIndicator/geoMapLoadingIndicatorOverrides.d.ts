import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapLoadingIndicatorProps } from "./GeoMapLoadingIndicator";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapLoadingIndicator: "root" | "positionTop" | "positionBottom";
  }

  interface ComponentsPropsList {
    ForestGeoMapLoadingIndicator: Partial<GeoMapLoadingIndicatorProps>;
  }

  interface Components {
    ForestGeoMapLoadingIndicator?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapLoadingIndicator"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapLoadingIndicator"];
      variants?: ComponentsVariants["ForestGeoMapLoadingIndicator"];
    };
  }
}
