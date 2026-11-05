import { GeoMapVectorLayerProps } from "./GeoMapVectorLayer";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapVectorLayer: Partial<GeoMapVectorLayerProps>;
  }

  interface Components {
    ForestGeoMapVectorLayer?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapVectorLayer"];
    };
  }
}
