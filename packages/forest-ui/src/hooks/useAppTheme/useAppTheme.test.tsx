import { createTheme, ThemeProvider } from "@mui/material/styles";
import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import appThemeContext, {
  AppThemeContext,
} from "../../contexts/appThemeContext";
import useAppTheme from "./useAppTheme";

describe("useAppTheme", () => {
  it("throws outside the AppThemeProvider", () => {
    expect(() => renderHook(() => useAppTheme())).toThrow(/AppThemeProvider/);
  });

  it("merges the theme-mode controls into the MUI theme", () => {
    /** The provided theme-mode controls. */
    const controls = {
      themeMode: "dark",
      setThemeMode: vi.fn(),
      isDualTheme: true,
    } satisfies AppThemeContext;
    /** The MUI theme. */
    const theme = createTheme({ palette: { primary: { main: "#123456" } } });

    /**
     * Provides the theme and the theme-mode controls.
     *
     * @param props - The children.
     * @returns The children inside both providers.
     */
    const wrapper = (props: PropsWithChildren) => (
      <ThemeProvider theme={theme}>
        <appThemeContext.Provider value={controls}>
          {props.children}
        </appThemeContext.Provider>
      </ThemeProvider>
    );

    /** The hook's result. */
    const result = renderHook(() => useAppTheme(), { wrapper }).result.current;

    expect(result).toMatchObject(controls);
    expect(result.palette.primary.main).toBe("#123456");
  });
});
