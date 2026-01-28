import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { CodeProps } from "./Code";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    MuiCode: "root";
  }

  interface ComponentsPropsList {
    MuiCode: Partial<CodeProps>;
  }

  interface Components {
    MuiCode?: {
      defaultProps?: ComponentsPropsList["MuiCode"];
      styleOverrides?: ComponentsOverrides<Theme>["MuiCode"];
      variants?: ComponentsVariants["MuiCode"];
    };
  }
}
