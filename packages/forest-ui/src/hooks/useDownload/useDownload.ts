"use client";

import { useContext } from "react";

import downloadContext from "../../contexts/downloadContext";

/**
 * Hook to access the `handleDownload` callback to handle file downloads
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
