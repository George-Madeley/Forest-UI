import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ReportCardProps } from "./ReportCard";
import { ReportCardClassKey } from "./reportCardClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestReportCard` slots for `theme.components` styling.
     */
    ForestReportCard: ReportCardClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `ReportCard` component via
     * `theme.components.ForestReportCard.defaultProps`.
     */
    ForestReportCard: Partial<ReportCardProps>;
  }

  interface Components {
    ForestReportCard?: {
      defaultProps?: ComponentsPropsList["ForestReportCard"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestReportCard"];
      variants?: ComponentsVariants["ForestReportCard"];
    };
  }
}
