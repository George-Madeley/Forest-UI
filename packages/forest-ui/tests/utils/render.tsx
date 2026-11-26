import { createTheme, Theme, ThemeProvider } from "@mui/material/styles";
import { render, RenderOptions } from "@testing-library/react";
import { PropsWithChildren, ReactElement } from "react";
import { vi } from "vitest";

import RouterProvider from "../../src/providers/RouterProvider";
import { Router } from "../../src/types/router";

export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";

/** Options for {@link renderWithProviders}. */
export interface RenderWithProvidersOptions extends Omit<
  RenderOptions,
  "wrapper"
> {
  /** Router overrides; a stub router at `/` is used otherwise. */
  router?: Partial<Router>;
  /** Theme to render in; the default MUI theme otherwise. */
  theme?: Theme;
}

/**
 * Creates a stub {@link Router} whose `navigate` is a mock.
 *
 * @param overrides - Fields to replace on the stub.
 * @returns The router.
 */
export function createTestRouter(overrides: Partial<Router> = {}): Router {
  return {
    pathname: "/",
    searchParams: new URLSearchParams(),
    navigate: vi.fn(),
    ...overrides,
  };
}

/**
 * Renders `ui` inside an MUI theme and a stub router.
 *
 * @param ui - The element to render.
 * @param options - {@link RenderWithProvidersOptions}
 * @returns The Testing Library render result.
 */
export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {}
) {
  /** Router and theme overrides, and the options passed through to `render`. */
  const { router, theme = createTheme(), ...renderOptions } = options;
  /** Stub router, with `options.router` applied. */
  const testRouter = createTestRouter(router);

  /**
   * Wraps the rendered tree in the test providers.
   *
   * @param props - The children to wrap.
   * @returns The wrapped children.
   */
  function Wrapper(props: PropsWithChildren) {
    return (
      <ThemeProvider theme={theme}>
        <RouterProvider router={testRouter}>{props.children}</RouterProvider>
      </ThemeProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}
