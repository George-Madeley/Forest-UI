"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the examples only render in the browser.
export const UsageExample = dynamic(() => import("./GeoMapShapes-usage"), {
  ssr: false,
});
export const EditingExample = dynamic(() => import("./GeoMapShapes-editing"), {
  ssr: false,
});
export const DrawingExample = dynamic(() => import("./GeoMapShapes-drawing"), {
  ssr: false,
});
