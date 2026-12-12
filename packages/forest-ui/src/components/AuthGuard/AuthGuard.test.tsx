import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  createTestRouter,
  renderWithProviders,
  screen,
} from "../../../tests/utils/render";
import AuthGuard, { getAuthRedirect, getAuthReturnPath } from "./AuthGuard";
import authGuardClasses, { authGuardName } from "./authGuardClasses";

/**
 * Renders a guarded page at `/devices?page=2`.
 *
 * @param isAuthenticated - Whether the user is signed in, or `undefined`.
 * @param props - Other props of the guard.
 * @returns The router's `navigate` and the render result.
 */
const renderGuard = (
  isAuthenticated: boolean | undefined,
  props: Partial<Parameters<typeof AuthGuard>[0]> = {}
) => {
  /** The stub router. */
  const router = createTestRouter({
    pathname: "/devices",
    searchParams: new URLSearchParams("page=2"),
  });
  return {
    navigate: router.navigate,
    ...renderWithProviders(
      <AuthGuard isAuthenticated={isAuthenticated} {...props}>
        <p>Devices</p>
      </AuthGuard>,
      { router }
    ),
  };
};

describe("AuthGuard", () => {
  it("shows a spinner while signing in is checked", () => {
    /** The router's navigation. */
    const { navigate } = renderGuard(undefined);

    expect(
      screen.getByRole("progressbar", { name: "Checking sign-in" })
    ).toHaveClass(authGuardClasses.progress);
    expect(screen.queryByText("Devices")).not.toBeInTheDocument();
    expect(navigate).not.toHaveBeenCalled();
  });

  it("shows the given fallback", () => {
    renderGuard(undefined, { fallback: <p>Loading…</p> });
    expect(screen.getByText("Loading…")).toBeInTheDocument();
  });

  it("renders nothing for a null fallback", () => {
    /** The rendered container. */
    const { container } = renderGuard(undefined, { fallback: null });

    expect(container).toBeEmptyDOMElement();
  });

  it("shows the children to a signed-in user", () => {
    /** The router's navigation. */
    const { navigate } = renderGuard(true);

    expect(screen.getByText("Devices")).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(navigate).not.toHaveBeenCalled();
  });

  it("replaces the page with the sign-in page, remembering it", () => {
    /** The router's navigation. */
    const { navigate } = renderGuard(false);

    expect(navigate).toHaveBeenCalledExactlyOnceWith(
      "/login?redirect=%2Fdevices%3Fpage%3D2",
      { history: "replace" }
    );
    expect(screen.queryByText("Devices")).not.toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("uses the given sign-in page and parameter", () => {
    /** The router's navigation. */
    const { navigate } = renderGuard(false, {
      redirectTo: "/auth/login",
      returnParam: "next",
    });

    expect(navigate).toHaveBeenCalledWith(
      "/auth/login?next=%2Fdevices%3Fpage%3D2",
      { history: "replace" }
    );
  });

  it("can leave the page out", () => {
    /** The router's navigation. */
    const { navigate } = renderGuard(false, { returnParam: null });

    expect(navigate).toHaveBeenCalledWith("/login", { history: "replace" });
  });

  it("redirects once the check finds the user signed out", () => {
    /** The router's navigation. */
    const { navigate, rerender } = renderGuard(undefined);
    expect(navigate).not.toHaveBeenCalled();

    rerender(
      <AuthGuard isAuthenticated={false}>
        <p>Devices</p>
      </AuthGuard>
    );

    expect(navigate).toHaveBeenCalledOnce();
  });

  it("reads default props from the theme", () => {
    /** The stub router. */
    const router = createTestRouter({ navigate: vi.fn() });
    renderWithProviders(<AuthGuard isAuthenticated={false} />, {
      router,
      theme: createTheme({
        components: {
          [authGuardName]: { defaultProps: { redirectTo: "/sign-in" } },
        },
      }),
    });

    expect(router.navigate).toHaveBeenCalledWith("/sign-in?redirect=%2F", {
      history: "replace",
    });
  });

  it("names its default fallback with its classes", () => {
    renderGuard(undefined);

    expect(screen.getByRole("progressbar").parentElement).toHaveClass(
      authGuardClasses.fallback
    );
  });

  it("adds classes to its slots", () => {
    renderGuard(undefined, {
      classes: { fallback: "mine", progress: "other" },
    });

    expect(document.querySelector(`.${authGuardClasses.fallback}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${authGuardClasses.progress}`)).toHaveClass(
      "other"
    );
  });
});

describe("getAuthRedirect", () => {
  it("joins the parameter to an existing query, before the hash", () => {
    expect(getAuthRedirect("/login?lang=en#form", "redirect", "/a b")).toBe(
      "/login?lang=en&redirect=%2Fa%20b#form"
    );
  });
});

describe("getAuthReturnPath", () => {
  it("reads the page from the query", () => {
    expect(
      getAuthReturnPath(new URLSearchParams("redirect=%2Fdevices%3Fpage%3D2"))
    ).toBe("/devices?page=2");
    expect(
      getAuthReturnPath(new URLSearchParams("next=/map"), {
        returnParam: "next",
      })
    ).toBe("/map");
  });

  it("falls back without a page", () => {
    expect(getAuthReturnPath(new URLSearchParams())).toBe("/");
    expect(
      getAuthReturnPath(new URLSearchParams(), { fallback: "/home" })
    ).toBe("/home");
  });

  it("refuses pages on other sites", () => {
    for (const path of [
      "https://evil.example",
      "//evil.example",
      "/\\evil.example",
      "javascript:alert(1)",
    ]) {
      expect(getAuthReturnPath(new URLSearchParams({ redirect: path }))).toBe(
        "/"
      );
    }
  });
});

describe("AuthGuard accessibility", () => {
  it("has no violations while checking", async () => {
    renderGuard(undefined);

    await expectNoA11yViolations();
  });

  it("has no violations when signed in", async () => {
    renderGuard(true);

    await expectNoA11yViolations();
  });
});
