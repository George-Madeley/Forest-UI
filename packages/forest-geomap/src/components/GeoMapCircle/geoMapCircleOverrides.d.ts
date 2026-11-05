import { GeoMapCircleProps } from "./GeoMapCircle";

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestGeoMapCircle: Partial<GeoMapCircleProps>;
  }

  interface Components {
    ForestGeoMapCircle?: {
      defaultProps?: ComponentsPropsList["ForestGeoMapCircle"];
    };
  }
}
