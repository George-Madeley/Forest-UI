import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { GeoMapDownloadControlProps } from "./GeoMapDownloadControl";
import { GeoMapDownloadControlClassKey } from "./geoMapDownloadControlClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestGeoMapDownloadControl: GeoMapDownloadControlClassKey;
  }

  interface ComponentsPropsList {
    ForestGeoMapDownloadControl: Partial<GeoMapDownloadControlProps>;
  }

  interface Components {
    ForestGeoMapDownloadControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapDownloadControl"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestGeoMapDownloadControl"];
      variants?: ComponentsVariants["ForestGeoMapDownloadControl"];
    };
  }
}
