import { GeoMapDrawProps } from "./GeoMapDraw";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapDraw: Partial<GeoMapDrawProps>;
  }

  interface Components {
    ForestGeoMapDraw?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapDraw"];
    };
  }
}
