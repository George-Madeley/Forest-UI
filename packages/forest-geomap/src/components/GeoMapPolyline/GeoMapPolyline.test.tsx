import { describe } from "vitest";

import { describeVertexShape } from "../../../tests/utils/vertexShape";
import GeoMapPolyline from "./GeoMapPolyline";

describe("GeoMapPolyline", () => {
  describeVertexShape({
    Component: GeoMapPolyline,
    themeName: "ForestGeoMapPolyline",
    type: "polyline",
    closed: false,
    minVertices: 2,
  });
});
