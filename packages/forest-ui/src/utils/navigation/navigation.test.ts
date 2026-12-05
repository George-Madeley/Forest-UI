import { describe, expect, it, vi } from "vitest";

import { LayoutNavigation, NavigationPageItem } from "../../types/navigation";
import {
  filterNavigation,
  getItemKind,
  getItemPath,
  getItemTitle,
  getRouteParams,
  hasSelectedNavigationChildren,
  isDynamicRoute,
  isDynamicSegment,
  isItemActive,
  isPageItem,
  matchesRoute,
  matchPath,
  resolveRoute,
} from "./navigation";

describe("isDynamicSegment", () => {
  it.each([":id", "$id", "[id]"])("accepts %s", (segment) => {
    expect(isDynamicSegment(segment)).toBe(true);
  });

  it.each(["id", ":", "$", "[]", "[...slug]", "[id"])(
    "rejects %s",
    (segment) => {
      expect(isDynamicSegment(segment)).toBe(false);
    }
  );
});

describe("isDynamicRoute", () => {
  it("is true when any segment is dynamic", () => {
    expect(isDynamicRoute("/devices/:deviceId/logs")).toBe(true);
  });

  it("is false for static and catch-all routes", () => {
    expect(isDynamicRoute("/devices")).toBe(false);
    expect(isDynamicRoute("/docs/[...slug]")).toBe(false);
  });
});

describe("matchesRoute", () => {
  it("compares static routes exactly", () => {
    expect(matchesRoute("/devices", "/devices")).toBe(true);
    expect(matchesRoute("/devices", "/devices/42")).toBe(false);
  });

  it("matches nested static paths with prefix", () => {
    expect(matchesRoute("/devices", "/devices/42", true)).toBe(true);
  });

  it("respects segment boundaries when matching static prefixes", () => {
    expect(matchesRoute("/devices", "/devices", true)).toBe(true);
    expect(matchesRoute("/devices", "/devices-old", true)).toBe(false);
    expect(matchesRoute("/devices/", "/devices/42", true)).toBe(true);
    expect(matchesRoute("/", "/devices", true)).toBe(true);
  });

  it("matches dynamic routes segment by segment", () => {
    expect(matchesRoute("/devices/:id", "/devices/42")).toBe(true);
    expect(matchesRoute("/devices/:id", "/devices/42/logs")).toBe(false);
    expect(matchesRoute("/devices/:id", "/devices")).toBe(false);
    expect(matchesRoute("/devices/:id", "/users/42")).toBe(false);
  });

  it("matches nested dynamic paths with prefix", () => {
    expect(matchesRoute("/devices/[id]", "/devices/42/logs", true)).toBe(true);
  });

  it("ignores leading, trailing and repeated slashes in dynamic routes", () => {
    expect(matchesRoute("/devices/:id", "//devices/42/")).toBe(true);
  });
});

describe("getRouteParams", () => {
  it("returns every param of every syntax by name", () => {
    expect(getRouteParams("/a/:one/b/$two/c/[three]", "/a/1/b/2/c/3")).toEqual({
      one: "1",
      two: "2",
      three: "3",
    });
  });

  it("resolves params from a nested pathname", () => {
    expect(getRouteParams("/devices/:id", "/devices/42/logs")).toEqual({
      id: "42",
    });
  });

  it("decodes values and keeps malformed ones as they are", () => {
    expect(getRouteParams("/u/:name", "/u/Jo%20Bloggs")).toEqual({
      name: "Jo Bloggs",
    });
    expect(getRouteParams("/u/:name", "/u/%E0%A4%A")).toEqual({
      name: "%E0%A4%A",
    });
  });

  it("returns undefined when the route doesn't match", () => {
    expect(getRouteParams("/devices/:id", "/users/42")).toBeUndefined();
  });

  it("returns an empty object for a matching static route", () => {
    expect(getRouteParams("/devices", "/devices/42")).toEqual({});
  });
});

describe("resolveRoute", () => {
  it("fills dynamic segments from the pathname", () => {
    expect(resolveRoute("/devices/:id", "/devices/42/logs")).toBe(
      "/devices/42"
    );
  });

  it("returns static and non-matching routes unchanged", () => {
    expect(resolveRoute("/devices", "/users")).toBe("/devices");
    expect(resolveRoute("/devices/:id", "/users/42")).toBe("/devices/:id");
  });
});

describe("item helpers", () => {
  /** A page item without an explicit kind. */
  const page: NavigationPageItem = { href: "/devices", title: "Devices" };

  it("getItemKind defaults to page", () => {
    expect(getItemKind(page)).toBe("page");
    expect(getItemKind({ kind: "divider" })).toBe("divider");
  });

  it("isPageItem is true only for page items", () => {
    expect(isPageItem(page)).toBe(true);
    expect(isPageItem({ kind: "header", title: "Section" })).toBe(false);
  });

  it("getItemPath returns the href", () => {
    expect(getItemPath(page)).toBe("/devices");
  });
});

