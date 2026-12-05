import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderMap, waitFor } from "../../../tests/utils/render";
import { describeVertexShape } from "../../../tests/utils/vertexShape";
import { GeoMapPosition } from "../../utils/geoMap";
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

/** The polyline's vertices, in central London. */
const positions: GeoMapPosition[] = [
  [51.5, -0.12],
  [51.6, -0.1],
];

/** A handle per vertex, and one at the midpoint of the segment. */
const handleCount = 3;

describe("GeoMapPolyline accessibility", () => {
  it.each([false, true])(
    "has no violations when editable is %s",
    async (editable) => {
      /** The rendered map. */
      const { geoMap } = renderMap(
        <GeoMapPolyline editable={editable} positions={positions} />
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
