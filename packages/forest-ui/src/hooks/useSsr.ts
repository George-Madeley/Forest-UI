import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return false;
}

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
