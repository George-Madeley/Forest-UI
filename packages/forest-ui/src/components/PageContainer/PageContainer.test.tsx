import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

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

  it("shows breadcrumb icons by default", () => {
    renderAt("/devices");

    expect(screen.getByTestId("devices-icon")).toBeInTheDocument();
  });

  it("collapses leading breadcrumbs beyond the limit, and expands them", async () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 2 });
    expect(breadcrumbTexts()).toEqual(["C", "D"]);

    await userEvent.click(screen.getByRole("button", { name: "..." }));
    expect(breadcrumbTexts()).toEqual(["A", "B", "C", "D"]);

    await userEvent.click(screen.getByRole("button", { name: "..." }));
    expect(breadcrumbTexts()).toEqual(["C", "D"]);
  });

  it("shows no expand button within the limit", () => {
    renderAt("/", { breadcrumbs: crumbs, breadcrumbLimit: 4 });

    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders the toolbar slot in the header", () => {
    renderAt("/", { slots: { toolbar: <button type="button">Add</button> } });

    expect(
      screen.getByRole("button", { name: "Add" }).parentElement
    ).toHaveClass(pageContainerClasses.header);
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
});
