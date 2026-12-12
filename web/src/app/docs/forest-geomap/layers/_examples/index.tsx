"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the examples only render in the browser.
export const UsageExample = dynamic(() => import("./GeoMapLayers-usage"), {
  ssr: false,
});
export const ServicesExample = dynamic(
  () => import("./GeoMapLayers-services"),
  { ssr: false }
);
export const VectorExample = dynamic(() => import("./GeoMapLayers-vector"), {
  ssr: false,
});
export const UrlsExample = dynamic(() => import("./GeoMapLayers-urls"), {
  ssr: false,
});
