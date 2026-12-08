import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ErrorStatusProps } from "./ErrorStatus";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestErrorStatus` slots for `theme.components` styling.
     */
    ForestErrorStatus:
      | "root"
      | "card"
      | "header"
      | "avatar"
      | "code"
      | "content"
      | "title"
      | "message"
      | "actions"
      | "details";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `ErrorStatus` component via
     * `theme.components.ForestErrorStatus.defaultProps`.
     */
    ForestErrorStatus: Partial<ErrorStatusProps>;
  }

  interface Components {
    ForestErrorStatus?: {
      defaultProps?: ComponentsPropsList["ForestErrorStatus"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestErrorStatus"];
      variants?: ComponentsVariants["ForestErrorStatus"];
    };
  }
}
