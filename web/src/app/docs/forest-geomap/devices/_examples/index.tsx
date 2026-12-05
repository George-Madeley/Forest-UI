"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the examples only render in the browser.
export const UsageExample = dynamic(() => import("./GeoMapDevices-usage"), {
  ssr: false,
});
export const FollowExample = dynamic(() => import("./GeoMapDevices-follow"), {
  ssr: false,
});
export const UserLocationExample = dynamic(
  () => import("./GeoMapDevices-userLocation"),
  { ssr: false }
);
