import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { act, cleanup, renderHook } from "../../../tests/utils/render";
import useGeoMapUserLocation from "./useGeoMapUserLocation";

/** Success callback the hook passed to the last `watchPosition`. */
let onSuccess: PositionCallback;
/** Error callback the hook passed to the last `watchPosition`. */
let onError: PositionErrorCallback | null | undefined;

/** Fake `watchPosition` that keeps the callbacks and returns watch 7. */
const watchPosition = vi.fn<Geolocation["watchPosition"]>((success, error) => {
  onSuccess = success;
  onError = error;
  return 7;
});
/** Fake `clearWatch`. */
const clearWatch = vi.fn<Geolocation["clearWatch"]>();

/**
 * Builds a browser position fix.
 *
 * @param heading - The direction of travel.
 * @returns The position.
 */
function position(heading: number | null = 90): GeolocationPosition {
  return {
    timestamp: 1000,
    coords: {
      latitude: 51.5,
      longitude: -0.1,
      accuracy: 12,
      heading,
      altitude: null,
      altitudeAccuracy: null,
      speed: null,
      toJSON: vi.fn(),
    },
    toJSON: vi.fn(),
  };
}

/**
 * Renders the hook.
 *
 * @param enabled - Whether to track the position.
 * @returns The rendered hook.
 */
function renderLocation(enabled?: boolean) {
  return renderHook(() => useGeoMapUserLocation(enabled));
}

describe("useGeoMapUserLocation", () => {
  beforeEach(() => {
    vi.stubGlobal("navigator", {
      ...navigator,
      geolocation: { watchPosition, clearWatch, getCurrentPosition: vi.fn() },
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("watches the position with high accuracy and reports it", () => {
    /** The rendered hook. */
    const { result } = renderLocation();
    expect(result.current).toEqual({ location: null });
    expect(watchPosition).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function),
      { enableHighAccuracy: true }
    );

    act(() => onSuccess(position()));
    expect(result.current).toEqual({
      location: {
        latitude: 51.5,
        longitude: -0.1,
        accuracy: 12,
        heading: 90,
        timestamp: 1000,
      },
    });
  });

  it.each([null, NaN])("leaves out a heading of %s", (heading) => {
    /** The rendered hook. */
    const { result } = renderLocation();
    act(() => onSuccess(position(heading)));
    expect(result.current.location?.heading).toBeUndefined();
  });

  it("reports an error and keeps the last position", () => {
    /** The rendered hook. */
    const { result } = renderLocation();
    act(() => onSuccess(position()));
    act(() =>
      onError?.({
        code: 1,
        message: "User denied Geolocation",
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      })
    );
    expect(result.current.error).toBe("User denied Geolocation");
    expect(result.current.location?.latitude).toBe(51.5);
  });

  it("does not track while disabled", () => {
    /** The rendered hook. */
    const { result } = renderLocation(false);
    expect(watchPosition).not.toHaveBeenCalled();
    expect(result.current).toEqual({ location: null });
  });

  it("stops watching and forgets the position when disabled", () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ enabled }) => useGeoMapUserLocation(enabled),
      { initialProps: { enabled: true } }
    );
    act(() => onSuccess(position()));

    rerender({ enabled: false });
    expect(clearWatch).toHaveBeenCalledWith(7);
    expect(result.current).toEqual({ location: null });

    rerender({ enabled: true });
    expect(result.current).toEqual({ location: null });
  });

  it("stops watching on unmount", () => {
    /** The rendered hook. */
    const { unmount } = renderLocation();
    unmount();
    expect(clearWatch).toHaveBeenCalledWith(7);
  });

  it("explains when the browser has no geolocation", () => {
    vi.stubGlobal("navigator", { ...navigator, geolocation: undefined });
    /** The rendered hook. */
    const { result } = renderLocation();
    expect(watchPosition).not.toHaveBeenCalled();
    expect(result.current).toEqual({
      location: null,
      error: "This browser cannot share your location here",
    });
  });
});