describe("getItemTitle", () => {
  /** A dynamic page item whose title is computed from its params. */
  const dynamicItem: NavigationPageItem = {
    href: "/devices/:id",
    /**
     * Builds the title from the device id.
     *
     * @param params - The route params.
     * @returns The device title.
     */
    title: (params: Record<string, string>) => `Device ${params.id}`,
  };

  it("returns string titles of pages and subheaders", () => {
    expect(getItemTitle({ href: "/a", title: "A" })).toBe("A");
    expect(getItemTitle({ kind: "header", title: "Section" })).toBe("Section");
  });

  it("falls back to the href for a JavaScript caller that omits the title", () => {
    expect(getItemTitle({ href: "/a" } as NavigationPageItem)).toBe("/a");
  });

  it("resolves a function title from the pathname", () => {
    expect(getItemTitle(dynamicItem, "/devices/42/logs")).toBe("Device 42");
  });

  it("falls back to the href without a matching pathname", () => {
    expect(getItemTitle(dynamicItem)).toBe("/devices/:id");
    expect(getItemTitle(dynamicItem, "/users/42")).toBe("/devices/:id");
  });
});

describe("isItemActive", () => {
  it("matches exactly by default", () => {
    expect(isItemActive({ href: "/a", title: "A" }, "/a")).toBe(true);
    expect(isItemActive({ href: "/a", title: "A" }, "/a/b")).toBe(false);
  });

  it("supports prefix, RegExp and predicate matchers", () => {
    /** Predicate matcher that records its argument. */
    const predicate = vi.fn((pathname: string) => pathname === "/x");

    expect(
      isItemActive({ href: "/a", title: "A", match: "prefix" }, "/a/b")
    ).toBe(true);
    expect(
      isItemActive({ href: "/a", title: "A", match: /^\/b/ }, "/b/c")
    ).toBe(true);
    expect(
      isItemActive({ href: "/a", title: "A", match: predicate }, "/x")
    ).toBe(true);
    expect(predicate).toHaveBeenCalledWith("/x");
  });
});

/** A navigation tree with a subheader, a divider and nested pages. */
const navigation: LayoutNavigation = [
  { kind: "header", title: "Main" },
  { href: "/", title: "Home" },
  { kind: "divider" },
  {
    href: "/devices",
    title: "Devices",
    children: [
      { href: "/devices/:id", title: "Device" },
      {
        href: "/devices/settings",
        title: "Settings",
        children: [{ href: "/devices/settings/advanced", title: "Advanced" }],
      },
    ],
  },
];

describe("matchPath", () => {
  it("finds top-level and nested pages", () => {
    expect(matchPath(navigation, "/")?.title).toBe("Home");
    expect(matchPath(navigation, "/devices/42")?.title).toBe("Device");
    expect(matchPath(navigation, "/devices/settings/advanced")?.title).toBe(
      "Advanced"
    );
  });

  it("prefers a static sibling to a dynamic one", () => {
    expect(matchPath(navigation, "/devices/settings")?.title).toBe("Settings");
  });

  it("searches breadth-first, so a shallower match wins", () => {
    /** A prefix match at the top level and an exact one below it. */
    const nested: LayoutNavigation = [
      {
        href: "/a",
        title: "A",
        match: "prefix",
        children: [{ href: "/a/b", title: "B" }],
      },
    ];
    expect(matchPath(nested, "/a/b")?.title).toBe("A");
  });

  it("returns null when nothing matches", () => {
    expect(matchPath(navigation, "/missing")).toBeNull();
  });
});

describe("hasSelectedNavigationChildren", () => {
  /** The Devices item, which has nested children. */
  const devices = navigation[3] as NavigationPageItem;

  it("is true when a descendant matches the active path", () => {
    expect(hasSelectedNavigationChildren(devices, "/devices/42")).toBe(true);
    expect(
      hasSelectedNavigationChildren(devices, "/devices/settings/advanced")
    ).toBe(true);
  });

  it("is true when an active child has children of its own", () => {
    /** A parent whose only child has a child of its own. */
    const parent: NavigationPageItem = {
      href: "/devices",
      title: "Devices",
      children: [
        {
          href: "/devices/settings",
          title: "Settings",
          children: [{ href: "/devices/settings/advanced", title: "Advanced" }],
        },
      ],
    };
    expect(hasSelectedNavigationChildren(parent, "/devices/settings")).toBe(
      true
    );
  });

  it("is false without children, an active path or a match", () => {
    expect(hasSelectedNavigationChildren(devices, undefined)).toBe(false);
    expect(hasSelectedNavigationChildren(devices, "/users")).toBe(false);
    expect(
      hasSelectedNavigationChildren({ href: "/", title: "Home" }, "/")
    ).toBe(false);
  });
});

describe("filterNavigation", () => {
  it("removes failing pages and keeps subheaders and dividers", () => {
    /** Navigation without its dynamic routes. */
    const result = filterNavigation(
      navigation,
      (item) => !isDynamicRoute(item.href)
    );

    expect(result).toHaveLength(4);
    expect(
      (result[3] as NavigationPageItem).children?.map(
        (item) => (item as NavigationPageItem).href
      )
    ).toEqual(["/devices/settings"]);
  });

  it("turns a parent whose children are all removed into a leaf", () => {
    /** Navigation keeping only the top-level pages. */
    const result = filterNavigation(
      navigation,
      (item) => item.href.split("/").length <= 2
    );

    expect((result[3] as NavigationPageItem).children).toBeUndefined();
  });

  it("does not mutate the input", () => {
    /** Snapshot of the navigation before filtering. */
    const before = structuredClone(navigation);

    filterNavigation(navigation, () => false);

    expect(navigation).toEqual(before);
  });
});
