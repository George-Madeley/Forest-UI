import { createTheme } from "@mui/material/styles";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime.js";
import {
  usePathname,
  useRouter as useNextRouter,
  useSearchParams,
} from "next/navigation.js";
import { createRef, PropsWithChildren, Ref } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderHook, screen, waitFor } from "../../../../tests/utils/render";
import useRouter from "../../../hooks/useRouter";
import NextAppProviderApp from "./NextAppProviderApp";

vi.mock("next/navigation.js", () => ({
  usePathname: vi.fn(),
  useRouter: vi.fn(),
  useSearchParams: vi.fn(),
}));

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

/** A complete App Router instance with mocked methods. */
const nextRouter = {
  back: vi.fn(),
  forward: vi.fn(),
  refresh: vi.fn(),
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
  bfcacheId: "test",
} satisfies AppRouterInstance;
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
    <NextAppProviderApp theme={createTheme()}>
      <SettingsLink />
      {props.children}
    </NextAppProviderApp>
  );
  return renderHook(() => useRouter(), { wrapper }).result;
};

/** The rendered router. */
let result: ReturnType<typeof renderRouter>;

describe("NextAppProviderApp", () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/devices");
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("tab=logs") as ReturnType<typeof useSearchParams>
    );
    vi.mocked(useNextRouter).mockReturnValue(nextRouter);
    result = renderRouter();
  });

  it("exposes the pathname and, after mounting, the search params", async () => {
    expect(result.current.pathname).toBe("/devices");
    await waitFor(() =>
      expect(result.current.searchParams.get("tab")).toBe("logs")
    );
  });

  it("navigate pushes by default and replaces when asked", () => {
    result.current.navigate("/a");
    result.current.navigate("/b", { history: "push" });
    result.current.navigate("/c", { history: "replace" });

    expect(nextRouter.push.mock.calls).toEqual([["/a"], ["/b"]]);
    expect(nextRouter.replace).toHaveBeenCalledWith("/c");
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
