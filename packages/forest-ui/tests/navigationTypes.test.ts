import { describe, expectTypeOf, it } from "vitest";

import { LayoutNavigation, NavigationPageItem } from "../src/types/navigation";

/** Routes of an app, static and dynamic. */
type AppRoute =
  | "/"
  | "/devices"
  | "/devices/:deviceId"
  | "/devices/:deviceId/logs/:logId";

describe("NavigationPageItem", () => {
  it("types a dynamic route's title by its own params", () => {
    expectTypeOf<NavigationPageItem<AppRoute>>().toExtend<{
      href: AppRoute;
    }>();

    /** Items of every kind of route. */
    const navigation: LayoutNavigation<AppRoute> = [
      { href: "/", title: "Home" },
      {
        href: "/devices",
        title: "Devices",
        children: [
          {
            href: "/devices/:deviceId",
            /**
             * Names the device.
             *
             * @param params - The route's params.
             * @param params.deviceId - The device's id.
             * @returns The title.
             */
            title: ({ deviceId }) => `Device ${deviceId}`,
          },
          {
            href: "/devices/:deviceId/logs/:logId",
            /**
             * Names the log and its device.
             *
             * @param params - The route's params.
             * @param params.deviceId - The device's id.
             * @param params.logId - The log's id.
             * @returns The title.
             */
            title: ({ deviceId, logId }) => `Log ${logId} of ${deviceId}`,
          },
        ],
      },
    ];
    expectTypeOf(navigation).toEqualTypeOf<LayoutNavigation<AppRoute>>();
  });

  it("rejects a function title on a static route, and unknown params", () => {
    /** A static route with a function title. */
    // @ts-expect-error A static route's title is a string.
    const staticItem: NavigationPageItem<AppRoute> = {
      href: "/devices",
      /**
       * A title that a static route can't have.
       *
       * @returns The title.
       */
      title: () => "Devices",
    };
    /** A dynamic route's title reading a param it doesn't have. */
    const dynamicItem: NavigationPageItem<AppRoute> = {
      href: "/devices/:deviceId",
      /**
       * A title reading a param the route doesn't have.
       *
       * @param params - The route's params.
       * @param params.logId - A param the route doesn't have.
       * @returns The title.
       */
      // @ts-expect-error `/devices/:deviceId` has no `logId`.
      title: ({ logId }) => `Log ${logId}`,
    };
    expectTypeOf([staticItem, dynamicItem]).toExtend<
      NavigationPageItem<AppRoute>[]
    >();
  });

  it("rejects an href outside the routes", () => {
    /** An item pointing at an unknown route. */
    const item: NavigationPageItem<AppRoute> = {
      // @ts-expect-error `/settings` isn't a route.
      href: "/settings",
      title: "Settings",
    };
    expectTypeOf(item).toExtend<NavigationPageItem<AppRoute>>();
  });

  it("collapses static routes into one item type", () => {
    /** The item type of the static routes alone. */
    type StaticItem = NavigationPageItem<"/" | "/devices">;
    expectTypeOf<StaticItem["href"]>().toEqualTypeOf<"/" | "/devices">();
    expectTypeOf<StaticItem["title"]>().toEqualTypeOf<string>();
  });

  it("keeps a plain string route's title open", () => {
    expectTypeOf<NavigationPageItem["href"]>().toEqualTypeOf<string>();
    expectTypeOf<NavigationPageItem<string>>().toExtend<{ title: unknown }>();
  });

  it("assigns items of a narrower route union to a wider one", () => {
    expectTypeOf<NavigationPageItem<"/" | "/devices">>().toExtend<
      NavigationPageItem<AppRoute>
    >();
    expectTypeOf<NavigationPageItem<AppRoute>>().toExtend<
      NavigationPageItem<string>
    >();
  });
});
