import type {} from "@mui/material/styles";

import { GeoMapVertexHandlesProps } from "./GeoMapVertexHandles";

/**
 * Theme augmentation for the `GeoMapVertexHandles` component: its default props. It renders through Leaflet or not at all, so it has no style overrides.
 */
declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapVertexHandles: Partial<GeoMapVertexHandlesProps>;
  }

  interface Components {
    ForestGeoMapVertexHandles?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapVertexHandles"];
    };
  }
}
