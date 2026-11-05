"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the examples only render in the browser.
export const UsageExample = dynamic(() => import("./GeoMapControls-usage"), {
  ssr: false,
});
export const CustomExample = dynamic(() => import("./GeoMapControls-custom"), {
  ssr: false,
});
