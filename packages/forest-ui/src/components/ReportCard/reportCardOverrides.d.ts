import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ReportCardProps } from "./ReportCard";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestReportCard` slots for `theme.components` styling.
     */
    ForestReportCard:
      | "root"
      | "colorSuccess"
      | "colorInfo"
      | "colorWarning"
      | "colorError"
      | "fullPage"
      | "card"
      | "header"
      | "avatar"
      | "headline"
      | "content"
      | "title"
      | "message"
      | "actions";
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
