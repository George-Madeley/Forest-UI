import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import useDashboard from "../../hooks/useDashboard";
import { LayoutNavigation } from "../../types/navigation";
import DashboardLayout, {
  DashboardLayoutProps,
  dashboardLayoutToolbarHeightVar,
} from "./DashboardLayout";
import dashboardLayoutClasses, {
  dashboardLayoutName,
} from "./dashboardLayoutClasses";

/** A small navigation tree. */
const navigation: LayoutNavigation = [
  { href: "/", title: "Home" },
  { href: "/devices", title: "Devices" },
];

/**
 * Makes min-width media queries match as for a viewport of the given width.
 *
 * @param width - The viewport width in pixels.
 */
const setViewportWidth = (width: number) => {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: Number(/min-width:\s*([\d.]+)px/.exec(query)?.[1]) <= width,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

/**
 * Shows the drawer state from the dashboard context.
 *
 * @returns The drawer state as text.
 */
function DrawerState() {
  /** The dashboard state. */
  const { drawerState, viewport } = useDashboard();
  return (
    <output>
      {viewport}:{drawerState}
    </output>
  );
}

/**
 * Renders the layout at a viewport width, with the drawer state as its child.
 *
 * @param width - The viewport width in pixels.
 * @param props - Extra layout props.
 * @param theme - The theme to render in.
 */
const renderLayout = (
  width: number,
  props: Partial<DashboardLayoutProps> = {},
  theme?: ReturnType<typeof createTheme>
) => {
  setViewportWidth(width);
  renderWithProviders(
    <DashboardLayout navigation={navigation} {...props}>
      <DrawerState />
    </DashboardLayout>,
    { theme }
  );
};

/**
 * Gets the current drawer state text.
 *
 * @returns The text, e.g. `"desktop:expanded"`.
 */
const state = () => screen.getByRole("status", { hidden: true }).textContent;

/**
 * Gets the menu button.
 *
 * @returns The button.
 */
const menuButton = () =>
  screen.getByRole("button", { name: /navigation menu$/ });

describe("DashboardLayout", () => {
  it("renders the branding, navigation and children", async () => {
    renderLayout(1200, {
      branding: {
        title: "Fleet",
        logo: <svg data-testid="logo" />,
        homeUrl: "/home",
      },
    });

    expect(screen.getByRole("link", { name: "Fleet" })).toHaveAttribute(
      "href",
      "/home"
    );
    expect(screen.getByTestId("logo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    await waitFor(() => expect(state()).toBe("desktop:expanded"));
  });

  it("falls back to an App title linking home", () => {
    renderLayout(1200);

    expect(screen.getByRole("link", { name: "App" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("collapses the desktop drawer to the mini rail and back", async () => {
    renderLayout(1200);
    await waitFor(() => expect(state()).toBe("desktop:expanded"));
    expect(menuButton()).toHaveAccessibleName("Collapse navigation menu");

    await userEvent.click(menuButton());
    expect(state()).toBe("desktop:mini");
    expect(menuButton()).toHaveAccessibleName("Expand navigation menu");

    await userEvent.click(menuButton());
    expect(state()).toBe("desktop:expanded");
  });

  it("starts as the mini rail with defaultSidebarCollapsed", async () => {
    renderLayout(1200, { defaultSidebarCollapsed: true });

    await waitFor(() => expect(state()).toBe("desktop:mini"));
  });

  it("keeps the desktop drawer open without a menu button when not collapsible", async () => {
    renderLayout(1200, {
      defaultSidebarCollapsed: true,
      disableCollapsibleSidebar: true,
    });

    await waitFor(() => expect(state()).toBe("desktop:expanded"));
    expect(
      screen.queryByRole("button", { name: /navigation menu$/ })
    ).toBeNull();
  });

  it("starts collapsed on a tablet and opens from the menu button", async () => {
    renderLayout(700);
    await waitFor(() => expect(state()).toBe("tablet:collapsed"));

    await userEvent.click(menuButton());

    expect(state()).toBe("tablet:expanded");
  });

  it("keeps the collapsed tablet sidebar's links out of the tab order", async () => {
    renderLayout(700);
    await waitFor(() => expect(state()).toBe("tablet:collapsed"));
    /** The sidebar's navigation. */
    const nav = screen.getByRole("navigation", {
      name: "Main navigation",
      hidden: true,
    });
    expect(nav).toHaveAttribute("inert");

    await userEvent.click(menuButton());

    expect(nav).not.toHaveAttribute("inert");
  });

  it("leaves the desktop mini rail's links in the tab order", async () => {
    renderLayout(1200, { defaultSidebarCollapsed: true });
    await waitFor(() => expect(state()).toBe("desktop:mini"));

    expect(
      screen.getByRole("navigation", { name: "Main navigation" })
    ).not.toHaveAttribute("inert");
  });

  it("closes the mobile drawer when a link is chosen", async () => {
    renderLayout(400);
    expect(state()).toBe("mobile:collapsed");

    await userEvent.click(menuButton());
    expect(state()).toBe("mobile:expanded");
    await userEvent.click(screen.getByRole("link", { name: "Devices" }));

    await waitFor(() => expect(state()).toBe("mobile:collapsed"));
  });

  it("hides the navigation and menu button with hideNavigation", () => {
    renderLayout(1200, { hideNavigation: true });

    expect(screen.queryByRole("link", { name: "Home" })).toBeNull();
    expect(
      screen.queryByRole("button", { name: /navigation menu$/ })
    ).toBeNull();
  });

  it("renders the slots", () => {
    renderLayout(1200, {
      slots: {
        appTitle: <span>Custom title</span>,
        toolbarActions: <button type="button">Help</button>,
        sidebarHeader: <span>Sidebar header</span>,
        sidebarFooter: <span>Sidebar footer</span>,
      },
    });

    expect(screen.getByText("Custom title")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "App" })).toBeNull();
    expect(
      screen.getByRole("button", { name: "Help" }).parentElement
    ).toHaveClass(dashboardLayoutClasses.actions);
    expect(screen.getByText("Sidebar header")).toBeInTheDocument();
    expect(screen.getByText("Sidebar footer")).toBeInTheDocument();
  });

  it("passes slot props to the app bar", () => {
    renderLayout(1200, { slotProps: { appHeader: { id: "app-bar" } } });

    expect(
      document.querySelector(`.${dashboardLayoutClasses.appHeader}`)
    ).toHaveAttribute("id", "app-bar");
  });

  it("applies the viewport class", async () => {
    renderLayout(1200);

    await waitFor(() =>
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.viewportDesktop)
    );
  });

  it("exposes the drawer state on the menu button", async () => {
    renderLayout(1200);
    await waitFor(() => expect(state()).toBe("desktop:expanded"));

    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
    expect(menuButton()).toHaveAttribute(
      "aria-controls",
      document.querySelector(`.${dashboardLayoutClasses.navigationNav}`)?.id
    );
    expect(menuButton().getAttribute("aria-controls")).toBeTruthy();

    await userEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
  });

  it("renders a single title area", () => {
    renderLayout(1200);

    expect(
      document.querySelectorAll(`.${dashboardLayoutClasses.titleArea}`)
    ).toHaveLength(1);
  });

  it("wraps the children in a themable content slot", () => {
    renderLayout(1200);

    expect(
      screen.getByRole("status", { hidden: true }).parentElement
    ).toHaveClass(dashboardLayoutClasses.content);
  });

  it("names the navigation landmark", () => {
    renderLayout(1200);

    expect(
      screen.getByRole("navigation", { name: "Main navigation" })
    ).toHaveClass(dashboardLayoutClasses.navigationNav);
  });

  it("names the mobile drawer's dialog", async () => {
    renderLayout(400);

    await userEvent.click(menuButton());

    expect(
      screen.getByRole("dialog", { name: "Main navigation" })
    ).toBeInTheDocument();
  });

  it("renders the content as the main landmark", () => {
    renderLayout(1200);

    expect(screen.getByRole("main")).toHaveClass(
      dashboardLayoutClasses.content
    );
  });

  it("starts the tab order with a link that skips to the content", async () => {
    renderLayout(1200);
    /** The main content, which the skip link targets. */
    const main = screen.getByRole("main");

    await userEvent.tab();
    /** The first link in the tab order. */
    const skipLink = screen.getByRole("link", { name: "Skip to content" });
    expect(skipLink).toHaveFocus();
    expect(skipLink).toHaveClass(dashboardLayoutClasses.skipLink);
    expect(skipLink).toHaveAttribute("href", `#${main.id}`);
  });

  it("names the skip link with skipLinkText", () => {
    renderLayout(1200, { skipLinkText: "Aller au contenu" });

    expect(
      screen.getByRole("link", { name: "Aller au contenu" })
    ).toBeInTheDocument();
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();
    setViewportWidth(1200);

    renderWithProviders(
      <DashboardLayout navigation={navigation} ref={ref}>
        <p>Body</p>
      </DashboardLayout>
    );

    expect(ref.current).toHaveClass(dashboardLayoutClasses.root);
  });

  it("reads default props from the theme", async () => {
    renderLayout(
      1200,
      {},
      createTheme({
        components: {
          [dashboardLayoutName]: {
            defaultProps: { defaultSidebarCollapsed: true },
          },
        },
      })
    );

    await waitFor(() => expect(state()).toBe("desktop:mini"));
  });

  describe("appFooter", () => {
    it("renders slots.appFooter in a footer landmark across the layout", () => {
      renderLayout(1200, { slots: { appFooter: "Version 2.1.0" } });

      /** The footer. */
      const footer = screen.getByRole("contentinfo");
      expect(footer).toHaveTextContent("Version 2.1.0");
      expect(footer).toHaveClass(dashboardLayoutClasses.appFooter);
      expect(footer.previousElementSibling).toHaveClass(
        dashboardLayoutClasses.body
      );
      expect(footer.previousElementSibling).toContainElement(
        screen.getByRole("navigation", { name: "Main navigation" })
      );
    });

    it('puts the app footer beside the sidebar with appFooter="underlap"', () => {
      renderLayout(1200, {
        appFooter: "underlap",
        slots: { appFooter: "Version 2.1.0" },
      });

      expect(screen.getByRole("main").nextElementSibling).toBe(
        screen.getByRole("contentinfo")
      );
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.appFooterUnderlap);
    });

    it("renders no footer without the slot", () => {
      renderLayout(1200);

      expect(screen.queryByRole("contentinfo")).toBeNull();
    });

    it("leaves the app footer out when hidden", () => {
      renderLayout(1200, {
        appFooter: "hidden",
        slots: { appFooter: "Version 2.1.0" },
      });

      expect(screen.queryByRole("contentinfo")).toBeNull();
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.appFooterHidden);
    });

    it("divides the app footer from the content like the app header", () => {
      renderLayout(1200, { slots: { appFooter: "Version 2.1.0" } });

      expect(screen.getByRole("contentinfo")).toHaveStyle({
        borderTop: `1px solid ${createTheme().palette.divider}`,
        width: "100%",
      });
    });

    it("drops the app footer's border with the rail, like the app header's", () => {
      renderLayout(1200, {
        variant: "rail",
        slots: { appFooter: "Version 2.1.0" },
      });

      expect(screen.getByRole("contentinfo")).toHaveStyle({
        borderTopStyle: "none",
      });
    });
  });

  describe("appHeader", () => {
    /**
     * Gets the app bar.
     *
     * @returns The app bar.
     */
    const appBar = () =>
      document.querySelector(`.${dashboardLayoutClasses.appHeader}`);

    it("spans the app bar across the sidebar by default", () => {
      renderLayout(1200);

      expect(appBar()?.parentElement).toHaveClass(dashboardLayoutClasses.root);
      expect(appBar()).toHaveClass("MuiAppBar-positionAbsolute");
    });

    it("puts the app bar beside the sidebar on a desktop", () => {
      renderLayout(1200, { appHeader: "underlap" });

      expect(appBar()?.parentElement).toHaveClass(dashboardLayoutClasses.main);
      expect(appBar()).toHaveClass("MuiAppBar-positionStatic");
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.appHeaderUnderlap);
    });

    it("keeps the toolbar off the sidebar's border beside it", () => {
      renderLayout(1200, { appHeader: "underlap" });

      expect(
        getComputedStyle(
          document.querySelector(`.${dashboardLayoutClasses.toolbar}`)!
        ).marginLeft
      ).not.toMatch(/^-/);
    });

    it("leaves the app header out when hidden, with a toggle on the sidebar's edge", async () => {
      renderLayout(1200, { appHeader: "hidden" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(screen.queryByRole("banner")).toBeNull();
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.appHeaderHidden);
      expect(menuButton()).toHaveClass(dashboardLayoutClasses.railButton);

      await userEvent.click(menuButton());

      expect(state()).toBe("desktop:mini");
    });

    it("opens the mobile drawer from the edge toggle without an app header", async () => {
      renderLayout(500, { appHeader: "hidden" });
      await waitFor(() => expect(state()).toBe("mobile:collapsed"));

      expect(menuButton()).toHaveStyle({ left: "8px" });

      await userEvent.click(menuButton());

      expect(state()).toBe("mobile:expanded");
    });

    it("keeps the app bar across the mobile drawer", () => {
      renderLayout(500, { appHeader: "underlap", appFooter: "underlap" });

      expect(appBar()?.parentElement).toHaveClass(dashboardLayoutClasses.root);
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).not.toHaveClass(
        dashboardLayoutClasses.appHeaderUnderlap,
        dashboardLayoutClasses.appFooterUnderlap
      );
    });
  });

  it("sets the toolbar height variable inside nested media queries", () => {
    /** A theme whose landscape height is nested, like MUI's default. */
    const theme = createTheme({
      mixins: {
        toolbar: {
          minHeight: 56,
          "@media (min-width:0px)": {
            "@media (orientation: landscape)": { minHeight: 48 },
          },
        },
      },
    });
    renderWithProviders(
      <DashboardLayout navigation={navigation}>Content</DashboardLayout>,
      { theme }
    );

    expect(
      [...document.querySelectorAll("style")].some((style) =>
        /orientation: ?landscape\)\s*\{[^}]*--ForestDashboardLayout-toolbarHeight: ?48px/.test(
          style.textContent ?? ""
        )
      )
    ).toBe(true);
  });

  it("sets the toolbar height variable from the theme's toolbar mixin", () => {
    /** A theme with taller toolbars. */
    const theme = createTheme({
      mixins: {
        toolbar: {
          minHeight: 70,
          "@media (min-width:600px)": { minHeight: 80 },
        },
      },
    });
    setViewportWidth(1200);
    /** The rendered layout. */
    const { container } = renderWithProviders(
      <DashboardLayout navigation={navigation}>Content</DashboardLayout>,
      { theme }
    );

    expect(
      getComputedStyle(
        container.querySelector(`.${dashboardLayoutClasses.root}`)!
      ).getPropertyValue(dashboardLayoutToolbarHeightVar)
      // jsdom's window is 1024px wide, so the min-width:600px query applies.
    ).toBe("80px");
  });

  it("passes sidebarMiniLabel to the dashboard, below by default", () => {
    /**
     * Shows where the mini rail puts titles.
     *
     * @returns The mini label as text.
     */
    function MiniLabel() {
      /** The dashboard state. */
      const { miniLabel } = useDashboard();
      return <p>label:{miniLabel}</p>;
    }
    setViewportWidth(1200);
    renderWithProviders(
      <>
        <DashboardLayout navigation={navigation}>
          <MiniLabel />
        </DashboardLayout>
        <DashboardLayout navigation={navigation} sidebarMiniLabel="tooltip">
          <MiniLabel />
        </DashboardLayout>
      </>
    );

    expect(screen.getByText("label:below")).toBeInTheDocument();
    expect(screen.getByText("label:tooltip")).toBeInTheDocument();
  });

  it("passes sidebarMiniWidth and sidebarExpandedWidth to the dashboard", async () => {
    /**
     * Shows the widths from the dashboard context.
     *
     * @returns The widths as text.
     */
    function Widths() {
      /** The dashboard state. */
      const { drawerMiniWidth, drawerExpandedWidth } = useDashboard();
      return (
        <p>
          {drawerMiniWidth}/{drawerExpandedWidth}
        </p>
      );
    }
    setViewportWidth(1200);
    renderWithProviders(
      <DashboardLayout
        navigation={navigation}
        sidebarExpandedWidth={300}
        sidebarMiniWidth={72}
      >
        <Widths />
      </DashboardLayout>
    );

    expect(screen.getByText("72/300")).toBeInTheDocument();
  });

  describe("sidebarCollapsed", () => {
    it("follows the prop and reports the menu button", async () => {
      /** Receives the requested state. */
      const onSidebarCollapsedChange = vi.fn();
      setViewportWidth(1200);
      /** The rendered layout. */
      const { rerender } = renderWithProviders(
        <DashboardLayout
          navigation={navigation}
          onSidebarCollapsedChange={onSidebarCollapsedChange}
          sidebarCollapsed
        >
          <DrawerState />
        </DashboardLayout>
      );
      expect(state()).toBe("desktop:mini");

      await userEvent.click(menuButton());

      expect(onSidebarCollapsedChange).toHaveBeenCalledExactlyOnceWith(false);
      expect(state()).toBe("desktop:mini");

      rerender(
        <DashboardLayout
          navigation={navigation}
          onSidebarCollapsedChange={onSidebarCollapsedChange}
          sidebarCollapsed={false}
        >
          <DrawerState />
        </DashboardLayout>
      );
      expect(state()).toBe("desktop:expanded");
    });

    it("hides the collapsed sidebar on a tablet", () => {
      renderLayout(800, { sidebarCollapsed: true });

      expect(state()).toBe("tablet:collapsed");
    });

    it("keeps an expanded sidebar closed on a phone until it is opened", async () => {
      /** Receives the requested state. */
      const onSidebarCollapsedChange = vi.fn();
      renderLayout(400, { onSidebarCollapsedChange, sidebarCollapsed: false });
      expect(state()).toBe("mobile:collapsed");

      await userEvent.click(menuButton());

      expect(onSidebarCollapsedChange).toHaveBeenCalledExactlyOnceWith(false);
      expect(state()).toBe("mobile:expanded");
    });

    it("doesn't report a collapse when the sidebar can't collapse", async () => {
      /** Receives the requested state. */
      const onSidebarCollapsedChange = vi.fn();
      renderLayout(1200, {
        disableCollapsibleSidebar: true,
        onSidebarCollapsedChange,
        sidebarCollapsed: true,
      });

      expect(state()).toBe("desktop:expanded");
      expect(menuButton).toThrow();
      expect(onSidebarCollapsedChange).not.toHaveBeenCalled();
    });

    it("reports changes while uncontrolled too", async () => {
      /** Receives the new state. */
      const onSidebarCollapsedChange = vi.fn();
      renderLayout(1200, { onSidebarCollapsedChange });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await userEvent.click(menuButton());

      expect(onSidebarCollapsedChange).toHaveBeenCalledExactlyOnceWith(true);
      expect(state()).toBe("desktop:mini");
    });
  });

  describe("rail variant", () => {
    it("moves the menu button to the sidebar's edge, out of the app bar", async () => {
      renderLayout(1200, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(menuButton()).toHaveClass(
        dashboardLayoutClasses.menuButton,
        dashboardLayoutClasses.railButton
      );
      expect(
        screen.getByRole("banner").querySelector("button")
      ).not.toBeInTheDocument();
      expect(menuButton()).toHaveStyle({ left: "224px" });

      await userEvent.click(menuButton());

      expect(state()).toBe("desktop:mini");
      expect(menuButton()).toHaveAccessibleName("Expand navigation menu");
      expect(menuButton()).toHaveStyle({ left: "64px" });
    });

    it("puts the toggle before the navigation in the tab order", async () => {
      renderLayout(1200, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(
        menuButton().compareDocumentPosition(
          screen.getByRole("navigation", { name: "Main navigation" })
        ) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });

    it("keeps the toggle in sight while the tablet sidebar is hidden", async () => {
      renderLayout(700, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("tablet:collapsed"));

      expect(menuButton()).toHaveStyle({ left: "8px" });
    });

    it("keeps the menu button in the app bar on a phone", async () => {
      renderLayout(400, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("mobile:collapsed"));

      expect(screen.getByRole("banner")).toContainElement(menuButton());
      expect(menuButton()).not.toHaveClass(dashboardLayoutClasses.railButton);
    });

    it("renders no toggle when the desktop sidebar can't collapse", async () => {
      renderLayout(1200, { variant: "rail", disableCollapsibleSidebar: true });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(
        screen.queryByRole("button", { name: /navigation menu$/ })
      ).not.toBeInTheDocument();
    });

    it("centres the toggle on the app bar, which has no bottom border", async () => {
      renderLayout(1200, { variant: "rail", appHeader: "underlap" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      // Half the 64px desktop toolbar, less half the 32px toggle.
      expect(menuButton()).toHaveStyle({ top: "16px" });
      expect(screen.getByRole("banner")).toHaveStyle({
        borderBottomWidth: "0px",
      });
    });

    it("keeps the toolbar off the sidebar's border", async () => {
      renderLayout(1200, { variant: "rail", appHeader: "underlap" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(
        getComputedStyle(
          document.querySelector(`.${dashboardLayoutClasses.toolbar}`)!
        ).marginLeft
      ).not.toMatch(/^-/);
    });

    it("gives the sidebar's navigation the standard variant's top padding", async () => {
      renderLayout(1200, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      expect(
        screen.getByRole("navigation", { name: "Main navigation" })
      ).toHaveStyle({ paddingTop: "8px" });
    });

    it("defaults the sidebar to 240px wide, and 80px as the mini rail, in either variant", async () => {
      /**
       * Shows the widths and variant from the dashboard context.
       *
       * @returns The widths and variant as text.
       */
      function Widths() {
        /** The dashboard state. */
        const { drawerMiniWidth, drawerExpandedWidth, variant } =
          useDashboard();
        return (
          <p>
            {variant}:{drawerMiniWidth}/{drawerExpandedWidth}
          </p>
        );
      }
      setViewportWidth(1200);
      renderWithProviders(
        <>
          <DashboardLayout navigation={navigation} variant="rail">
            <Widths />
          </DashboardLayout>
          <DashboardLayout navigation={navigation}>
            <Widths />
          </DashboardLayout>
        </>
      );

      expect(screen.getByText("rail:80/240")).toBeInTheDocument();
      expect(screen.getByText("standard:80/240")).toBeInTheDocument();
      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.variantRail);
    });

    it("has the standard variant's class by default", () => {
      renderLayout(1200);

      expect(
        document.querySelector(`.${dashboardLayoutClasses.root}`)
      ).toHaveClass(dashboardLayoutClasses.variantStandard);
    });
  });

  describe("accessibility", () => {
    it("has no violations with the desktop drawer expanded", async () => {
      renderLayout(1200, {
        branding: { title: "Fleet", logo: <svg aria-hidden /> },
      });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await expectNoA11yViolations();
    });

    it("has no violations as the mini rail", async () => {
      renderLayout(1200, { defaultSidebarCollapsed: true });
      await waitFor(() => expect(state()).toBe("desktop:mini"));

      await expectNoA11yViolations();
    });

    it("has no violations with the rail variant", async () => {
      renderLayout(1200, { variant: "rail" });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await expectNoA11yViolations();
    });

    it("has no violations as the rail variant's mini rail", async () => {
      renderLayout(1200, { variant: "rail", defaultSidebarCollapsed: true });
      await waitFor(() => expect(state()).toBe("desktop:mini"));

      await expectNoA11yViolations();
    });

    it("has no violations as a mini rail with tooltip titles", async () => {
      renderLayout(1200, {
        variant: "rail",
        defaultSidebarCollapsed: true,
        sidebarMiniLabel: "tooltip",
      });
      await waitFor(() => expect(state()).toBe("desktop:mini"));

      await expectNoA11yViolations();
    });

    it("has no violations without the app header and footer", async () => {
      renderLayout(1200, {
        appHeader: "hidden",
        appFooter: "hidden",
        slots: { appFooter: "Version 2.1.0" },
      });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await expectNoA11yViolations();
    });

    it("has no violations with a footer", async () => {
      renderLayout(1200, { slots: { appFooter: "Version 2.1.0" } });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await expectNoA11yViolations();
    });

    it("has no violations with the header and footer underlapped", async () => {
      renderLayout(1200, {
        appHeader: "underlap",
        appFooter: "underlap",
        slots: { appFooter: "Version 2.1.0" },
      });
      await waitFor(() => expect(state()).toBe("desktop:expanded"));

      await expectNoA11yViolations();
    });

    it("has no violations with the mobile drawer open", async () => {
      renderLayout(400);

      await userEvent.click(menuButton());
      expect(state()).toBe("mobile:expanded");

      await expectNoA11yViolations();
    });
  });

  it("adds classes to its slots", () => {
    renderLayout(1200, { classes: { root: "mine", appHeader: "other" } });

    expect(
      document.querySelector(`.${dashboardLayoutClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${dashboardLayoutClasses.appHeader}`)
    ).toHaveClass("other");
  });
});
