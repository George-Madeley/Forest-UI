import { PropsWithChildren } from "react";
import { describe, expect, it } from "vitest";

import { createTestRouter, renderHook } from "../../../tests/utils/render";
import RouterProvider from "../../providers/RouterProvider";
import { LayoutNavigation } from "../../types/navigation";
import useActivePage from "./useActivePage";

/** A navigation tree with nested and dynamic pages. */
const navigation: LayoutNavigation = [
  { kind: "header", title: "Main" },
  { href: "/", title: "Home" },
  {
    href: "/devices",
    title: "Devices",
    children: [
      {
        href: "/devices/:id",
        /**
         * Builds the title from the device id.
         *
         * @param params - The route params.
         * @returns The device title.
         */
        title: (params: Record<string, string>) => `Device ${params.id}`,
      },
    ],
  },
];

/**
 * Renders the hook with a router at the given pathname.
 *
 * @param pathname - The current pathname.
 * @returns The render result.
 */
const renderAt = (pathname: string) => {
  /** Router at the pathname. */
  const router = createTestRouter({ pathname });

  /**
   * Provides the router.
   *
   * @param props - The children.
   * @returns The children inside the router provider.
   */
  const wrapper = (props: PropsWithChildren) => (
    <RouterProvider router={router}>{props.children}</RouterProvider>
  );

  return renderHook(() => useActivePage(navigation), { wrapper });
};

describe("useActivePage", () => {
  it("returns the matching top-level page", () => {
    expect(renderAt("/").result.current).toEqual({
      title: "Home",
      href: "/",
      breadcrumbs: [navigation[1]],
    });
  });

  it("returns a nested page with its breadcrumbs and resolved title", () => {
    /** The active page. */
    const page = renderAt("/devices/42").result.current;

    expect(page?.title).toBe("Device 42");
    expect(page?.href).toBe("/devices/:id");
    expect(page?.breadcrumbs.map(({ href }) => href)).toEqual([
      "/devices",
      "/devices/:id",
    ]);
  });

  it("returns null when no page matches", () => {
    expect(renderAt("/missing").result.current).toBeNull();
  });

  it("uses / without a router", () => {
    expect(
      renderHook(() => useActivePage(navigation)).result.current?.title
    ).toBe("Home");
  });

  it("keeps the same object while the navigation and pathname are unchanged", () => {
    /** The rendered hook. */
    const { result, rerender } = renderAt("/devices");
    /** The active page from the first render. */
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });
});
