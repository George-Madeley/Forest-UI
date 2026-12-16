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
 * Downloads files in a React Router app in framework mode. There, clicking a
 * plain `<a download>` isn't intercepted by React Router, so the browser
 * navigates to the file's URL instead of downloading it. React Router's
 * `<Link reloadDocument>` downloads it, but unlike an anchor it can't be
 * created and clicked from JavaScript: it must already be mounted. This
 * provider mounts a hidden `<Link />`, which `handleDownload` points at each
 * file and clicks. It needs a React Router router.
 *
 * Get the callback with the `useDownload()` hook, and pass it the file's
 * URL, a `Blob` or bytes, and the filename. An `adapter` saves files another
 * way, e.g. on a mobile device.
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
