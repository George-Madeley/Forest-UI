import { describe } from "vitest";

import { describeVertexShape } from "../../../tests/utils/vertexShape";
import GeoMapPolygon from "./GeoMapPolygon";

describe("GeoMapPolygon", () => {
  describeVertexShape({
    Component: GeoMapPolygon,
    themeName: "ForestGeoMapPolygon",
    type: "polygon",
    closed: true,
    minVertices: 3,
  });
});
