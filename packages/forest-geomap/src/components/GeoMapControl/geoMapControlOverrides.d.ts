import type {} from "@mui/material/styles";

import { GeoMapControlProps } from "./GeoMapControl";

/**
 * Theme augmentation for the `GeoMapControl` component: its default props. It
 * renders through Leaflet, not styled slots, so its classes
 * (`geoMapControlClasses`) take CSS, not theme style overrides.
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
