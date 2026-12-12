import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapDeviceProps } from "./GeoMapDevice";
import { GeoMapDeviceClassKey } from "./geoMapDeviceClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapDevice: GeoMapDeviceClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapDevice: Partial<GeoMapDeviceProps>;
  }

  interface Components {
    ForestGeoMapDevice?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapDevice"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapDevice"];
      variants?: ComponentsVariants["ForestGeoMapDevice"];
    };
  }
}
