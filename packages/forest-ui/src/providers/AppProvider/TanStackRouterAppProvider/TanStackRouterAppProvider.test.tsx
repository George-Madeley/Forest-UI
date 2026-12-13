import { createTheme } from "@mui/material/styles";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { createRef, PropsWithChildren, Ref } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderHook, screen } from "../../../../tests/utils/render";
import useRouter from "../../../hooks/useRouter";
import TanStackRouterAppProvider from "./TanStackRouterAppProvider";

vi.mock("@tanstack/react-router", () => ({
  useLocation: vi.fn(),
  useNavigate: vi.fn(),
  /**
   * Renders the link's target and replace flag for inspection.
   *
   * @param props - The link props.
   * @returns An anchor.
   */
  Link: (
    props: PropsWithChildren<{
      to: string;
      replace?: boolean;
      ref?: Ref<HTMLAnchorElement>;
    }>
  ) => (
    <a data-replace={String(props.replace)} href={props.to} ref={props.ref}>
      {props.children}
    </a>
  ),
}));

/** The navigate function returned by the mocked useNavigate. */
const navigate = vi.fn();
/** Ref to the link `SettingsLink` renders. */
const linkRef = createRef<HTMLAnchorElement>();

/**
 * Renders a replacing link to /settings through the adapter's Link.
 *
 * @returns The link.
 */
function SettingsLink() {
  /** The adapter's link component. */
  const { Link } = useRouter();
  if (!Link) throw new Error("The adapter provides no Link");
  return (
    <Link history="replace" href="/settings" ref={linkRef}>
      Settings
    </Link>
  );
}

/**
 * Renders the adapter with a link, and returns its router.
 *
 * @returns The router.
 */
const renderRouter = () => {
  /**
   * Provides the adapter.
   *
   * @param props - The children.
   * @returns The children inside the adapter.
   */
  const wrapper = (props: PropsWithChildren) => (
    <TanStackRouterAppProvider theme={createTheme()}>
      <SettingsLink />
      {props.children}
    </TanStackRouterAppProvider>
  );
  return renderHook(() => useRouter(), { wrapper }).result;
};

/**
 * Mocks the location, then renders the adapter.
 *
 * @param search - The parsed search object TanStack Router provides.
 * @returns The router.
 */
const renderWithSearch = (search: Record<string, unknown>) => {
  vi.mocked(useLocation).mockReturnValue({
    pathname: "/devices",
    search,
  } as ReturnType<typeof useLocation>);
  return renderRouter().current;
};

describe("TanStackRouterAppProvider", () => {
  beforeEach(() => {
    vi.mocked(useNavigate).mockReturnValue(navigate);
  });

  it("exposes the pathname", () => {
    /** The router. */
    const router = renderWithSearch({});

    expect(router.pathname).toBe("/devices");
  });

  it("keeps string search values and re-serialises the others as JSON", () => {
    /** The router. */
    const router = renderWithSearch({
      tab: "logs",
      page: 2,
      filter: { a: 1 },
      on: true,
    });

    expect(Object.fromEntries(router.searchParams)).toEqual({
      tab: "logs",
      page: "2",
      filter: '{"a":1}',
      on: "true",
    });
  });

  it.each([
    [undefined, false],
    ["push", false],
    ["replace", true],
  ] as const)(
    "navigate with history %s passes replace %s",
    (history, replace) => {
      /** The router. */
      const router = renderWithSearch({});

      router.navigate("/x", history ? { history } : undefined);

      expect(navigate).toHaveBeenCalledWith(
        replace ? { to: "/x", replace: true } : { to: "/x" }
      );
    }
  );

  it("navigate rejects an unknown history option", () => {
    /** The router. */
    const router = renderWithSearch({});

    expect(() =>
      router.navigate("/x", { history: "sideways" as "push" })
    ).toThrow(/Invalid history option/);
  });

  it("renders links with the target and replace flag", () => {
    renderWithSearch({});

    /** The rendered link. */
    const link = screen.getByRole("link", { name: "Settings" });
    expect(link).toHaveAttribute("href", "/settings");
    expect(link).toHaveAttribute("data-replace", "true");
  });

  it("forwards the ref to the link", () => {
    renderWithSearch({});

    expect(linkRef.current).toBe(
      screen.getByRole("link", { name: "Settings" })
    );
  });
});
