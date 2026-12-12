import { describe, expect, it } from "vitest";

import packageJson from "../../../package.json";
import barrel from "../../index.ts?raw";
import entry from "./index.ts?raw";

describe("styles/leaflet", () => {
  it("loads Leaflet's stylesheet", () => {
    expect(entry).toContain('import "leaflet/dist/leaflet.css";');
  });

  it("is exported and kept as a side effect", () => {
    expect(packageJson.exports["./styles/*"].import.default).toBe(
      "./dist/esm/styles/*/index.mjs"
    );
    expect(packageJson.sideEffects).toContain("**/styles/leaflet/index.*");
  });

  it("is left out of the root barrel", () => {
    expect(barrel).not.toContain("styles");
  });
});
