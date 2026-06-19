import { Theme, useTheme } from "@mui/material/styles";
import { useContext } from "react";

import appThemeContext from "../contexts/appThemeContext";

export default function useAppTheme<T = Theme>() {
  const ctx = useContext(appThemeContext);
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
