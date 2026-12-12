import { createTheme, Theme } from "@mui/material/styles";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import {
  clearTiles,
  countTiles,
  GeoMapNewTile,
  putTiles,
} from "../../utils/geoMapTileStore";
import GeoMapRasterLayer from "../GeoMapRasterLayer";
import GeoMapOfflineList, { GeoMapOfflineListProps } from "./GeoMapOfflineList";
import geoMapOfflineListClasses, {
  geoMapOfflineListName,
} from "./geoMapOfflineListClasses";

/** Waits out the list's 250 ms change notice and 2 s refresh interval. */
const refreshWait = { timeout: 4000 };

afterEach(async () => {
  await clearTiles();
  vi.unstubAllGlobals();
});

/**
 * Creates a tile to save.
 *
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @param bytes - Size of the tile data.
 * @returns The tile.
 */
const tile = (layer: string, z: number, bytes: number): GeoMapNewTile => ({
  layer,
  z,
  x: 0,
  y: 0,
  url: `https://t/${layer}/${z}/0/0.png`,
  data: new Blob(["x".repeat(bytes)]),
});

/** Saves two streets tiles and two satellite tiles. */
const saveLayers = () =>
  putTiles([
    tile("streets", 10, 1000),
    tile("streets", 12, 536),
    tile("satellite", 8, 2 * 1024 * 1024),
    tile("satellite", 9, 1024 * 1024),
  ]);

/**
 * Renders the list outside a map, and waits for it to read the store.
 *
 * @param props - List props.
 * @param theme - Theme to render in.
 * @returns The render result.
 */
async function renderList(props: GeoMapOfflineListProps = {}, theme?: Theme) {
  /** The rendered list. */
  const rendered = renderWithProviders(<GeoMapOfflineList {...props} />, {
    theme,
  });
  await waitFor(() =>
    expect(
      rendered.container.querySelector(
        `.${geoMapOfflineListClasses.item}, .${geoMapOfflineListClasses.empty}`
      )
    ).not.toBeNull()
  );
  return rendered;
}

/**
 * Returns the saved layers' titles and details.
 *
 * @param container - The rendered container.
 * @returns One `[title, details]` pair per layer.
 */
const items = (container: HTMLElement) =>
  [...container.querySelectorAll(`.${geoMapOfflineListClasses.item}`)].map(
    (item) =>
      [...item.querySelectorAll(".MuiListItemText-root > *")].map(
        (part) => part.textContent
      )
  );

