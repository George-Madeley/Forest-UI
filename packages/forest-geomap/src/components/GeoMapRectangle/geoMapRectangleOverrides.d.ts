import { GeoMapRectangleProps } from "./GeoMapRectangle";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapRectangle: Partial<GeoMapRectangleProps>;
  }

  interface Components {
    ForestGeoMapRectangle?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapRectangle"];
    };
  }
}
