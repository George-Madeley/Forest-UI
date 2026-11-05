import { GeoMapRasterLayerProps } from "./GeoMapRasterLayer";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapRasterLayer: Partial<GeoMapRasterLayerProps>;
  }

  interface Components {
    ForestGeoMapRasterLayer?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapRasterLayer"];
    };
  }
}
