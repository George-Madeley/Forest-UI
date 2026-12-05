import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderMap, waitFor } from "../../../tests/utils/render";
import { describeVertexShape } from "../../../tests/utils/vertexShape";
import { GeoMapPosition } from "../../utils/geoMap";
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

/** The polygon's vertices, in central London. */
const positions: GeoMapPosition[] = [
  [51.5, -0.12],
  [51.6, -0.1],
  [51.55, 0],
];

/** A vertex and a midpoint handle for each of the three sides. */
const handleCount = 6;

describe("GeoMapPolygon accessibility", () => {
  it.each([false, true])(
    "has no violations when editable is %s",
    async (editable) => {
      /** The rendered map. */
      const { geoMap } = renderMap(
        <GeoMapPolygon editable={editable} positions={positions} />
      );
      await waitFor(() => expect(geoMap().map).not.toBeNull());
      await waitFor(() =>
        expect(document.querySelectorAll(".leaflet-marker-icon").length).toBe(
          editable ? handleCount : 0
        )
      );

      await expectNoA11yViolations();
    }
  );
});
