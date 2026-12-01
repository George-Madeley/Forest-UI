"use client";

import { Theme, useTheme } from "@mui/material/styles";
import { useContext } from "react";

import appThemeContext from "../../contexts/appThemeContext";

/**
 * Returns the current MUI theme merged with the app theme mode state.
 *
 * @typeParam T - The theme type.
 * @returns The theme combined with the {@link appThemeContext} values.
 * @throws If called outside an `AppThemeProvider`.
 */
export default function useAppTheme<T = Theme>() {
  /** App theme mode state. */
  const ctx = useContext(appThemeContext);
  /** Current MUI theme. */
  const theme = useTheme<T>();

  if (ctx === undefined)
    throw new Error(
      "`useAppTheme()` can only be used in a child component of the `AppThemeProvider`"
    );

  return {
    ...ctx,
    ...theme,
  };
}
