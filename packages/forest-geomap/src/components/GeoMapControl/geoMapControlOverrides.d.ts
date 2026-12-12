import type {} from "@mui/material/styles";

import { GeoMapControlProps } from "./GeoMapControl";

/**
 * Theme augmentation for the `GeoMapControl` component: its default props. It renders through Leaflet or not at all, so it has no style overrides.
 */
declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapControl: Partial<GeoMapControlProps>;
  }

  interface Components {
    ForestGeoMapControl?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapControl"];
    };
  }
}
