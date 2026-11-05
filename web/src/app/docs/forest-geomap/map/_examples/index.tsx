"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the examples only render in the browser.
export const UsageExample = dynamic(() => import("./GeoMap-usage"), {
  ssr: false,
});
export const ProviderExample = dynamic(() => import("./GeoMap-provider"), {
  ssr: false,
});
