import { latLngBounds, Map as LeafletMap } from "leaflet";
import { useEffect } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import GeoMap from "../src/components/GeoMap";
import GeoMapDownloadControl, {
  GeoMapDownloadControlProps,
} from "../src/components/GeoMapDownloadControl";
import GeoMapOfflineList from "../src/components/GeoMapOfflineList";
import GeoMapRasterLayer from "../src/components/GeoMapRasterLayer";
import useGeoMap from "../src/hooks/useGeoMap";
import GeoMapProvider from "../src/providers/GeoMapProvider";
import { clearTiles, countTiles } from "../src/utils/geoMapTileStore";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
  within,
} from "./utils/render";

/** Waits out the offline list's change notice and 2 s refresh interval. */
const refreshWait = { timeout: 4000 };

/**
 * Reports the map once it exists.
 *
 * @param props - The callback.
 * @param props.onMap - Receives the map.
 * @returns Nothing.
 */
function MapCapture(props: { onMap: (map: LeafletMap) => void }) {
  /** The map. */
  const { map } = useGeoMap();
  /** The callback. */
  const { onMap } = props;
  useEffect(() => {
    if (map) onMap(map);
  }, [map, onMap]);
  return null;
}

/**
 * An app with a map that can be saved offline, a download control and a list
 * of saved maps beside it.
 *
 * @param props - The test's callbacks.
 * @param props.onMap - Receives the map.
 * @param props.onComplete - Receives each download's result.
 * @returns The app.
 */
function OfflineApp(props: {
  onMap: (map: LeafletMap) => void;
  onComplete: GeoMapDownloadControlProps["onComplete"];
}) {
  return (
    <GeoMapProvider>
      <GeoMap center={[51.5, -0.12]} zoom={10}>
        <GeoMapRasterLayer
          name="streets"
          offline="network-first"
          title="Streets"
          url="https://tiles.example/{z}/{x}/{y}.png"
        />
        <GeoMapDownloadControl
          defaultZoomRange={[10, 11]}
          onComplete={props.onComplete}
        />
      </GeoMap>
      <section aria-label="Saved maps">
        <GeoMapOfflineList showStorage={false} />
      </section>
      <MapCapture onMap={props.onMap} />
    </GeoMapProvider>
  );
}

afterEach(async () => {
  await clearTiles();
});

/**
 * Renders the app with its view narrowed to central London, where it needs
 * one tile at zoom 10 and one at zoom 11.
 *
 * @returns The map and the download callback.
 */
async function renderApp() {
  /** Receives the map. */
  const onMap = vi.fn<(map: LeafletMap) => void>();
  /** Receives each download's result. */
  const onComplete = vi.fn();
  renderWithProviders(<OfflineApp onComplete={onComplete} onMap={onMap} />);
  /** The map. */
  const map = await waitFor(() => {
    /** The reported map. */
    const reported = onMap.mock.lastCall?.[0];
    if (!reported) throw new Error("No map");
    return reported;
  });
  vi.spyOn(map, "getBounds").mockReturnValue(
    latLngBounds([51.5, -0.12], [51.5, -0.12])
  );
  return { map, onComplete };
}

/**
 * Opens the download panel.
 *
 * @returns The panel.
 */
async function openPanel() {
  await userEvent.click(
    screen.getByRole("button", { name: "Save map for offline use" })
  );
  return waitFor(() => {
    /** The panel. */
    const panel = document.querySelector<HTMLElement>(
      ".ForestGeoMapDownloadControl-panel"
    );
    if (!panel) throw new Error("No panel");
    return panel;
  });
}

describe("saving a map for offline use", () => {
  it("downloads the view, lists it, shows saved tiles offline, and deletes it", async () => {
    /** The tile server. */
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async () => new Response("png"));
    /** The map. */
    const { map } = await renderApp();
    /** The saved maps list. */
    const list = screen.getByRole("region", { name: "Saved maps" });
    await waitFor(() =>
      expect(list).toHaveTextContent("No maps saved for offline use.")
    );

    // Download the view at zoom 10 and 11.
    /** The download panel. */
    const panel = await openPanel();
    expect(panel).toHaveTextContent("Save for offline use: Streets");
    expect(panel).toHaveTextContent("2 tiles for the current view");
    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );

    await waitFor(() => expect(panel).toHaveTextContent("2 tiles saved"));
    expect(fetch.mock.calls.map(([url]) => url).toSorted()).toEqual([
      "https://tiles.example/10/511/340.png",
      "https://tiles.example/11/1023/681.png",
    ]);

    // The list beside the map shows the saved layer by its title.
    await waitFor(
      () => expect(list).toHaveTextContent("Streets2 tiles"),
      refreshWait
    );
    expect(list).toHaveTextContent("zoom 10–11");

    // Offline, the layer shows the saved copy of a tile the network can't load.
    await userEvent.keyboard("{Escape}");
    /** Creates object URLs for saved tiles. */
    const createObjectURL = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:saved-tile");
    vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
    /** The tile under the map's centre. */
    const tile = map
      .getContainer()
      .querySelector<HTMLImageElement>(
        'img[src="https://tiles.example/10/511/340.png"]'
      );
    if (!tile) throw new Error("No centre tile");
    tile.dispatchEvent(new Event("error"));
    await waitFor(() => expect(tile.src).toBe("blob:saved-tile"));
    expect(createObjectURL).toHaveBeenCalledOnce();

    // Deleting it from the list removes its tiles everywhere.
    await userEvent.click(
      within(list).getByRole("button", { name: "Delete Streets" })
    );
    expect(await countTiles("streets")).toBe(0);
    await waitFor(
      () => expect(list).toHaveTextContent("No maps saved for offline use."),
      refreshWait
    );
    expect(await openPanel()).toHaveTextContent("0 tiles saved");
  });

  it("skips tiles already saved when downloading again", async () => {
    /** The tile server. */
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async () => new Response("png"));
    /** The download callback. */
    const { onComplete } = await renderApp();
    /** The download panel. */
    const panel = await openPanel();
    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );
    await waitFor(() => expect(onComplete).toHaveBeenCalledOnce());

    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );

    await waitFor(() =>
      expect(onComplete).toHaveBeenLastCalledWith(
        expect.objectContaining({ done: 0, skipped: 2, total: 2 })
      )
    );
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
