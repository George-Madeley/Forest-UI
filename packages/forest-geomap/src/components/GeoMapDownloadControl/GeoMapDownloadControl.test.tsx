import { createTheme } from "@mui/material/styles";
import { latLngBounds } from "leaflet";
import { createRef, ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  userEvent,
  waitFor,
  within,
} from "../../../tests/utils/render";
import { countOfflineTiles, GeoMapBounds } from "../../utils/geoMapTiles";
import { clearTiles, countTiles, putTile } from "../../utils/geoMapTileStore";
import GeoMapRasterLayer from "../GeoMapRasterLayer";
import GeoMapDownloadControl, {
  GeoMapDownloadControlProps,
} from "./GeoMapDownloadControl";
import geoMapDownloadControlClasses, {
  geoMapDownloadControlName,
} from "./geoMapDownloadControlClasses";

/** Greater London, the stubbed view. */
const london: GeoMapBounds = [
  [51.28, -0.51],
  [51.69, 0.33],
];

/** An offline-capable base layer. */
const streets = (
  <GeoMapRasterLayer
    name="streets"
    offline="cache-first"
    title="Streets"
    url="https://t/{z}/{x}/{y}.png"
  />
);

/**
 * Counts the tiles of the London view between two zoom levels.
 *
 * @param minZoom - Lowest zoom level.
 * @param maxZoom - Highest zoom level.
 * @returns The number of tiles.
 */
const londonTiles = (minZoom: number, maxZoom: number) =>
  countOfflineTiles(
    {
      tileSize: 256,
      zoomOffset: 0,
      minZoom: 0,
      maxZoom: 18,
      getTileUrl: String,
    },
    london,
    minZoom,
    maxZoom
  );

/**
 * Describes a tile count in German.
 *
 * @param count - The number of tiles.
 * @returns The description.
 */
const germanTiles = (count: number) => `${count} Kacheln`;

afterEach(async () => {
  await clearTiles();
});

/**
 * Renders the control with a layer in a map whose view is London, and opens
 * its panel.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @param layers - The map's layers.
 * @returns The render result and the panel.
 */
async function openPanel(
  props: GeoMapDownloadControlProps = {},
  options: RenderMapOptions = {},
  layers: ReactNode = streets
) {
  /** The rendered map. */
  const rendered = renderMap(
    <>
      {layers}
      <GeoMapDownloadControl {...props} />
    </>,
    options
  );
  await waitFor(() => expect(rendered.geoMap().layers).not.toEqual([]));
  /** The map. */
  const map = rendered.geoMap().map;
  if (!map) throw new Error("No map");
  /** Returns the stubbed view. */
  const getBounds = vi
    .spyOn(map, "getBounds")
    .mockReturnValue(latLngBounds(...london));

  await userEvent.click(
    screen.getByRole("button", {
      name: props.labels?.button ?? "Save map for offline use",
    })
  );
  /** The panel. */
  const panel = await waitFor(() => {
    /** The panel element. */
    const element = document.querySelector<HTMLElement>(
      `.${geoMapDownloadControlClasses.panel}`
    );
    if (!element) throw new Error("No panel");
    return element;
  });
  return { ...rendered, map, getBounds, panel };
}

/**
 * Answers every tile request with a small image.
 *
 * @returns The fetch spy.
 */
const serveTiles = () =>
  vi
    .spyOn(globalThis, "fetch")
    .mockImplementation(async () => new Response("png"));

