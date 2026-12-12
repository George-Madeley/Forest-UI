import type {} from "@mui/material/styles";

import { GeoMapLayersProps } from "./GeoMapLayers";

/**
 * Theme augmentation for the `GeoMapLayers` component: its default props. It renders only layers and a layer control, so it has no style overrides.
 */
declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapLayers: Partial<GeoMapLayersProps>;
  }

  interface Components {
    ForestGeoMapLayers?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapLayers"];
    };
  }
}
