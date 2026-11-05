import { GeoMapWmsLayerProps } from "./GeoMapWmsLayer";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapWmsLayer: Partial<GeoMapWmsLayerProps>;
  }

  interface Components {
    ForestGeoMapWmsLayer?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapWmsLayer"];
    };
  }
}
