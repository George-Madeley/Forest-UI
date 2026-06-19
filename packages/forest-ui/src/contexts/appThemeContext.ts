import { PaletteMode } from "@mui/material/styles";
import { createContext, Dispatch, SetStateAction } from "react";

export type AppThemeMode = PaletteMode | "system";

export interface AppThemeContext {
  themeMode: AppThemeMode;
  setThemeMode: Dispatch<SetStateAction<AppThemeMode | null>>;
  isDualTheme: boolean;
}

const appThemeContext = createContext<AppThemeContext | undefined>(undefined);

export default appThemeContext;
