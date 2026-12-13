import { createTheme } from "@mui/material/styles";
import { createRef, PropsWithChildren } from "react";
import { MemoryRouter, useNavigationType } from "react-router";
import { describe, expect, it } from "vitest";

import {
  act,
  renderHook,
  screen,
  userEvent,
} from "../../../../tests/utils/render";
import useRouter from "../../../hooks/useRouter";
import ReactRouterAppProvider from "./ReactRouterAppProvider";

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
 * Renders the router and navigation type inside the provider, in a memory
 * router at the given URL, alongside a link through the adapter.
 *
 * @param url - The initial URL.
 * @returns The render result.
 */
const renderAt = (url: string) => {
  /**
   * Provides the memory router and the adapter.
   *
   * @param props - The children.
   * @returns The children inside both providers.
   */
  const wrapper = (props: PropsWithChildren) => (
    <MemoryRouter initialEntries={[url]}>
      <ReactRouterAppProvider theme={createTheme()}>
        <SettingsLink />
        {props.children}
      </ReactRouterAppProvider>
    </MemoryRouter>
  );
  return renderHook(
    () => ({ router: useRouter(), navigationType: useNavigationType() }),
    { wrapper }
  );
};

describe("ReactRouterAppProvider", () => {
  it("exposes the pathname and search params", () => {
    /** The router. */
    const { router } = renderAt("/devices?tab=logs").result.current;

    expect(router.pathname).toBe("/devices");
    expect(router.searchParams.get("tab")).toBe("logs");
  });

  it.each([
    [undefined, "PUSH"],
    ["push", "PUSH"],
    ["replace", "REPLACE"],
  ] as const)("navigate with history %s does a %s", (history, type) => {
    /** The rendered hook. */
    const { result } = renderAt("/");

    act(() => {
      result.current.router.navigate(
        "/devices",
        history ? { history } : undefined
      );
    });

    expect(result.current.router.pathname).toBe("/devices");
    expect(result.current.navigationType).toBe(type);
  });

  it("navigate rejects an unknown history option", () => {
    /** The router. */
    const { router } = renderAt("/").result.current;

    expect(() =>
      router.navigate("/x", { history: "sideways" as "push" })
    ).toThrow(/Invalid history option/);
  });

  it("renders links that navigate through the router", async () => {
    /** The rendered hook. */
    const { result } = renderAt("/");

    await userEvent.click(screen.getByRole("link", { name: "Settings" }));

    expect(result.current.router.pathname).toBe("/settings");
    expect(result.current.navigationType).toBe("REPLACE");
  });

  it("forwards the ref to the link", () => {
    renderAt("/");

    expect(linkRef.current).toBe(
      screen.getByRole("link", { name: "Settings" })
    );
  });
});