describe("GeoMapOfflineList", () => {
  it("says when nothing is saved", async () => {
    /** The rendered list. */
    const { container } = await renderList();

    expect(
      container.querySelector(`.${geoMapOfflineListClasses.empty}`)
    ).toHaveTextContent("No maps saved for offline use.");
    expect(container.querySelector("ul")).toBeNull();
  });

  it("lists each saved layer with its tiles, size and zoom levels", async () => {
    await saveLayers();
    /** The rendered list. */
    const { container } = await renderList();

    expect(items(container)).toEqual([
      ["satellite", "2 tiles \u00B7 3 MiB \u00B7 zoom 8\u20139"],
      ["streets", "2 tiles \u00B7 1.5 KiB \u00B7 zoom 10\u201312"],
    ]);
  });

  it("says 1 tile, not 1 tiles", async () => {
    await putTiles([tile("streets", 8, 3)]);
    /** The rendered list. */
    const { container } = await renderList();

    expect(items(container)).toEqual([
      ["streets", "1 tile \u00B7 3 B \u00B7 zoom 8\u20138"],
    ]);
  });

  it("shows registered layers by their titles", async () => {
    await saveLayers();
    /** The rendered map. */
    const { container } = renderMap(
      <>
        <GeoMapRasterLayer
          name="streets"
          title="Streets"
          url="https://s/{z}.png"
        />
        <GeoMapOfflineList />
      </>
    );

    await waitFor(() =>
      expect(items(container).map(([title]) => title)).toEqual([
        "satellite",
        "Streets",
      ])
    );
  });

  it("deletes a layer's saved tiles", async () => {
    await saveLayers();
    /** The rendered list. */
    const { container } = await renderList();

    await userEvent.click(
      screen.getByRole("button", { name: "Delete streets" })
    );

    expect(await countTiles("streets")).toBe(0);
    expect(await countTiles("satellite")).toBe(2);
    await waitFor(
      () =>
        expect(items(container).map(([title]) => title)).toEqual(["satellite"]),
      refreshWait
    );
  });

  it("follows tiles saved while it is shown", async () => {
    /** The rendered list. */
    const { container } = await renderList();

    await saveLayers();

    await waitFor(() => expect(items(container)).toHaveLength(2), refreshWait);
  });

  it("refreshes again when tiles change during a refresh", async () => {
    /** Ends the first, slow storage estimate. */
    let finish = () => {};
    /** The browser's storage estimate; the first call waits for `finish`. */
    const estimate = vi.fn(megabyteOfTwoGigabytes).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          /** Resolves the slow estimate. */
          finish = () => resolve({ usage: 0, quota: 1 });
        })
    );
    vi.stubGlobal("navigator", { storage: { estimate } });
    /** The rendered list. */
    const { container } = renderWithProviders(<GeoMapOfflineList />);

    await saveLayers();
    await new Promise((resolve) => setTimeout(resolve, 2500));
    finish();

    await waitFor(() => expect(items(container)).toHaveLength(2), refreshWait);
    expect(estimate).toHaveBeenCalledTimes(2);
  }, 10000);

  it("shows the browser's storage usage", async () => {
    vi.stubGlobal("navigator", {
      storage: { estimate: megabyteOfTwoGigabytes },
    });
    /** The rendered list. */
    const { container } = await renderList();

    await waitFor(() =>
      expect(
        container.querySelector(`.${geoMapOfflineListClasses.storage}`)
      ).toHaveTextContent("Using 1 MiB of 2 GiB browser storage")
    );
  });

  it("hides the storage usage when asked, or when the browser doesn't report it", async () => {
    /** The list without a storage estimate. */
    const { container, unmount } = await renderList();
    expect(
      container.querySelector(`.${geoMapOfflineListClasses.storage}`)
    ).toBeNull();
    unmount();

    vi.stubGlobal("navigator", {
      storage: { estimate: megabyteOfTwoGigabytes },
    });
    /** The list with storage hidden. */
    const hidden = await renderList({ showStorage: false });
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(
      hidden.container.querySelector(`.${geoMapOfflineListClasses.storage}`)
    ).toBeNull();
  });

  it("uses the given labels", async () => {
    await saveLayers();
    /** The rendered list. */
    const { container } = await renderList({
      labels: {
        details: germanDetails,
        delete: germanDelete,
      },
    });

    expect(items(container)[1]).toEqual(["streets", "2 Kacheln"]);
    expect(
      screen.getByRole("button", { name: "streets l\u00F6schen" })
    ).toBeInTheDocument();
  });

  it("applies className and sx to the root", async () => {
    /** The rendered list. */
    const { container } = await renderList({
      className: "mine",
      sx: { margin: "7px" },
    });
    /** The root. */
    const root = container.querySelector(`.${geoMapOfflineListClasses.root}`);

    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    /** The rendered list. */
    const { container } = await renderList(
      {},
      createTheme({
        components: {
          [geoMapOfflineListName]: {
            defaultProps: { labels: { empty: "Nichts gespeichert." } },
          },
        },
      })
    );

    expect(container).toHaveTextContent("Nichts gespeichert.");
  });

  it("adds classes to its slots", async () => {
    await renderList({ classes: { root: "mine", empty: "other" } });

    expect(
      document.querySelector(`.${geoMapOfflineListClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapOfflineListClasses.empty}`)
    ).toHaveClass("other");
  });
});

/**
 * Reports 1 MB used of a 2 GB quota, as a browser's storage estimate.
 *
 * @returns The estimate.
 */
async function megabyteOfTwoGigabytes() {
  return { usage: 1024 * 1024, quota: 2 * 1024 ** 3 };
}

/**
 * Describes a saved layer in German.
 *
 * @param layer - The saved layer.
 * @param layer.count - Its number of tiles.
 * @returns The description.
 */
function germanDetails(layer: { count: number }) {
  return `${layer.count} Kacheln`;
}

/**
 * Labels a delete button in German.
 *
 * @param title - The layer's title.
 * @returns The label.
 */
function germanDelete(title: string) {
  return `${title} l\u00F6schen`;
}

describe("GeoMapOfflineList accessibility", () => {
  it("has no violations when nothing is saved", async () => {
    await renderList();

    await expectNoA11yViolations();
  });

  it("has no violations with saved layers", async () => {
    await saveLayers();
    await renderList();

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderList({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapOfflineListClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
