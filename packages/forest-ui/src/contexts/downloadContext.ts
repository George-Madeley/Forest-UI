import { createContext } from "react";

/**
 * Download context
 */
export interface DownloadContext {
  /**
   * Handles downloading files in Rect Router framework mode
   * @param link - The link to download the file from
   * @param filename - The name of the file to download
   * @returns - True if the `<Link />` component is mounted, false otherwise
   */
  handleDownload: (link: string, filename: string) => boolean;
}

/**
 * The download context
 */
const downloadContext = createContext<DownloadContext | undefined>(undefined);

export default downloadContext;
