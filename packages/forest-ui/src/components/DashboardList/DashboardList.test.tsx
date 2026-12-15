import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
  within,
} from "../../../tests/utils/render";
import dashboardContext, {
  DashboardContext,
  DashboardVariant,
  DrawerState,
} from "../../contexts/dashboardContext";
import { LayoutNavigation } from "../../types/navigation";
import { DashboardItemProps } from "../DashboardItem";
import dashboardItemClasses from "../DashboardItem/dashboardItemClasses";
import DashboardList, {
  DashboardListProps,
  DashboardListSlots,
} from "./DashboardList";
import dashboardListClasses, {
  dashboardListName,
} from "./dashboardListClasses";

/**
 * Builds the dashboard state for a drawer state.
 *
 * @param drawerState - The drawer state.
 * @param variant - The navigation's style.
 * @returns The dashboard state.
 */
const dashboard = (
  drawerState: DrawerState,
  variant?: DashboardVariant
): DashboardContext => ({
  variant,
  drawerState,
  viewport: "desktop",
  drawerExpanded: drawerState === "expanded",
  hasExpanded: true,
  hasCollapsed: true,
  hasTransitions: false,
  drawerMiniWidth: 84,
  drawerExpandedWidth: 320,
});

/** A navigation tree with a header, a divider and a parent page. */
const navigation: LayoutNavigation = [
  { kind: "header", title: "Main" },
  { href: "/", title: "Home" },
  { kind: "divider" },
  {
    href: "/devices",
    title: "Devices",
    children: [
      { href: "/devices/list", title: "List" },
      { href: "/devices/:id", title: "Device" },
    ],
  },
];

/**
 * Renders the list inside a dashboard, at a pathname.
 *
 * @param nav - The navigation to list.
 * @param options - The pathname, drawer state, extra props and theme.
 * @param options.pathname - The current pathname; `/` by default.
 * @param options.drawerState - The drawer state; expanded by default.
 * @param options.props - Extra list props.
 * @param options.theme - The theme to render in.
 * @param options.variant - The navigation's style.
 * @returns The link click callback.
 */
const renderList = (
  nav: LayoutNavigation,
  options: {
    pathname?: string;
    drawerState?: DrawerState;
    variant?: DashboardVariant;
    props?: Partial<Parameters<typeof DashboardList>[0]>;
    theme?: ReturnType<typeof createTheme>;
  } = {}
) => {
  /** Link click callback. */
  const onLinkClick = vi.fn();
  renderWithProviders(
    <dashboardContext.Provider
      value={dashboard(options.drawerState ?? "expanded", options.variant)}
    >
      <DashboardList
        navigation={nav}
        onLinkClick={onLinkClick}
        {...options.props}
      />
    </dashboardContext.Provider>,
    { router: { pathname: options.pathname ?? "/" }, theme: options.theme }
  );
  return onLinkClick;
};

/**
 * Gets the dashboard item element whose text is the title.
 *
 * @param title - The item's title.
 * @returns The item's root list element.
 */
const item = (title: string) =>
  screen
    .getAllByText(title)
    .map((element) => element.closest(`.${dashboardItemClasses.root}`))
    .find(Boolean);

/**
 * Gets the top-level list.
 *
 * @returns The list.
 */
const rootList = () =>
  document.querySelector(`.${dashboardListClasses.depth0}`);

