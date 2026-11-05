import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapOfflineListProps } from "./GeoMapOfflineList";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapOfflineList: "root" | "item" | "empty" | "storage";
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
