import { ReactElement } from "react";
import { vi } from "vitest";

import {
  createTestRouter as createStubRouter,
  renderWithProviders as renderInProviders,
  RenderWithProvidersOptions,
} from "../../src/testing/renderWithProviders";
import { Router } from "../../src/types/router";

export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";

/**
 * Creates a stub {@link Router} whose `navigate` is a mock.
 *
 * @param overrides - Fields to replace on the stub.
 * @returns The router.
 */
export function createTestRouter(overrides: Partial<Router> = {}): Router {
  return createStubRouter({ navigate: vi.fn(), ...overrides });
}

/**
 * Renders `ui` inside an MUI theme and a stub router whose `navigate` is a
 * mock.
 *
 * @param ui - The element to render.
 * @param options - {@link RenderWithProvidersOptions}
 * @returns The Testing Library render result.
 */
export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {}
) {
  return renderInProviders(ui, {
    ...options,
    router: createTestRouter(options.router),
  });
}