describe("DashboardList", () => {
  it("throws outside a dashboard", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      renderWithProviders(
        <DashboardList navigation={navigation} onLinkClick={() => {}} />
      )
    ).toThrow(/Dashboard/);
  });

  it("renders headers in the theme's secondary text colour", () => {
    renderList(navigation);

    expect(screen.getByText("Main")).toHaveStyle({
      color: createTheme().palette.text.secondary,
    });
  });

  it("renders headers as in the standard variant with the rail variant", () => {
    renderList(navigation, { variant: "rail" });

    expect(rootList()).toHaveClass(dashboardListClasses.variantRail);
    expect(screen.getByText("Main")).toHaveStyle({
      color: createTheme().palette.text.secondary,
      fontSize: "12px",
      fontWeight: "700",
      paddingLeft: "16px",
    });
  });

  it("centres the rail's headers in the mini rail", () => {
    renderList(navigation, { drawerState: "mini", variant: "rail" });

    expect(screen.getByText("Main")).toHaveStyle({ textAlign: "center" });
  });

  it("gives the divider's list item no line height", () => {
    renderList(navigation);

    expect(
      rootList()?.querySelector(`.${dashboardListClasses.divider}`)
        ?.parentElement
    ).toHaveStyle({ lineHeight: "0px" });
  });

  it("renders headers, dividers and pages", () => {
    renderList(navigation);

    expect(screen.getByText("Main")).toHaveClass(dashboardListClasses.header);
    expect(
      rootList()?.querySelector(`.${dashboardListClasses.divider}`)
    ).not.toBeNull();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Devices" })).toBeInTheDocument();
    expect(rootList()).toHaveClass(
      dashboardListClasses.root,
      dashboardListClasses.sizeMedium
    );
  });

  it("renders every child of the list as a list item", () => {
    renderList(navigation);

    expect(
      [...(rootList()?.children ?? [])].map((child) => child.tagName)
    ).toEqual(["LI", "LI", "LI", "LI"]);
  });

  it("leaves out hidden pages and dynamic routes", () => {
    /**
     * Hides its page.
     *
     * @returns Always true.
     */
    const hideAlways = () => true;
    renderList(
      [
        { href: "/a", title: "Shown" },
        { href: "/b", title: "Hidden", hidden: true },
        { href: "/c", title: "Hidden by function", hidden: hideAlways },
        { href: "/d/:id", title: "Dynamic" },
      ],
      { pathname: "/a" }
    );

    expect(screen.getByText("Shown")).toBeInTheDocument();
    expect(screen.queryByText("Hidden")).toBeNull();
    expect(screen.queryByText("Hidden by function")).toBeNull();
    expect(screen.queryByText("Dynamic")).toBeNull();
  });

  it("renders a parent whose children are all filtered out as a link", () => {
    renderList([
      {
        href: "/devices",
        title: "Devices",
        children: [{ href: "/devices/:id", title: "Device" }],
      },
    ]);

    expect(screen.getByRole("link", { name: "Devices" })).toBeInTheDocument();
  });

  it.each([
    ["true", true],
    ["a reason", "Coming soon"],
    ["a function", () => true],
  ] as const)("disables a page whose disabled is %s", (_case, disabled) => {
    renderList([{ href: "/a", title: "Page", disabled }]);

    expect(item("Page")).toHaveClass(dashboardItemClasses.disabled);
  });

  it("selects the active page", () => {
    renderList(navigation, { pathname: "/" });

    expect(item("Home")).toHaveClass(dashboardItemClasses.selected);
    expect(item("Devices")).not.toHaveClass(dashboardItemClasses.selected);
  });

  it("expands the parent of the active page, and collapses it on click", async () => {
    renderList(navigation, { pathname: "/devices/list" });
    expect(screen.getByText("List")).toBeInTheDocument();
    expect(item("List")).toHaveClass(dashboardItemClasses.selected);

    await userEvent.click(screen.getByRole("button", { name: "Devices" }));

    await waitFor(() => expect(screen.queryByText("List")).toBeNull());
  });

  it("expands a defaultExpanded parent, and toggles parents on click", async () => {
    renderList([
      {
        href: "/a",
        title: "Open",
        defaultExpanded: true,
        children: [{ href: "/a/1", title: "Open child" }],
      },
      {
        href: "/b",
        title: "Closed",
        children: [{ href: "/b/1", title: "Closed child" }],
      },
    ]);
    expect(screen.getByText("Open child")).toBeInTheDocument();
    expect(screen.queryByText("Closed child")).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "Closed" }));

    expect(screen.getByText("Closed child")).toBeInTheDocument();
  });

  it("calls onLinkClick for pages, not for parents", async () => {
    /** Link click callback. */
    const onLinkClick = renderList(navigation);

    await userEvent.click(screen.getByRole("button", { name: "Devices" }));
    expect(onLinkClick).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("link", { name: "Home" }));
    expect(onLinkClick).toHaveBeenCalledOnce();
  });

  it("renders nested lists one level deeper", () => {
    renderList(navigation, { pathname: "/devices/list" });

    expect(
      screen.getByText("List").closest(`.${dashboardListClasses.root}`)
    ).toHaveClass(dashboardListClasses.depth1);
  });

  it("fills the rail in the mini drawer, so a scrollbar can't clip it", () => {
    renderList(navigation, { pathname: "/", drawerState: "mini" });

    expect(screen.getAllByRole("list")[0]).toHaveStyle({ width: "100%" });
  });

  it("selects a parent in the mini drawer when a child is active", () => {
    renderList(navigation, { pathname: "/devices/list", drawerState: "mini" });

    expect(
      within(rootList() as HTMLElement)
        .getAllByText("Devices")
        .map((element) => element.closest(`.${dashboardItemClasses.root}`))[0]
    ).toHaveClass(dashboardItemClasses.selected);
  });

  it("passes hideIcons and size to the items", () => {
    renderList(navigation, { props: { hideIcons: true, size: "small" } });

    expect(rootList()).toHaveClass(
      dashboardListClasses.hiddenIcons,
      dashboardListClasses.sizeSmall
    );
    expect(item("Home")).toHaveClass(
      dashboardItemClasses.hideIcons,
      dashboardItemClasses.sizeSmall
    );
  });

  it("renders pages with the dashboardItem slot, at every depth", () => {
    /**
     * Replacement item that renders its title.
     *
     * @param props - The item props.
     * @returns The title in a list item.
     */
    function CustomItem(props: DashboardItemProps) {
      return (
        <li data-testid="custom">
          {typeof props.item.title === "string" ? props.item.title : ""}
          {props.item.children &&
            props.renderNestedNavigation(props.item.children)}
        </li>
      );
    }

    renderList(navigation, {
      pathname: "/devices/list",
      props: { slots: { dashboardItem: CustomItem } },
    });

    expect(
      screen
        .getAllByTestId("custom")
        .map((element) => element.firstChild?.textContent)
    ).toEqual(["Home", "Devices", "List"]);
  });

  it("gives hidden and disabled predicates the current pathname", () => {
    /** Records the pathnames the predicates receive. */
    const hidden = vi.fn(() => false);
    /** Records the pathnames the predicates receive. */
    const disabled = vi.fn(() => false);
    renderList(
      [
        { href: "/", title: "Home", hidden, disabled },
        {
          href: "/devices",
          title: "Devices",
          children: [{ href: "/devices/:id", title: "Device" }],
        },
      ],
      { pathname: "/devices/42" }
    );

    expect(hidden).toHaveBeenCalledWith({ pathname: "/devices/42" });
    expect(disabled).toHaveBeenCalledWith({ pathname: "/devices/42" });
  });

  it("gives predicates the pathname when no item matches", () => {
    /** Records the pathnames the predicate receives. */
    const hidden = vi.fn(() => false);
    renderList([{ href: "/", title: "Home", hidden }], {
      pathname: "/settings",
    });

    expect(hidden).toHaveBeenCalledWith({ pathname: "/settings" });
  });

  it("tests custom matchers against the pathname", () => {
    /** Custom matcher that records what it is given. */
    const match = vi.fn((pathname: string) => pathname === "/reports/2024");
    renderList(
      [
        { href: "/", title: "Home" },
        { href: "/reports", title: "Reports", match },
      ],
      { pathname: "/reports/2024" }
    );

    expect(match).toHaveBeenCalledWith("/reports/2024");
    expect(
      screen
        .getByRole("link", { name: "Reports" })
        .closest(`.${dashboardItemClasses.root}`)
    ).toHaveClass(dashboardItemClasses.selected);
  });

  it("exports its props and slots types", () => {
    expectTypeOf<DashboardListProps["navigation"]>().toEqualTypeOf<
      LayoutNavigation<string>
    >();
    expectTypeOf<DashboardListSlots>().toHaveProperty("dashboardItem");
  });

  it("passes other props and the ref to the root", () => {
    /** Ref for the list. */
    const ref = createRef<HTMLUListElement>();

    renderWithProviders(
      <dashboardContext.Provider value={dashboard("expanded")}>
        <DashboardList
          className="mine"
          id="nav"
          navigation={navigation}
          onLinkClick={() => {}}
          ref={ref}
        />
      </dashboardContext.Provider>
    );

    expect(ref.current).toBe(rootList());
    expect(rootList()).toHaveAttribute("id", "nav");
    expect(rootList()).toHaveClass(dashboardListClasses.root, "mine");
  });

  it("reads default props from the theme", () => {
    renderList(navigation, {
      theme: createTheme({
        components: {
          [dashboardListName]: { defaultProps: { size: "small" } },
        },
      }),
    });

    expect(rootList()).toHaveClass(dashboardListClasses.sizeSmall);
  });

  describe("accessibility", () => {
    it("has no violations with the active page's parent expanded", async () => {
      renderList(navigation, { pathname: "/devices/list" });

      await expectNoA11yViolations();
    });

    it("has no violations in the mini drawer", async () => {
      renderList(navigation, { pathname: "/", drawerState: "mini" });

      await expectNoA11yViolations();
    });

    it("has no violations with the rail variant", async () => {
      renderList(navigation, { pathname: "/devices/list", variant: "rail" });

      await expectNoA11yViolations();
    });

    it("has no violations with a mini drawer flyout open", async () => {
      renderList(navigation, { pathname: "/", drawerState: "mini" });

      await userEvent.click(screen.getByRole("button", { name: "Devices" }));
      expect(screen.getByText("List")).toBeInTheDocument();

      await expectNoA11yViolations();
    });
  });

  it("adds classes to its slots", () => {
    renderList(navigation, {
      props: { classes: { root: "mine", header: "other" } },
    });

    expect(document.querySelector(`.${dashboardListClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${dashboardListClasses.header}`)
    ).toHaveClass("other");
  });

  it("adds classes to nested lists", () => {
    renderList(navigation, {
      pathname: "/devices/list",
      props: { classes: { depth1: "nested" } },
    });

    expect(
      screen.getByText("List").closest(`.${dashboardListClasses.root}`)
    ).toHaveClass("nested");
  });
});
