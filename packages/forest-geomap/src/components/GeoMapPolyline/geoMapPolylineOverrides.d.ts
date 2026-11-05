import { GeoMapPolylineProps } from "./GeoMapPolyline";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapPolyline: Partial<GeoMapPolylineProps>;
  }

  interface Components {
    ForestGeoMapPolyline?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapPolyline"];
    };
  }
}
