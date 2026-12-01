import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import downloadContext, {
  DownloadContext,
} from "../../contexts/downloadContext";
import useDownload from "./useDownload";

describe("useDownload", () => {
  it("throws outside its provider", () => {
    expect(() => renderHook(() => useDownload())).toThrow(/useDownload/);
  });

  it("returns the download handler from the context", () => {
    /** The provided context value. */
    const value = {
      handleDownload: vi.fn(() => true),
    } satisfies DownloadContext;

    /**
     * Provides the context value.
     *
     * @param props - The children.
     * @returns The children inside the provider.
     */
    const wrapper = (props: PropsWithChildren) => (
      <downloadContext.Provider value={value}>
        {props.children}
      </downloadContext.Provider>
    );

    expect(renderHook(() => useDownload(), { wrapper }).result.current).toBe(
      value.handleDownload
    );
  });
});
