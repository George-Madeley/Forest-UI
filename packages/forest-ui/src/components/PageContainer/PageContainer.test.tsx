import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { LayoutNavigation, NavigationPageItem } from "../../types/navigation";
import PageContainer from "./PageContainer";
import pageContainerClasses, {
  pageContainerName,
} from "./pageContainerClasses";

/** A navigation tree with a nested dynamic page. */
const navigation: LayoutNavigation = [
  { href: "/", title: "Home" },
  {
    href: "/devices",
    title: "Devices",
    icon: <svg data-testid="devices-icon" />,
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

/** Four breadcrumbs, for the collapsing tests. */
const crumbs: NavigationPageItem[] = [
  { href: "/a", title: "A" },
  { href: "/a/b", title: "B" },
  { href: "/a/b/c", title: "C" },
  { href: "/a/b/c/d", title: "D" },
];

/**
 * Renders the container at a pathname.
 *
 * @param pathname - The current pathname.
 * @param props - Extra container props.
 */
const renderAt = (
  pathname: string,
  props: Partial<Parameters<typeof PageContainer>[0]> = {}
) =>
  renderWithProviders(
    <PageContainer navigation={navigation} {...props}>
      <p>Body</p>
    </PageContainer>,
    { router: { pathname } }
  );

/**
 * Gets the breadcrumb link texts.
 *
 * @returns The texts.
 */
const breadcrumbTexts = () =>
  screen.queryAllByRole("link").map((link) => link.textContent);

describe("PageContainer", () => {
  it("takes the title and breadcrumbs from the active page", () => {
    renderAt("/devices/42");

    expect(screen.getByRole("heading", { name: "Device 42" })).toHaveClass(
      pageContainerClasses.title
    );
    expect(breadcrumbTexts()).toEqual(["Devices", "Device 42"]);
    expect(screen.getByRole("link", { name: "Device 42" })).toHaveAttribute(
      "href",
      "/devices/42"
    );
  });

  it("renders the title as the page's h1", () => {
    renderAt("/devices/42");

    expect(
      screen.getByRole("heading", { level: 1, name: "Device 42" })
    ).toBeInTheDocument();
  });

  it("names the breadcrumb landmark", () => {
    renderAt("/devices/42");

    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" })
    ).toBeInTheDocument();
  });

  it("renders the title as titleComponent", () => {
    renderAt("/devices/42", { titleComponent: "h2" });

    expect(
      screen.getByRole("heading", { level: 2, name: "Device 42" })
    ).toHaveClass(pageContainerClasses.title);
  });

  it("renders the children in the body", () => {
    renderAt("/");

    expect(screen.getByText("Body").parentElement).toHaveClass(
      pageContainerClasses.body
    );
  });

  it("prefers an explicit title and breadcrumbs", () => {
    renderAt("/devices/42", { title: "Custom", breadcrumbs: crumbs });

    expect(screen.getByRole("heading", { name: "Custom" })).toBeInTheDocument();
    expect(breadcrumbTexts()).toEqual(["A", "B", "C", "D"]);
  });

  it("renders no heading without a title", () => {
    renderAt("/unknown");

    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("hides the title, breadcrumbs, last breadcrumb and icons on request", () => {
    /** The rendered container. */
    const { unmount } = renderAt("/devices/42", {
      hideTitle: true,
      hideBreadcrumbs: true,
    });
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();
    unmount();

    renderAt("/devices/42", { hideLastBreadcrumb: true, hideIcons: true });
    expect(breadcrumbTexts()).toEqual(["Devices"]);
    expect(screen.queryByTestId("devices-icon")).toBeNull();
  });

  it("renders no breadcrumb landmark when no breadcrumb is visible", () => {
    /** The rendered container. */
    const { unmount } = renderAt("/unknown");
    expect(screen.queryByRole("navigation")).toBeNull();
    unmount();

    renderAt("/devices", { hideLastBreadcrumb: true });
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("shows breadcrumb icons by default", () => {
    renderAt("/devices");

    expect(screen.getByRole("link", { name: "Devices" })).toContainElement(
      screen.getAllByTestId("devices-icon")[0]
    );
  });

  it("collapses leading breadcrumbs beyond the limit, and expands them", async () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 2 });
    expect(breadcrumbTexts()).toEqual(["C", "D"]);

    /** The button that expands the collapsed breadcrumbs. */
    const expand = screen.getByRole("button", { name: "Show all breadcrumbs" });
    expect(expand).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(expand);
    expect(breadcrumbTexts()).toEqual(["A", "B", "C", "D"]);
    expect(expand).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(expand);
    expect(breadcrumbTexts()).toEqual(["C", "D"]);
  });

  it("shows no expand button within the limit", () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 4 });

    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders the toolbar slot inside the header's toolbar", () => {
    renderAt("/", { slots: { toolbar: <button type="button">Add</button> } });
    /** The element wrapping the toolbar content. */
    const toolbar = screen.getByRole("button", { name: "Add" }).parentElement;

    expect(toolbar).toHaveClass(pageContainerClasses.toolbar);
    expect(toolbar?.parentElement).toHaveClass(pageContainerClasses.header);
  });

  it("passes slotProps.content to the content wrapper", () => {
    renderAt("/", { slotProps: { content: { id: "page-content" } } });

    expect(document.getElementById("page-content")).toHaveClass(
      pageContainerClasses.content
    );
  });

  it("keeps the body class next to slotProps.body.className", () => {
    renderAt("/", { slotProps: { body: { className: "mine" } } });

    expect(screen.getByText("Body").parentElement).toHaveClass(
      pageContainerClasses.body,
      "mine"
    );
  });

  it("marks the last breadcrumb as the current page", () => {
    renderAt("/", { breadcrumbs: crumbs });
    /** The breadcrumb links. */
    const links = screen.getAllByRole("link");

    expect(links.at(-1)).toHaveAttribute("aria-current", "page");
    expect(links[0]).not.toHaveAttribute("aria-current");
  });

  it("counts only visible breadcrumbs against the limit", () => {
    renderAt("/", {
      breadcrumbs: crumbs,
      breadcrumbLimit: 3,
      hideLastBreadcrumb: true,
    });

    expect(breadcrumbTexts()).toEqual(["A", "B", "C"]);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("passes props to the body", () => {
    renderAt("/", { slotProps: { body: { id: "page-body" } } });

    expect(screen.getByText("Body").parentElement).toHaveAttribute(
      "id",
      "page-body"
    );
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<PageContainer navigation={navigation} ref={ref} />);

    expect(ref.current).toHaveClass(pageContainerClasses.root);
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<PageContainer navigation={navigation} title="T" />, {
      theme: createTheme({
        components: {
          [pageContainerName]: { defaultProps: { hideTitle: true } },
        },
      }),
    });

    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("shows the active page's icon in the title", () => {
    renderAt("/devices");

    /** The title icon wrapper. */
    const icon = screen
      .getByRole("heading", { name: "Devices" })
      .querySelector(`.${pageContainerClasses.titleIcon}`);
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon?.querySelector("[data-testid=devices-icon]")).not.toBeNull();
  });

  it("leaves the icon out with hideTitleIcon, or when the page has none", () => {
    /** Unmounts the first render. */
    const { unmount } = renderAt("/devices", { hideTitleIcon: true });
    expect(
      document.querySelector(`.${pageContainerClasses.titleIcon}`)
    ).toBeNull();
    unmount();

    renderAt("/devices/42");
    expect(
      document.querySelector(`.${pageContainerClasses.titleIcon}`)
    ).toBeNull();
  });

  it("takes the icon from explicit breadcrumbs", () => {
    renderAt("/devices", {
      breadcrumbs: [
        { href: "/", title: "Home" },
        {
          href: "/sites",
          title: "Sites",
          icon: <svg data-testid="sites-icon" />,
        },
      ],
    });

    expect(
      document.querySelector(
        `.${pageContainerClasses.titleIcon} [data-testid=sites-icon]`
      )
    ).not.toBeNull();
  });

  it("links the back button to the parent page", () => {
    renderAt("/devices/42", { backButton: true });

    expect(
      screen.getByRole("link", { name: "Back to Devices" })
    ).toHaveAttribute("href", "/devices");
    expect(screen.getByRole("link", { name: "Back to Devices" })).toHaveClass(
      pageContainerClasses.backButton
    );
  });

  it("shows the icon instead of a back button on a top-level page", () => {
    renderAt("/devices", { backButton: true });

    expect(screen.queryByRole("link", { name: /^Back to/ })).toBeNull();
    expect(
      document.querySelector(`.${pageContainerClasses.titleIcon}`)
    ).not.toBeNull();
  });

  it("takes the back button's icon and props from slots", () => {
    renderAt("/devices/42", {
      backButton: true,
      slots: { toolbar: null, backIcon: <svg data-testid="up-icon" /> },
      slotProps: { backButton: { "aria-label": "Up" } },
    });

    expect(screen.getByRole("link", { name: "Up" })).toContainElement(
      screen.getByTestId("up-icon")
    );
  });

  it("adds classes to its slots", () => {
    renderAt("/devices/42", { classes: { root: "mine", title: "other" } });

    expect(document.querySelector(`.${pageContainerClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${pageContainerClasses.title}`)
    ).toHaveClass("other");
  });
});

describe("PageContainer accessibility", () => {
  it("has no violations with a title and breadcrumbs", async () => {
    renderAt("/devices/42");

    await expectNoA11yViolations();
  });

  it("has no violations with collapsed breadcrumbs", async () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 2 });

    await expectNoA11yViolations();
  });

  it("has no violations with expanded breadcrumbs", async () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 2 });
    await userEvent.click(
      screen.getByRole("button", { name: "Show all breadcrumbs" })
    );

    await expectNoA11yViolations();
  });

  it("has no violations with a title icon", async () => {
    renderAt("/devices");

    await expectNoA11yViolations();
  });

  it("has no violations with a back button", async () => {
    renderAt("/devices/42", { backButton: true });

    await expectNoA11yViolations();
  });
});
