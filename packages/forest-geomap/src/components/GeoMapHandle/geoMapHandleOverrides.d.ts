import type {} from "@mui/material/styles";

import { GeoMapHandleProps } from "./GeoMapHandle";

/**
 * Theme augmentation for the `GeoMapHandle` component: its default props. It renders through Leaflet or not at all, so it has no style overrides.
 */
declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapHandle: Partial<GeoMapHandleProps>;
  }

  interface Components {
    ForestGeoMapHandle?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapHandle"];
    };
  }
}
