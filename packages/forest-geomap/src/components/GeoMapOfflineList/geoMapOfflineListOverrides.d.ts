import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapOfflineListProps } from "./GeoMapOfflineList";
import { GeoMapOfflineListClassKey } from "./geoMapOfflineListClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapOfflineList: GeoMapOfflineListClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapOfflineList: Partial<GeoMapOfflineListProps>;
  }

  interface Components {
    ForestGeoMapOfflineList?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapOfflineList"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapOfflineList"];
      variants?: ComponentsVariants["ForestGeoMapOfflineList"];
    };
  }
}
