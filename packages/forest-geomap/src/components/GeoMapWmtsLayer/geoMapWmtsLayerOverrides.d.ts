import { GeoMapWmtsLayerProps } from "./GeoMapWmtsLayer";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapWmtsLayer: Partial<GeoMapWmtsLayerProps>;
  }

  interface Components {
    ForestGeoMapWmtsLayer?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapWmtsLayer"];
    };
  }
}