describe("GeoMapDownloadControl", () => {
  it("shows the layer, the zoom range and the tiles the view needs", async () => {
    /** The open panel. */
    const { panel } = await openPanel();

    expect(panel).toHaveTextContent("Save for offline use: Streets");
    expect(panel).toHaveTextContent("Zoom levels: 10–12");
    expect(panel).toHaveTextContent(
      `${londonTiles(10, 12).toLocaleString()} tiles for the current view`
    );
    await waitFor(() => expect(panel).toHaveTextContent("0 tiles saved"));
  });

  it("explains when the layer can't be saved", async () => {
    /** The open panel. */
    const { panel } = await openPanel(
      {},
      {},
      <GeoMapRasterLayer name="live" title="Live" url="https://l/{z}.png" />
    );

    expect(panel).toHaveTextContent(
      "This layer can't be saved for offline use."
    );
    expect(within(panel).queryByRole("button")).toBeNull();
  });

  it("downloads the view's tiles and reports when done", async () => {
    /** The fetch spy. */
    const fetch = serveTiles();
    /** Completion callback. */
    const onComplete = vi.fn();
    /** The open panel. */
    const { panel } = await openPanel({ onComplete });
    /** Tiles in the view. */
    const total = londonTiles(10, 12);

    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );

    await waitFor(() =>
      expect(onComplete).toHaveBeenCalledExactlyOnceWith({
        done: total,
        skipped: 0,
        failed: 0,
        total,
        cancelled: false,
      })
    );
    expect(fetch).toHaveBeenCalledTimes(total);
    expect(panel).toHaveTextContent(`${total} of ${total}`);
    expect(await countTiles("streets")).toBe(total);
    await waitFor(() =>
      expect(panel).toHaveTextContent(`${total} tiles saved`)
    );
  });

  it("shows progress and lets the download be cancelled", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(
      (_url, init) =>
        new Promise((_resolve, reject) =>
          init?.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason)
          )
        )
    );
    /** Completion callback. */
    const onComplete = vi.fn();
    /** The open panel. */
    const { panel } = await openPanel({ onComplete });

    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );
    await waitFor(() =>
      expect(
        screen
          .getByRole("button", {
            name: "Save map for offline use",
            hidden: true,
          })
          .querySelector(".MuiCircularProgress-root")
      ).not.toBeNull()
    );
    expect(
      within(panel).getByRole("button", { name: "Delete saved" })
    ).toBeDisabled();

    await userEvent.click(
      within(panel).getByRole("button", { name: "Cancel" })
    );

    await waitFor(() =>
      expect(onComplete).toHaveBeenCalledWith(
        expect.objectContaining({ cancelled: true, done: 0 })
      )
    );
    expect(
      within(panel).getByRole("button", { name: "Download" })
    ).toBeEnabled();
  });

  it("refuses downloads larger than maxTiles", async () => {
    /** The open panel. */
    const { panel } = await openPanel({ maxTiles: 5 });

    expect(panel).toHaveTextContent(
      "Too many tiles. Zoom in or choose fewer zoom levels (maximum 5)."
    );
    expect(
      within(panel).getByRole("button", { name: "Download" })
    ).toBeDisabled();
  });

  it("changes the zoom range with the slider", async () => {
    /** The open panel. */
    const { panel } = await openPanel();
    /** The slider's upper thumb. */
    const [, upper] = within(panel).getAllByRole("slider");

    act(() => upper.focus());
    await userEvent.keyboard("{ArrowRight}");

    expect(panel).toHaveTextContent("Zoom levels: 10–13");
    expect(panel).toHaveTextContent(
      `${londonTiles(10, 13).toLocaleString()} tiles for the current view`
    );
  });

  it("keeps the zoom range within the map's zoom limits", async () => {
    expect(
      (await openPanel({ defaultZoomRange: [0, 25] })).panel
    ).toHaveTextContent("Zoom levels: 2–18");
  });

  it("names the zoom slider's thumbs", async () => {
    /** The open panel. */
    const { panel } = await openPanel();

    expect(
      within(panel).getByRole("slider", { name: "Lowest zoom level" })
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("slider", { name: "Highest zoom level" })
    ).toBeInTheDocument();
  });

  it("opens its panel as a dialog labelled by its title", async () => {
    /** The open panel. */
    await openPanel();
    /** The button that opens the panel. */
    const button = screen.getByRole("button", {
      hidden: true,
      name: "Save map for offline use",
    });

    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("dialog", { name: "Save for offline use: Streets" })
    ).toBeInTheDocument();
  });

  it("announces the tile count in a live region", async () => {
    /** The open panel. */
    const { panel } = await openPanel();

    expect(
      within(panel)
        .getAllByRole("status")
        .some((region) =>
          region.textContent?.includes("tiles for the current view")
        )
    ).toBe(true);
  });

  it("says 1 tile, not 1 tiles", async () => {
    await putTile({
      layer: "streets",
      z: 2,
      x: 2,
      y: 1,
      url: "https://t/2/2/1.png",
      data: new Blob(["png"]),
    });
    /** The open panel, for an area that needs one tile at zoom 2. */
    const { panel, map, getBounds } = await openPanel({
      defaultZoomRange: [2, 2],
    });
    getBounds.mockReturnValue(latLngBounds([51.5, 0.1], [51.6, 0.2]));
    act(() => {
      map.fire("moveend");
    });

    expect(panel).toHaveTextContent("1 tile for the current view");
    await waitFor(() => expect(panel).toHaveTextContent("1 tile saved"));
  });

  it("follows changes to the map's zoom limits while open", async () => {
    /** The open panel. */
    const { panel, map } = await openPanel();
    /** The slider's upper thumb. */
    const upper = () =>
      within(panel).getByRole("slider", { name: "Highest zoom level" });
    expect(upper()).toHaveAttribute("aria-valuemax", "18");
    await waitFor(() => expect(panel).toHaveTextContent("tiles saved"));

    act(() => {
      map.setMaxZoom(11);
    });

    expect(upper()).toHaveAttribute("aria-valuemax", "11");
    expect(panel).toHaveTextContent("Zoom levels: 10–11");
  });

  it("follows the map's view while open", async () => {
    /** The open panel. */
    const { panel, map, getBounds } = await openPanel({
      defaultZoomRange: [10, 10],
    });
    expect(panel).toHaveTextContent("9 tiles for the current view");

    getBounds.mockReturnValue(latLngBounds([51.5, -0.12], [51.5, 0.5]));
    act(() => {
      map.fire("moveend");
    });

    await waitFor(() =>
      expect(panel).toHaveTextContent("3 tiles for the current view")
    );
  });

  it("deletes the layer's saved tiles", async () => {
    // Far from the view, so the cache-first layer doesn't load them.
    for (const x of [0, 1])
      await putTile({
        layer: "streets",
        z: 10,
        x,
        y: 0,
        url: `https://t/10/${x}/0.png`,
        data: new Blob(["png"]),
      });
    /** The open panel. */
    const { panel } = await openPanel();
    await waitFor(() => expect(panel).toHaveTextContent("2 tiles saved"));

    await userEvent.click(
      within(panel).getByRole("button", { name: "Delete saved" })
    );

    await waitFor(() => expect(panel).toHaveTextContent("0 tiles saved"));
    expect(await countTiles()).toBe(0);
    expect(
      within(panel).getByRole("button", { name: "Delete saved" })
    ).toBeDisabled();
  });

  it("saves the named layer", async () => {
    /** The open panel. */
    const { panel } = await openPanel(
      { layer: "roads" },
      {},
      <>
        {streets}
        <GeoMapRasterLayer
          base={false}
          name="roads"
          offline="network-first"
          title="Roads"
          url="https://r/{z}/{x}/{y}.png"
        />
      </>
    );

    expect(panel).toHaveTextContent("Save for offline use: Roads");
  });

  it("uses the given labels and icon", async () => {
    /** The open panel. */
    const { panel } = await openPanel({
      icon: <svg data-testid="icon" />,
      labels: {
        button: "Offline speichern",
        title: "Offline",
        zoom: "Zoomstufen",
        tiles: germanTiles,
        download: "Herunterladen",
      },
    });

    expect(panel).toHaveTextContent("Offline: Streets");
    expect(panel).toHaveTextContent("Zoomstufen: 10–12");
    expect(panel).toHaveTextContent(`${londonTiles(10, 12)} Kacheln`);
    expect(
      within(panel).getByRole("button", { name: "Herunterladen" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Offline speichern", hidden: true })
    ).toContainElement(screen.getByTestId("icon"));
  });

  it("sits in the top-right corner by default, with its classes", async () => {
    await openPanel({ className: "mine", sx: { margin: "7px" } });
    /** The button. */
    const button = screen.getByRole("button", {
      name: "Save map for offline use",
      hidden: true,
    });
    /** The root. */
    const root = button.closest(`.${geoMapDownloadControlClasses.root}`);

    expect(button.closest(".leaflet-top.leaflet-right")).not.toBeNull();
    expect(button).toHaveClass(geoMapDownloadControlClasses.button);
    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    expect(
      (
        await openPanel(
          {},
          {
            theme: createTheme({
              components: {
                [geoMapDownloadControlName]: {
                  defaultProps: { defaultZoomRange: [5, 6] },
                },
              },
            }),
          }
        )
      ).panel
    ).toHaveTextContent("Zoom levels: 5–6");
  });

  it("adds classes to its slots", async () => {
    await openPanel({ classes: { root: "mine", panel: "other" } });

    expect(
      document.querySelector(`.${geoMapDownloadControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapDownloadControlClasses.panel}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapDownloadControl accessibility", () => {
  it("has no violations when closed", async () => {
    renderMap(
      <>
        {streets}
        <GeoMapDownloadControl />
      </>
    );
    await screen.findByRole("button", { name: "Save map for offline use" });

    await expectNoA11yViolations();
  });

  it("has no violations with its panel open", async () => {
    await openPanel();

    await expectNoA11yViolations();
  });

  it("has no violations while downloading", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(
      (_url, init) =>
        new Promise((_resolve, reject) =>
          init?.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason)
          )
        )
    );
    /** The open panel. */
    const { panel } = await openPanel();
    await userEvent.click(
      within(panel).getByRole("button", { name: "Download" })
    );
    await within(panel).findByRole("button", { name: "Cancel" });

    await expectNoA11yViolations();

    await userEvent.click(
      within(panel).getByRole("button", { name: "Cancel" })
    );
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await openPanel({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapDownloadControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
