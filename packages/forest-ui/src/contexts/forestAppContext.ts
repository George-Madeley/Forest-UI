import { AppProviderProps } from "@toolpad/core/AppProvider";
import { createContext, Dispatch, SetStateAction } from "react";

export interface ForestAppContext {
  setTheme: Dispatch<SetStateAction<AppProviderProps["theme"]>>;
  setNavigation: Dispatch<SetStateAction<AppProviderProps["navigation"]>>;
}

const forestAppContext = createContext<ForestAppContext | undefined>(undefined);

export default forestAppContext;
