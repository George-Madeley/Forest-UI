import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import RemoteIcon, { RemoteIconPath } from "./RemoteIcon";
import remoteIconClasses from "./remoteIconClasses";

/** URL of the icon in the tests. */
const url = "https://icons.example/device.svg";

/** An SVG with two paths, one with a fill rule. */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" />
  <path d="M12 2L2 22h20z" fill-rule="evenodd" />
</svg>`;

/**
 * Makes `fetch` answer every request with the given body and status.
 *
 * @param body - The response body.
 * @param status - The response status.
 * @returns The `fetch` mock.
 */
const mockFetch = (body: string, status = 200) => {
  /** The `fetch` mock. */
  const fetchMock = vi.fn(async () => new Response(body, { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

/**
 * Gets the drawn paths.
 *
 * @returns The `d` and `fill-rule` attributes of each path.
 */
const drawnPaths = () =>
  [...document.querySelectorAll(`.${remoteIconClasses.root} path`)].map(
    (path) => [path.getAttribute("d"), path.getAttribute("fill-rule")]
  );

describe("RemoteIcon", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows loading, then draws the paths of the fetched SVG", async () => {
    mockFetch(svg);
    renderWithProviders(
      <RemoteIcon loading={<span>Loading</span>} url={url} />
    );

    expect(screen.getByText("Loading")).toBeInTheDocument();
    await vi.waitFor(() => expect(drawnPaths()).toHaveLength(2));
    expect(drawnPaths()).toEqual([
      ["M0 0h24v24H0z", null],
      ["M12 2L2 22h20z", "evenodd"],
    ]);
    expect(screen.queryByText("Loading")).toBeNull();
  });

  it.each([
    ["the request fails", "", 404],
    ["the SVG has no paths", "<svg xmlns='http://www.w3.org/2000/svg' />", 200],
    ["the SVG is invalid", "<svg", 200],
  ])("renders the fallback when %s", async (_, body, status) => {
    mockFetch(body, status);
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderWithProviders(
      <RemoteIcon fallback={<span>No icon</span>} url={url} />
    );

    expect(await screen.findByText("No icon")).toBeInTheDocument();
    expect(drawnPaths()).toEqual([]);
  });

  it("reads a cached icon without fetching it", () => {
    /** The `fetch` mock. */
    const fetchMock = mockFetch(svg);
    /** A cache that already holds the icon. */
    const cache = new Map<string, RemoteIconPath[] | null>([
      [url, [{ d: "M1 1h2v2H1z" }]],
    ]);

    renderWithProviders(<RemoteIcon cache={cache} url={url} />);

    expect(drawnPaths()).toEqual([["M1 1h2v2H1z", null]]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("stores the fetched icon in the cache", async () => {
    mockFetch(svg);
    /** The cache the icon is stored in. */
    const cache = new Map<string, RemoteIconPath[] | null>();

    renderWithProviders(<RemoteIcon cache={cache} url={url} />);

    await vi.waitFor(() => expect(cache.get(url)).toHaveLength(2));
  });

  it("forwards the ref and keeps the consumer's className", async () => {
    mockFetch(svg);
    /** Ref for the icon. */
    const ref = createRef<SVGSVGElement>();

    renderWithProviders(<RemoteIcon className="mine" ref={ref} url={url} />);

    await vi.waitFor(() => expect(ref.current).not.toBeNull());
    expect(ref.current).toHaveClass(remoteIconClasses.root, "mine");
  });

  it("adds classes to its slots", async () => {
    mockFetch(svg);
    renderWithProviders(<RemoteIcon classes={{ root: "mine" }} url={url} />);

    await vi.waitFor(() =>
      expect(document.querySelector(`.${remoteIconClasses.root}`)).toHaveClass(
        "mine"
      )
    );
  });
});

describe("RemoteIcon accessibility", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("has no violations as a decorative icon", async () => {
    mockFetch(svg);
    renderWithProviders(<RemoteIcon url={url} />);
    await vi.waitFor(() => expect(drawnPaths()).toHaveLength(2));

    await expectNoA11yViolations();
  });

  it("has no violations with a title, which names it", async () => {
    mockFetch(svg);
    renderWithProviders(<RemoteIcon titleAccess="Device" url={url} />);

    expect(
      await screen.findByRole("img", { name: "Device" })
    ).toBeInTheDocument();
    await expectNoA11yViolations();
  });
});
