"use client";

import { useContext } from "react";

import downloadContext from "../../contexts/downloadContext";

/**
 * Hook to access the `handleDownload` callback, which downloads a URL, a
 * `Blob` or bytes as a named file without leaving the page.
 * @returns The `handleDownload()` callback
 */
export default function useDownload() {
  /** Value of the nearest `DownloadProvider`, or `undefined` outside one. */
  const context = useContext(downloadContext);

  if (!context) {
    throw new Error(
      "`useDownload()` hook can only be used in the `<DownloadProvider>` component"
    );
  }

  return context.handleDownload;
}
