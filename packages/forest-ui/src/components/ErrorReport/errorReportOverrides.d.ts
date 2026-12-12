import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ErrorReportProps } from "./ErrorReport";
import { ErrorReportClassKey } from "./errorReportClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestErrorReport` slots for `theme.components` styling.
     */
    ForestErrorReport: ErrorReportClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `ErrorReport` component via
     * `theme.components.ForestErrorReport.defaultProps`.
     */
    ForestErrorReport: Partial<ErrorReportProps>;
  }

  interface Components {
    ForestErrorReport?: {
      defaultProps?: ComponentsPropsList["ForestErrorReport"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestErrorReport"];
      variants?: ComponentsVariants["ForestErrorReport"];
    };
  }
}
