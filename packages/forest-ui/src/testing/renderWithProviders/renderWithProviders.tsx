import { createTheme, Theme, ThemeProvider } from "@mui/material/styles";
import { render, RenderOptions } from "@testing-library/react";
import { ComponentType, PropsWithChildren, ReactElement } from "react";

import RouterProvider from "../../providers/RouterProvider";
import { Router } from "../../types/router";

/**
 * Options of {@link renderWithProviders}: those of Testing Library's `render`,
 * plus the router and theme to render in.
 */
export interface RenderWithProvidersOptions extends RenderOptions {
  /**
   * Fields to replace on the stub router, e.g. `{ navigate: vi.fn() }` to
   * assert on navigation.
   * @default A router at `/` with no search params, whose `navigate` does nothing.
   */
  router?: Partial<Router>;
  /**
   * The MUI theme to render in.
   * @default createTheme()
   */
  theme?: Theme;
  /**
   * A wrapper for the app's own providers, rendered inside the theme and the
   * router, so it can use both.
   */
  wrapper?: ComponentType<PropsWithChildren>;
}

/**
 * Creates a stub {@link Router}, for the `RouterProvider` that `@forest/ui`'s
 * components such as `Link` read.
 *
 * @param overrides - Fields to replace on the stub.
 * @returns A router at `/` with no search params, whose `navigate` does
 * nothing, with `overrides` applied.
 */
export function createTestRouter(overrides: Partial<Router> = {}): Router {
  return {
    pathname: "/",
    searchParams: new URLSearchParams(),
    /** Does nothing. */
    navigate: () => {},
    ...overrides,
  };
}

/**
 * Renders `ui` with Testing Library inside an MUI theme and a stub router, as
 * `@forest/ui`'s components expect. Needs the optional peer
 * `@testing-library/react`, and works with any test runner.
 *
 * @example
 * ```tsx
 * const navigate = vi.fn();
 * renderWithProviders(<Link href="/devices">Devices</Link>, {
 *   router: { navigate },
 * });
 * ```
 *
 * @param ui - The element to render.
 * @param options - See {@link RenderWithProvidersOptions}.
 * @returns The Testing Library render result.
 */
export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {}
) {
  /** Router, theme and wrapper, and the options passed through to `render`. */
  const {
    router,
    theme = createTheme(),
    wrapper: Inner,
    ...renderOptions
  } = options;
  /** Stub router, with `options.router` applied. */
  const testRouter = createTestRouter(router);

  /**
   * Wraps the rendered tree in the providers.
   *
   * @param props - The children to wrap.
   * @returns The wrapped children.
   */
  function Wrapper(props: PropsWithChildren) {
    return (
      <ThemeProvider theme={theme}>
        <RouterProvider router={testRouter}>
          {Inner ? <Inner>{props.children}</Inner> : props.children}
        </RouterProvider>
      </ThemeProvider>
    );
  }

  return render(ui, { ...renderOptions, wrapper: Wrapper });
}

export default renderWithProviders;
