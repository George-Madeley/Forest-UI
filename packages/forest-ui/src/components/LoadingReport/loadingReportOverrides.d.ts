import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { LoadingReportProps } from "./LoadingReport";
import { LoadingReportClassKey } from "./loadingReportClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestLoadingReport` slots for `theme.components` styling.
     */
    ForestLoadingReport: LoadingReportClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `LoadingReport` component via
     * `theme.components.ForestLoadingReport.defaultProps`.
     */
    ForestLoadingReport: Partial<LoadingReportProps>;
  }

  interface Components {
    ForestLoadingReport?: {
      defaultProps?: ComponentsPropsList["ForestLoadingReport"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestLoadingReport"];
      variants?: ComponentsVariants["ForestLoadingReport"];
    };
  }
}
