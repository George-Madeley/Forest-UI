"use client";

import { createContext } from "react";

/**
 * What can be downloaded: a URL, a `Blob` (or `File`), or bytes.
 */
export type DownloadSource = string | Blob | BufferSource;

/**
 * Options of a download.
 */
export interface DownloadOptions {
  /**
   * The MIME type given to bytes, e.g. `"text/csv"`. Ignored for URLs and
   * blobs, which carry their own.
   */
  type?: string;
}

/**
 * A download handed to a {@link DownloadAdapter}: bytes have already become
 * a `Blob`.
 */
export interface DownloadFile {
  /**
   * The file's URL, or its contents.
   */
  source: string | Blob;
  /**
   * The name to save the file as.
   */
  filename: string;
}

/**
 * Saves a file in place of the browser's download, e.g. through Capacitor,
 * Electron or Tauri. Errors it throws are logged to the console.
 *
 * @param file - The file to save.
 */
export type DownloadAdapter = (file: DownloadFile) => void | Promise<void>;

/**
 * Download context
 */
export interface DownloadContext {
  // Method syntax keeps implementations taking only a URL string assignable.
  /**
   * Downloads a file without leaving the page.
   * @param source - The file's URL, a `Blob`, or bytes
   * @param filename - The name of the file to download
   * @param options - See {@link DownloadOptions}
   * @returns True once the download has started, false when the provider has
   * unmounted
   */
  handleDownload(
    source: DownloadSource,
    filename: string,
    options?: DownloadOptions
  ): boolean;
}

/**
 * The download context
 */
const downloadContext = createContext<DownloadContext | undefined>(undefined);

export default downloadContext;
