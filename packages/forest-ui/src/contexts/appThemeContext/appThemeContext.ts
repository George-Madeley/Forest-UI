"use client";

import { PaletteMode } from "@mui/material/styles";
import { createContext, Dispatch, SetStateAction } from "react";

/**
 * Theme mode selectable by the user. `"system"` follows the OS/browser preference.
 */
export type AppThemeMode = PaletteMode | "system";

/**
 * App theme state exposed via {@link appThemeContext}.
 */
export interface AppThemeContext {
  /**
   * The active theme mode, always `"light"` or `"dark"`: `"system"` is resolved from `prefers-color-scheme`.
   */
  themeMode: AppThemeMode;
  /**
   * Sets the theme mode. Passing `null` resets it to `"system"`.
   */
  setThemeMode: Dispatch<SetStateAction<AppThemeMode | null>>;
  /**
   * Whether the theme defines more than one colour scheme.
   */
  isDualTheme: boolean;
}

/**
 * Holds the app theme state. `undefined` outside an `AppThemeProvider`, so consumers can detect a missing provider.
 */
const appThemeContext = createContext<AppThemeContext | undefined>(undefined);

export default appThemeContext;
