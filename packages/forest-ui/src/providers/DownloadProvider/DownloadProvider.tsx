"use client";

import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { Link } from "react-router";

import downloadContext, {
  DownloadAdapter,
  DownloadFile,
  DownloadOptions,
  DownloadSource,
} from "../../contexts/downloadContext";

/**
 * How long an object URL made for a download stays valid. Revoking it at once
 * can cancel the download in some browsers; FileSaver.js waits 40 seconds.
 */
const revokeAfter = 40_000;

/**
 * Props of {@link DownloadProvider}.
 */
export interface DownloadProviderProps extends PropsWithChildren {
  /**
   * Saves files in place of the browser's download, e.g. in a Capacitor,
   * Electron or Tauri app. Pass `undefined` to use the browser.
   */
  adapter?: DownloadAdapter;
}

/**
 * React Router in framework mode has issues with download files as the standard
 * HTML anchor element (`<a />`) causes a redirect to the file URL. Using the
 * React Router provided solves this issue as it comes with props that can
 * prevent redirects, however, this component cannot be dynamically added to the
 * DOM like the anchor element. This Provider solves this issue.
 *
 * This Provider provides a `<Link />` component which the `handleDownload`
 * method uses to download the given file. Simply use the `useDownload()` hook
 * to get access to the `handleDownload()` callback. When you need to download a
 * file, pass in its URL, a `Blob` or bytes, and the filename; the callback will
 * do the rest. An `adapter` saves files another way, e.g. on a mobile device.
 *
 * @param props - See {@link DownloadProviderProps}.
 * @param props.adapter - Saves files in place of the browser's download.
 * @param props.children - The app.
 * @returns The children, with the hidden link.
 */
export default function DownloadProvider({
  adapter,
  children,
}: DownloadProviderProps) {
  /**
   * Reference to the Link element
   */
  const anchorRef = useRef<HTMLAnchorElement>(null);

  /** The latest adapter, so the handler stays stable. */
  const adapterRef = useRef(adapter);
  useEffect(() => {
    adapterRef.current = adapter;
  });

  /**
   * Downloads the file through the adapter, or the hidden link.
   * @param source - the file's URL, a `Blob`, or bytes,
   * @param filename - the name of the file,
   * @param options - the MIME type of bytes,
   * @returns true once the download has started, false when the `<Link />`
   * element is gone
   */
  const handleDownload = useCallback(
    (
      source: DownloadSource,
      filename: string,
      options: DownloadOptions = {}
    ) => {
      /** The file, with bytes as a `Blob`. */
      const file: DownloadFile = {
        source:
          typeof source === "string" || source instanceof Blob
            ? source
            : new Blob([source], { type: options.type }),
        filename,
      };
      if (!anchorRef.current) return false;
      if (adapterRef.current) {
        /** The adapter that saves this file. */
        const save = adapterRef.current;
        void (async () => save(file))().catch((error: unknown) =>
          console.error("DownloadProvider: adapter failed", error)
        );
        return true;
      }
      /** The link's target: the URL, or an object URL for the blob. */
      const href =
        typeof file.source === "string"
          ? file.source
          : URL.createObjectURL(file.source);
      anchorRef.current.href = href;
      anchorRef.current.download = filename;
      anchorRef.current.click();
      anchorRef.current.href = "";
      anchorRef.current.download = "";
      if (href !== file.source) {
        setTimeout(() => URL.revokeObjectURL(href), revokeAfter);
      }
      return true;
    },
    []
  );

  /** Context value, stable for the provider's lifetime. */
  const value = useMemo(() => ({ handleDownload }), [handleDownload]);

  return (
    <downloadContext.Provider value={value}>
      {children}
      <Link ref={anchorRef} reloadDocument style={{ display: "none" }} to="" />
    </downloadContext.Provider>
  );
}
