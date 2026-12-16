import { createTheme } from "@mui/material/styles";
import { createRef, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  createTestRouter,
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import dashboardContext, {
  DashboardContext,
  DashboardMiniLabel,
  DashboardVariant,
  DrawerState,
} from "../../contexts/dashboardContext";
import { NavigationPageItem } from "../../types/navigation";
import DashboardItem, { DashboardItemProps } from "./DashboardItem";
import dashboardItemClasses, {
  dashboardItemName,
} from "./dashboardItemClasses";

/**
 * Builds the dashboard state for a drawer state.
 *
 * @param drawerState - The drawer state.
 * @param variant - The navigation's style.
 * @param miniLabel - Where the mini rail shows titles.
 * @returns The dashboard state.
 */
const dashboard = (
  drawerState: DrawerState,
  variant?: DashboardVariant,
  miniLabel?: DashboardMiniLabel
): DashboardContext => ({
  variant,
  miniLabel,
  drawerState,
  viewport: "desktop",
  drawerExpanded: drawerState === "expanded",
  hasExpanded: true,
  hasCollapsed: true,
  hasTransitions: false,
  drawerMiniWidth: 84,
  drawerExpandedWidth: 320,
});

/** A page with children. */
const parent: NavigationPageItem = {
  href: "/devices",
  title: "Device settings",
  children: [{ href: "/devices/list", title: "List" }],
};

/**
 * Renders an item in a list, inside a dashboard.
 *
 * @param item - The navigation item.
 * @param options - The drawer state, extra props and render options.
 * @param options.drawerState - The drawer state; expanded by default.
 * @param options.props - Extra item props.
 * @param options.theme - The theme to render in.
 * @param options.variant - The navigation's style.
 * @param options.miniLabel - Where the mini rail shows titles.
 * @returns The click callback and the stub router.
 */
const renderItem = (
  item: NavigationPageItem,
  options: {
    drawerState?: DrawerState;
    variant?: DashboardVariant;
    miniLabel?: DashboardMiniLabel;
    props?: Partial<DashboardItemProps>;
    theme?: ReturnType<typeof createTheme>;
  } = {}
) => {
  /** Click callback. */
  const onClick = vi.fn();
  /** The stub router. */
  const router = createTestRouter();
  renderWithProviders(
    <dashboardContext.Provider
      value={dashboard(
        options.drawerState ?? "expanded",
        options.variant,
        options.miniLabel
      )}
    >
      <ul>
        <DashboardItem
          depth={0}
          id="item"
          item={item}
          onClick={onClick}
          renderNestedNavigation={(children): ReactNode => (
            <span>Nested: {children.length}</span>
          )}
          {...options.props}
        />
      </ul>
    </dashboardContext.Provider>,
    { router, theme: options.theme }
  );
  return { onClick, router };
};

/**
 * Gets the item's root list element.
 *
 * @returns The root.
 */
const root = () => document.querySelector(`.${dashboardItemClasses.root}`);

describe("DashboardItem", () => {
  describe("in the expanded drawer", () => {
    it("renders a page as a link with its icon and title", () => {
      renderItem({
        href: "/devices",
        title: "Devices",
        icon: <svg data-testid="icon" />,
      });

      /** The link. */
      const link = screen.getByRole("link", { name: "Devices" });
      expect(link).toHaveAttribute("href", "/devices");
      expect(link).toHaveClass(dashboardItemClasses.button);
      expect(screen.getByTestId("icon").parentElement).toHaveClass(
        dashboardItemClasses.icon
      );
      expect(screen.getByText("Devices")).toHaveClass(
        dashboardItemClasses.text
      );
    });

    it("navigates through the router and calls onClick", () => {
      /** The callback and router. */
      const { onClick, router } = renderItem({
        href: "/devices",
        title: "Devices",
      });

      fireEvent.click(screen.getByRole("link"));

      expect(onClick).toHaveBeenCalledExactlyOnceWith("item", {
        href: "/devices",
        title: "Devices",
      });
      expect(router.navigate).toHaveBeenCalledWith("/devices", {
        history: undefined,
      });
    });

    it("prefers an explicit href", () => {
      renderItem(
        { href: "/devices", title: "Devices" },
        { props: { href: "/devices?page=2" } }
      );

      expect(screen.getByRole("link")).toHaveAttribute(
        "href",
        "/devices?page=2"
      );
    });

    it("opens external links in a new tab, as a plain anchor", () => {
      /** The router. */
      const { router } = renderItem({
        href: "https://example.com",
        title: "Docs",
      });

      /** The link. */
      const link = screen.getByRole("link", { name: "Docs" });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      fireEvent.click(link);
      expect(router.navigate).not.toHaveBeenCalled();
    });

    it("lets the item override target and rel", () => {
      renderItem({
        href: "https://example.com",
        title: "Docs",
        target: "_self",
        rel: "external",
      });

      expect(screen.getByRole("link")).toHaveAttribute("target", "_self");
      expect(screen.getByRole("link")).toHaveAttribute("rel", "external");
    });

    it("renders the badge and action", () => {
      renderItem({
        href: "/devices",
        title: "Devices",
        badge: <span>12</span>,
        action: <span>Act</span>,
      });

      expect(screen.getByText("12")).toBeInTheDocument();
      expect(screen.getByText("Act")).toBeInTheDocument();
    });

    it("marks the item selected and disabled", () => {
      renderItem(
        { href: "/devices", title: "Devices" },
        { props: { selected: true, disabled: true } }
      );

      /** The item's button, whichever element it renders as. */
      const button = document.querySelector(`.${dashboardItemClasses.button}`);
      expect(root()).toHaveClass(
        dashboardItemClasses.selected,
        dashboardItemClasses.disabled
      );
      expect(button).toHaveClass("Mui-selected", "Mui-disabled");
    });

    it("marks the selected link as the current page", () => {
      renderItem(
        { href: "/devices", title: "Devices" },
        { props: { selected: true } }
      );

      expect(screen.getByRole("link", { name: "Devices" })).toHaveAttribute(
        "aria-current",
        "page"
      );
    });

    it("leaves aria-current off an unselected link", () => {
      renderItem({ href: "/devices", title: "Devices" });

      expect(screen.getByRole("link", { name: "Devices" })).not.toHaveAttribute(
        "aria-current"
      );
    });

    it("doesn't navigate from a disabled item", () => {
      /** The callback and router. */
      const { onClick, router } = renderItem(
        { href: "/devices", title: "Devices" },
        { props: { disabled: true } }
      );
      /** The item's button, whichever element it renders as. */
      const button = document.querySelector<HTMLElement>(
        `.${dashboardItemClasses.button}`
      )!;

      expect(button).not.toHaveAttribute("href");
      fireEvent.click(button);

      expect(router.navigate).not.toHaveBeenCalled();
      expect(onClick).not.toHaveBeenCalled();
    });

    it("hides the icon with hideIcons", () => {
      renderItem(
        {
          href: "/devices",
          title: "Devices",
          icon: <svg data-testid="icon" />,
        },
        { props: { hideIcons: true } }
      );

      expect(screen.queryByTestId("icon")).toBeNull();
      expect(root()).toHaveClass(dashboardItemClasses.hideIcons);
    });

    it.each([
      [undefined, dashboardItemClasses.sizeMedium],
      ["small", dashboardItemClasses.sizeSmall],
    ] as const)("applies the class for size %s", (size, className) => {
      renderItem({ href: "/devices", title: "Devices" }, { props: { size } });

      expect(root()).toHaveClass(className);
    });

    it("renders a parent as a button that shows its children when expanded", async () => {
      /** The callback. */
      const { onClick } = renderItem(parent, { props: { expanded: true } });

      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.getByText("Nested: 1")).toBeInTheDocument();

      await userEvent.click(
        screen.getByRole("button", { name: "Device settings" })
      );
      expect(onClick).toHaveBeenCalledWith("item", parent);
    });

    it("nests an expanded parent's children in a list item of their own", () => {
      renderItem(parent, { props: { expanded: true } });

      expect(
        screen.getByText("Nested: 1").closest(".MuiCollapse-root")
      ).toHaveProperty("tagName", "LI");
    });

    it("hides a collapsed parent's children", () => {
      renderItem(parent);

      expect(screen.queryByText("Nested: 1")).toBeNull();
    });
  });

  describe("in the mini drawer", () => {
    it("shows the title under the icon, and initials without an icon", () => {
      renderItem(
        { href: "/devices", title: "Device settings" },
        {
          drawerState: "mini",
        }
      );

      expect(screen.getByText("DS")).toHaveClass(dashboardItemClasses.avatar);
      expect(screen.getByText("Device settings")).toHaveClass(
        dashboardItemClasses.title
      );
    });

    it("draws the initials in a colour that contrasts with their circle", () => {
      renderItem(
        { href: "/devices", title: "Device settings" },
        { drawerState: "mini" }
      );
      /** The initials' computed style. */
      const style = getComputedStyle(screen.getByText("DS"));

      expect(style.color).not.toBe("");
      expect(style.color).not.toBe(style.backgroundColor);
      expect(style.backgroundColor).not.toBe("currentcolor");
    });

    it("leaves the initials out of the accessible name", () => {
      renderItem(
        { href: "/devices", title: "Device settings" },
        { drawerState: "mini" }
      );

      expect(
        screen.getByRole("link", { name: "Device settings" })
      ).toBeInTheDocument();
    });

    it("opens a parent's flyout on click, and closes it on Escape", async () => {
      /** The callback. */
      const { onClick } = renderItem(parent, { drawerState: "mini" });
      /** The parent's button. */
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-haspopup", "true");
      expect(button).toHaveAttribute("aria-expanded", "false");

      await userEvent.click(button);
      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByText("Nested: 1").parentElement).toHaveClass(
        dashboardItemClasses.nestedPopover
      );
      expect(onClick).not.toHaveBeenCalled();

      await userEvent.keyboard("{Escape}");
      expect(button).toHaveAttribute("aria-expanded", "false");
    });

    it("opens the flyout on hover and closes it when the pointer leaves", async () => {
      renderItem(parent, { drawerState: "mini" });

      await userEvent.hover(screen.getByRole("button"));
      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-expanded",
        "true"
      );

      await userEvent.unhover(screen.getByRole("button"));
      await waitFor(() =>
        expect(screen.getByRole("button")).toHaveAttribute(
          "aria-expanded",
          "false"
        )
      );
    });

    it("renders popover items with their text, like the expanded drawer", () => {
      renderItem(
        { href: "/devices", title: "Devices" },
        { drawerState: "mini", props: { isPopover: true } }
      );

      expect(screen.getByText("Devices")).toHaveClass(
        dashboardItemClasses.text
      );
      expect(root()).toHaveClass(dashboardItemClasses.popover);
    });
  });

  describe("with the rail variant", () => {
    it("marks the selected item with a bar on its edge", () => {
      renderItem(
        { href: "/devices", title: "Devices" },
        { variant: "rail", props: { selected: true } }
      );

      expect(root()).toHaveClass(dashboardItemClasses.variantRail);
      expect(root()).toHaveStyle({ paddingLeft: "8px", paddingRight: "0px" });
      expect(screen.getByRole("link")).toHaveStyle({
        borderRadius: "8px 0 0 8px",
        height: "48px",
      });
      /** The CSS rules emotion inserted. */
      const css = [...document.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules])
        .map((rule) => rule.cssText)
        .join("\n");
      expect(css).toMatch(
        /\.Mui-selected::after \{[^}]*background-color: rgb\(25, 118, 210\)/
      );
      expect(screen.getByRole("link")).toHaveStyle({
        backgroundColor: "rgba(25, 118, 210, 0.1)",
      });
    });

    it("shows the title under the icon in the mini rail by default", () => {
      renderItem(
        { href: "/devices", title: "Device settings", icon: <svg /> },
        { drawerState: "mini", variant: "rail" }
      );

      expect(screen.getByText("Device settings")).toHaveStyle({
        position: "absolute",
        fontSize: "10px",
      });
      expect(screen.getByRole("link")).toHaveStyle({ height: "60px" });
    });

    it("shows only the icon in the mini rail, with the title as a tooltip", async () => {
      renderItem(
        { href: "/devices", title: "Device settings", icon: <svg /> },
        { drawerState: "mini", variant: "rail", miniLabel: "tooltip" }
      );
      /** The item's link. */
      const link = screen.getByRole("link", { name: "Device settings" });

      expect(screen.getByText("Device settings")).toHaveClass(
        dashboardItemClasses.title
      );
      expect(screen.getByText("Device settings")).toHaveStyle({
        position: "absolute",
        width: "1px",
      });

      await userEvent.hover(link);

      expect(await screen.findByRole("tooltip")).toHaveTextContent(
        "Device settings"
      );
    });

    it("shows no tooltip in the expanded drawer", async () => {
      renderItem({ href: "/devices", title: "Devices" }, { variant: "rail" });

      await userEvent.hover(screen.getByRole("link"));

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("opens a parent's flyout instead of a tooltip in the mini rail", async () => {
      renderItem(parent, {
        drawerState: "mini",
        variant: "rail",
        miniLabel: "tooltip",
      });

      await userEvent.click(screen.getByRole("button"));

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-expanded",
        "true"
      );
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });
  });

  it("shows mini rail titles as tooltips in the standard variant too", async () => {
    renderItem(
      { href: "/devices", title: "Device settings", icon: <svg /> },
      { drawerState: "mini", miniLabel: "tooltip" }
    );

    expect(screen.getByRole("link")).toHaveStyle({ height: "48px" });

    await userEvent.hover(screen.getByRole("link"));

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Device settings"
    );
  });

  it("passes other props and the ref to the root", () => {
    /** Ref for the list item. */
    const ref = createRef<HTMLLIElement>();

    renderWithProviders(
      <dashboardContext.Provider value={dashboard("expanded")}>
        <ul>
          <DashboardItem
            className="mine"
            data-testid="row"
            depth={0}
            id="item"
            item={{ href: "/devices", title: "Devices" }}
            onClick={() => {}}
            ref={ref}
            renderNestedNavigation={() => null}
          />
        </ul>
      </dashboardContext.Provider>
    );

    expect(ref.current).toBe(root());
    expect(screen.getByTestId("row")).toBe(root());
    expect(root()).toHaveClass(dashboardItemClasses.root, "mine");
  });

  it("reads default props from the theme", () => {
    renderItem(
      { href: "/devices", title: "Devices" },
      {
        theme: createTheme({
          components: {
            [dashboardItemName]: { defaultProps: { size: "small" } },
          },
        }),
      }
    );

    expect(root()).toHaveClass(dashboardItemClasses.sizeSmall);
  });

  it("adds classes to its slots", () => {
    renderItem(
      { href: "/devices", title: "Devices" },
      { props: { classes: { root: "mine", button: "other" } } }
    );

    expect(document.querySelector(`.${dashboardItemClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${dashboardItemClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("DashboardItem accessibility", () => {
  it("has no violations as a page in the expanded drawer", async () => {
    renderItem(
      { href: "/devices", title: "Device settings" },
      { props: { selected: true } }
    );

    await expectNoA11yViolations();
  });

  it("has no violations as an expanded parent", async () => {
    renderItem(parent, { props: { expanded: true } });

    await expectNoA11yViolations();
  });

  it("has no violations in the mini drawer", async () => {
    renderItem(
      { href: "/devices", title: "Device settings" },
      { drawerState: "mini" }
    );

    await expectNoA11yViolations();
  });

  it("has no violations as a selected page in the rail", async () => {
    renderItem(
      { href: "/devices", title: "Devices" },
      { variant: "rail", props: { selected: true } }
    );

    await expectNoA11yViolations();
  });

  it("has no violations in the rail's mini rail, with its tooltip open", async () => {
    renderItem(
      { href: "/devices", title: "Device settings" },
      { drawerState: "mini", variant: "rail", miniLabel: "tooltip" }
    );

    await userEvent.hover(screen.getByRole("link"));
    await screen.findByRole("tooltip");

    await expectNoA11yViolations();
  });

  it("has no violations with a mini drawer flyout open", async () => {
    renderItem(parent, { drawerState: "mini" });

    await userEvent.click(screen.getByRole("button"));

    await expectNoA11yViolations();
  });
});
