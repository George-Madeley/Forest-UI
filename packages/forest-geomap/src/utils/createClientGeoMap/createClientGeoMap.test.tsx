import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import createClientGeoMap from "./createClientGeoMap";

/** A stand-in for a module whose default export renders a map. */
function Map(props: { label: string }) {
  return <p>Map of {props.label}</p>;
}

describe("createClientGeoMap", () => {
  it("renders only the fallback on the server, without loading the map", () => {
    /** Imports the map's module. */
    const load = vi.fn(() => Promise.resolve({ default: Map }));
    /** The wrapped map. */
    const ClientMap = createClientGeoMap(load, { fallback: <p>Loading</p> });

    /** The server-rendered markup. */
    const html = renderToString(<ClientMap label="London" />);

    expect(html).toContain("Loading");
    expect(html).not.toContain("Map of");
    expect(load).not.toHaveBeenCalled();
  });

  it("loads the map in the browser and passes the props on", async () => {
    /** The wrapped map. */
    const ClientMap = createClientGeoMap(
      () => Promise.resolve({ default: Map }),
      { fallback: <p>Loading</p> }
    );

    await act(async () => {
      render(<ClientMap label="London" />);
    });

    expect(await screen.findByText("Map of London")).toBeInTheDocument();
    expect(screen.queryByText("Loading")).not.toBeInTheDocument();
  });

  it("renders nothing by default until the map loads", () => {
    /** The wrapped map. */
    const ClientMap = createClientGeoMap(() => new Promise<never>(() => {}));

    /** The rendered result. */
    const { container } = render(<ClientMap />);

    expect(container).toBeEmptyDOMElement();
  });
});
