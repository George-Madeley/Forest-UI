import type {} from "@mui/material/styles";

import { GeoMapHandleProps } from "./GeoMapHandle";

/**
 * Theme augmentation for the `GeoMapHandle` component: its default props. It
 * renders through Leaflet, not styled slots, so its classes
 * (`geoMapHandleClasses`) take CSS, not theme style overrides.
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
