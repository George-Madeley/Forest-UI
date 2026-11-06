"use client";

import { useSyncExternalStore } from "react";

/**
 * No-op subscription: the SSR flag never changes after hydration, so there is nothing to listen to.
 */
function subscribe() {
  return () => {};
}

/** Client snapshot; always `false` once hydrated. */
function getSnapshot() {
  return false;
}

/** Server snapshot; also used during hydration, so the first client render matches the server. */
function getServerSnapshot() {
  return true;
}

/**
 * Returns true when server-side rendering, or when hydrating.
 */
export default function useSsr() {
  return useSyncExternalStore<boolean>(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}
