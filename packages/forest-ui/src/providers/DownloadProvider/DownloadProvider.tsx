"use client";

import { PropsWithChildren, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router";

import downloadContext from "../../contexts/downloadContext";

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
 * file, pass in the file URL and the filename, the callback will do the rest.
 */
export default function DownloadProvider(props: PropsWithChildren) {
  /**
   * Reference to the Link element
   */
  const anchorRef = useRef<HTMLAnchorElement>(null);

  /**
   * Handles downloading the file form the given link.
   * @param link - the link to download the file from,
   * @param filename - the name of the file,
   * @returns true if the `<Link />` element is defined, false otherwise
   */
  const handleDownload = useCallback((link: string, filename: string) => {
    if (anchorRef.current) {
      anchorRef.current.href = link;
      anchorRef.current.download = filename;
      anchorRef.current.click();
      anchorRef.current.href = "";
      anchorRef.current.download = "";
      return true;
    }
    return false;
  }, []);

  /** Context value, stable for the provider's lifetime. */
  const value = useMemo(() => ({ handleDownload }), [handleDownload]);

  return (
    <downloadContext.Provider value={value}>
      {props.children}
      <Link ref={anchorRef} reloadDocument style={{ display: "none" }} to="" />
    </downloadContext.Provider>
  );
}
