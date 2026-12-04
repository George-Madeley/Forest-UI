import { createTheme } from "@mui/material/styles";
import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  createTestRouter,
  render,
  renderHook,
  screen,
} from "../../../../tests/utils/render";
import useAppTheme from "../../../hooks/useAppTheme";
import useAuthentication from "../../../hooks/useAuthentication";
import useRouter from "../../../hooks/useRouter";
import useSession from "../../../hooks/useSession";
import AppProvider, { AppProviderProps } from "./AppProvider";

/**
 * Creates a wrapper that renders AppProvider with the given props.
 *
 * @param props - The provider props, without children.
 * @returns The wrapper.
 */
const providerWith = (props: Omit<AppProviderProps, "children">) =>
  /**
   * Provides the app context.
   *
   * @param wrapperProps - The children.
   * @returns The children inside the provider.
   */
  function Provider(wrapperProps: PropsWithChildren) {
    return <AppProvider {...props}>{wrapperProps.children}</AppProvider>;
  };

describe("AppProvider", () => {
  it("renders its children", () => {
    render(
      <AppProvider theme={createTheme()}>
        <p>content</p>
      </AppProvider>
    );

    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("provides the router, session, authentication and theme", () => {
    /** Router passed to the provider. */
    const router = createTestRouter({ pathname: "/devices" });
    /** Session passed to the provider. */
    const session = { user: { name: "Ada" } };
    /** Authentication passed to the provider. */
    const authentication = { signIn: vi.fn(), signOut: vi.fn() };

    /** Values read from inside the provider. */
    const { result } = renderHook(
      () => ({
        router: useRouter(),
        session: useSession(),
        authentication: useAuthentication(),
        primary: useAppTheme().palette.primary.main,
      }),
      {
        wrapper: providerWith({
          authentication,
          router,
          session,
          theme: createTheme({ palette: { primary: { main: "#123456" } } }),
        }),
      }
    );

    expect(result.current).toEqual({
      router,
      session,
      authentication,
      primary: "#123456",
    });
  });

  it("provides no session and no router by default", () => {
    /** Wrapper with only a theme. */
    const wrapper = providerWith({ theme: createTheme() });

    expect(
      renderHook(() => useSession(), { wrapper }).result.current
    ).toBeNull();
    expect(() => renderHook(() => useRouter(), { wrapper })).toThrow(
      /RouterProvider/
    );
  });
});
