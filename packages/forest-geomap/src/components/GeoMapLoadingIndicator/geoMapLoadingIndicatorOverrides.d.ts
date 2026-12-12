import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapLoadingIndicatorProps } from "./GeoMapLoadingIndicator";
import { GeoMapLoadingIndicatorClassKey } from "./geoMapLoadingIndicatorClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapLoadingIndicator: GeoMapLoadingIndicatorClassKey;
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
