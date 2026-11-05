import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapDeviceProps } from "./GeoMapDevice";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapDevice: "root" | "icon";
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
