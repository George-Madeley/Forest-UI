import { createTheme } from "@mui/material/styles";
import { NextRouter, useRouter as useNextRouter } from "next/router.js";
import { createRef, PropsWithChildren, Ref } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderHook, screen } from "../../../../tests/utils/render";
import useRouter from "../../../hooks/useRouter";
import NextAppProviderPages from "./NextAppProviderPages";

vi.mock("next/router.js", () => ({ useRouter: vi.fn() }));

vi.mock("next/link.js", () => ({
  /**
   * Renders the link's target and replace flag for inspection.
   *
   * @param props - The link props.
   * @returns An anchor.
   */
  default: (
    props: PropsWithChildren<{
      href: string;
      replace?: boolean;
      ref?: Ref<HTMLAnchorElement>;
    }>
  ) => (
    <a data-replace={String(props.replace)} href={props.href} ref={props.ref}>
      {props.children}
    </a>
  ),
}));

/** A complete Pages Router with mocked methods, at /devices/42?tab=logs. */
const nextRouter = {
  route: "/devices/[id]",
  pathname: "/devices/[id]",
  query: { id: "42", tab: "logs", ids: ["1", "2"] },
  asPath: "/devices/42?tab=logs",
  basePath: "",
  isLocaleDomain: false,
  push: vi.fn(),
  replace: vi.fn(),
  reload: vi.fn(),
  back: vi.fn(),
  forward: vi.fn(),
  prefetch: vi.fn(),
  beforePopState: vi.fn(),
  events: { on: vi.fn(), off: vi.fn(), emit: vi.fn() },
  isFallback: false,
  isReady: true,
  isPreview: false,
} satisfies NextRouter;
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
    <NextAppProviderPages theme={createTheme()}>
      <SettingsLink />
      {props.children}
    </NextAppProviderPages>
  );
  return renderHook(() => useRouter(), { wrapper }).result;
};

/** The rendered router. */
let result: ReturnType<typeof renderRouter>;

describe("NextAppProviderPages", () => {
  beforeEach(() => {
    vi.mocked(useNextRouter).mockReturnValue(nextRouter);
    result = renderRouter();
  });

  it("takes the pathname from asPath without its query string", () => {
    expect(result.current.pathname).toBe("/devices/42");
  });

  it("turns the query into search params, repeating array values", () => {
    expect(result.current.searchParams.get("tab")).toBe("logs");
    expect(result.current.searchParams.getAll("ids")).toEqual(["1", "2"]);
  });

  it("navigate pushes by default and replaces when asked", () => {
    result.current.navigate("/a");
    result.current.navigate("/b", { history: "replace" });

    expect(nextRouter.push).toHaveBeenCalledWith("/a");
    expect(nextRouter.replace).toHaveBeenCalledWith("/b");
  });

  it("navigate rejects an unknown history option", () => {
    expect(() =>
      result.current.navigate("/x", { history: "sideways" as "push" })
    ).toThrow(/Invalid history option/);
  });

  it("renders links with the target and replace flag", () => {
    /** The rendered link. */
    const link = screen.getByRole("link", { name: "Settings" });
    expect(link).toHaveAttribute("href", "/settings");
    expect(link).toHaveAttribute("data-replace", "true");
  });

  it("forwards the ref to the link", () => {
    expect(linkRef.current).toBe(
      screen.getByRole("link", { name: "Settings" })
    );
  });
});
