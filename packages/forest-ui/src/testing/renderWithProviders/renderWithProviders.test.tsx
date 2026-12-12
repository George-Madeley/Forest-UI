import fs from "node:fs";
import path from "node:path";

import { createTheme, useTheme } from "@mui/material/styles";
import { screen } from "@testing-library/react";
import { createContext, PropsWithChildren, useContext } from "react";
import { describe, expect, it, vi } from "vitest";

import packageJson from "../../../package.json";
import useRouter from "../../hooks/useRouter";
import { createTestRouter, renderWithProviders } from "./renderWithProviders";

/** A context for the app's own provider in the `wrapper` test. */
const AppContext = createContext("none");

/**
 * Shows the router's path and the theme's primary colour.
 *
 * @returns The values as text.
 */
function Probe() {
  /** The provided router. */
  const router = useRouter();
  /** The provided theme. */
  const theme = useTheme();
  /** The app's context value. */
  const app = useContext(AppContext);
  return (
    <>
      <p>{router.pathname}</p>
      <p>{theme.palette.primary.main}</p>
      <p>{app}</p>
      <button onClick={() => router.navigate("/next")} type="button">
        Go
      </button>
    </>
  );
}

describe("createTestRouter", () => {
  it("defaults to `/` with a no-op navigate", () => {
    /** The stub router. */
    const router = createTestRouter();

    expect(router.pathname).toBe("/");
    expect(router.searchParams.toString()).toBe("");
    expect(() => router.navigate("/x")).not.toThrow();
  });

  it("applies overrides", () => {
    expect(createTestRouter({ pathname: "/devices" }).pathname).toBe(
      "/devices"
    );
  });
});

describe("renderWithProviders", () => {
  it("renders inside the default theme and a stub router", () => {
    renderWithProviders(<Probe />);

    expect(screen.getByText("/")).toBeInTheDocument();
    expect(
      screen.getByText(createTheme().palette.primary.main)
    ).toBeInTheDocument();
  });

  it("uses the given router fields and theme", () => {
    /** Mock navigate. */
    const navigate = vi.fn();
    /** Custom theme. */
    const theme = createTheme({ palette: { primary: { main: "#123456" } } });
    renderWithProviders(<Probe />, {
      router: { pathname: "/devices", navigate },
      theme,
    });

    expect(screen.getByText("/devices")).toBeInTheDocument();
    expect(screen.getByText("#123456")).toBeInTheDocument();
    screen.getByRole("button", { name: "Go" }).click();
    expect(navigate).toHaveBeenCalledWith("/next");
  });

  it("renders the wrapper inside the providers", () => {
    /**
     * Provides the app context.
     *
     * @param props - The children.
     * @returns The provider.
     */
    function Wrapper(props: PropsWithChildren) {
      /** The router, to check the wrapper is inside it. */
      const router = useRouter();
      return (
        <AppContext.Provider value={`app at ${router.pathname}`}>
          {props.children}
        </AppContext.Provider>
      );
    }
    renderWithProviders(<Probe />, { wrapper: Wrapper });

    expect(screen.getByText("app at /")).toBeInTheDocument();
  });
});

describe("testing", () => {
  it("is left out of the root barrel", () => {
    expect(
      fs.readFileSync(path.join(import.meta.dirname, "../../index.ts"), "utf8")
    ).not.toContain("testing");
  });

  it("declares @testing-library/react as an optional peer", () => {
    expect(packageJson.peerDependencies).toHaveProperty(
      "@testing-library/react"
    );
    expect(packageJson.peerDependenciesMeta["@testing-library/react"]).toEqual({
      optional: true,
    });
  });
});
