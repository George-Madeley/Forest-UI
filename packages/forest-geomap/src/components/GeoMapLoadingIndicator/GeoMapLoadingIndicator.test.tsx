import { createTheme } from "@mui/material/styles";
import { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderMap,
  RenderMapOptions,
  renderWithProviders,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapProvider from "../../providers/GeoMapProvider";
import GeoMap from "../GeoMap";
import GeoMapRasterLayer from "../GeoMapRasterLayer";
import GeoMapLoadingIndicator, {
  GeoMapLoadingIndicatorProps,
} from "./GeoMapLoadingIndicator";
import geoMapLoadingIndicatorClasses, {
  geoMapLoadingIndicatorName,
} from "./geoMapLoadingIndicatorClasses";

/** Two raster layers, which never finish loading tiles in jsdom. */
const layers = (
  <>
    <GeoMapRasterLayer name="streets" url="https://s/{z}/{x}/{y}.png" />
    <GeoMapRasterLayer
      base={false}
      name="roads"
      url="https://r/{z}/{x}/{y}.png"
    />
  </>
);

/**
 * Renders the indicator with layers in a map, and waits for them.
 *
 * @param props - Indicator props.
 * @param options - Options for {@link renderMap}.
 * @param children - The map's layers.
 * @returns The render result and helpers.
 */
async function renderIndicator(
  props: GeoMapLoadingIndicatorProps = {},
  options: RenderMapOptions = {},
  children: ReactNode = layers
) {
  /** The rendered map. */
  const rendered = renderMap(
    <>
      {children}
      <GeoMapLoadingIndicator {...props} />
    </>,
    options
  );
  await waitFor(() => expect(rendered.geoMap().map).not.toBeNull());

  /**
   * Fires a loading event on a registered layer.
   *
   * @param name - The layer's name.
   * @param type - `"loading"`, `"load"` or `"remove"`.
   */
  const fire = (name: string, type: "loading" | "load" | "remove") =>
    act(() => {
      rendered
        .geoMap()
        .layers.find((entry) => entry.name === name)
        ?.layer.fire(type);
    });

  /**
   * Returns the progress bar.
   *
   * @returns The bar, or `null`.
   */
  const bar = () => screen.queryByRole("progressbar");

  return { ...rendered, fire, bar };
}

describe("GeoMapLoadingIndicator", () => {
  it("shows nothing without layers", async () => {
    expect((await renderIndicator({}, {}, null)).bar()).toBeNull();
  });

  it("shows a bar along the top of the map while layers are loading", async () => {
    /** The rendered indicator. */
    const { bar, geoMap } = await renderIndicator();

    await waitFor(() => expect(bar()).not.toBeNull());
    expect(bar()?.parentElement).toBe(geoMap().map?.getContainer());
    expect(bar()).toHaveClass(
      geoMapLoadingIndicatorClasses.root,
      geoMapLoadingIndicatorClasses.positionTop
    );
    expect(bar()).toHaveStyle({ position: "absolute", top: "0px" });
  });

  it("hides once every layer has loaded", async () => {
    /** The rendered indicator. */
    const { bar, fire } = await renderIndicator();
    await waitFor(() => expect(bar()).not.toBeNull());

    fire("streets", "load");
    expect(bar()).not.toBeNull();

    fire("roads", "load");
    expect(bar()).toBeNull();
  });

  it("shows again when a layer starts loading", async () => {
    /** The rendered indicator. */
    const { bar, fire } = await renderIndicator();
    fire("streets", "load");
    fire("roads", "load");

    fire("roads", "loading");

    expect(bar()).not.toBeNull();
  });

  it("stops waiting for a layer that is removed while loading", async () => {
    /** The rendered indicator. */
    const { bar, fire } = await renderIndicator();
    fire("streets", "load");

    fire("roads", "remove");

    expect(bar()).toBeNull();
  });

  it("ignores layers that aren't on the map", async () => {
    /** The rendered indicator. */
    const { bar } = await renderIndicator(
      {},
      {},
      <GeoMapRasterLayer
        base={false}
        defaultVisible={false}
        name="roads"
        url="https://r/{z}/{x}/{y}.png"
      />
    );
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(bar()).toBeNull();
  });

  it("can run along the bottom of the map", async () => {
    /** The rendered indicator. */
    const { bar } = await renderIndicator({ position: "bottom" });

    await waitFor(() =>
      expect(bar()).toHaveClass(geoMapLoadingIndicatorClasses.positionBottom)
    );
    expect(bar()).toHaveStyle({ position: "absolute", bottom: "0px" });
  });

  it("renders in place with none", async () => {
    renderWithProviders(
      <GeoMapProvider>
        <GeoMap>{layers}</GeoMap>
        <section aria-label="Status">
          <GeoMapLoadingIndicator position="none" />
        </section>
      </GeoMapProvider>
    );

    expect((await screen.findByRole("progressbar")).parentElement).toBe(
      screen.getByRole("region", { name: "Status" })
    );
    expect(screen.getByRole("progressbar")).not.toHaveStyle({
      position: "absolute",
    });
  });

  it("uses the given colour, className and sx", async () => {
    /** The rendered indicator. */
    const { bar } = await renderIndicator({
      color: "secondary",
      className: "mine",
      sx: { height: "9px" },
    });

    await waitFor(() => expect(bar()).toHaveClass("mine"));
    expect(bar()).toHaveClass("MuiLinearProgress-colorSecondary");
    expect(bar()).toHaveStyle({ height: "9px" });
  });

  it("reads default props from the theme", async () => {
    /** The rendered indicator. */
    const { bar } = await renderIndicator(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapLoadingIndicatorName]: {
              defaultProps: { position: "bottom" },
            },
          },
        }),
      }
    );

    await waitFor(() =>
      expect(bar()).toHaveClass(geoMapLoadingIndicatorClasses.positionBottom)
    );
  });

  it("names the progress bar, or uses the given name", async () => {
    /** The rendered indicator. */
    const { fire, bar } = await renderIndicator();
    fire("streets", "loading");
    expect(bar()).toHaveAccessibleName("Loading map tiles");

    /** An indicator with its own name. */
    const named = await renderIndicator({ "aria-label": "Chargement" });
    named.fire("streets", "loading");
    expect(screen.getAllByRole("progressbar").at(-1)).toHaveAccessibleName(
      "Chargement"
    );
  });

  it("adds classes to its slots", async () => {
    await renderIndicator({ classes: { root: "mine", positionTop: "other" } });

    await waitFor(() =>
      expect(
        document.querySelector(`.${geoMapLoadingIndicatorClasses.root}`)
      ).toHaveClass("mine")
    );
    expect(
      document.querySelector(`.${geoMapLoadingIndicatorClasses.positionTop}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapLoadingIndicator accessibility", () => {
  it("has no violations while layers are loading", async () => {
    /** The rendered indicator. */
    const { bar } = await renderIndicator();
    await waitFor(() => expect(bar()).not.toBeNull());

    await expectNoA11yViolations();
  });
});
