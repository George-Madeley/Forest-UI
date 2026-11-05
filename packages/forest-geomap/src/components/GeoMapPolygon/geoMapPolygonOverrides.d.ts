import { GeoMapPolygonProps } from "./GeoMapPolygon";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapPolygon: Partial<GeoMapPolygonProps>;
  }

  interface Components {
    ForestGeoMapPolygon?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapPolygon"];
    };
  }
}
