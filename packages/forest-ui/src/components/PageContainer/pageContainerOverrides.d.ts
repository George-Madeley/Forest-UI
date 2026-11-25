import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PageContainerProps } from "./PageContainer";
import { PageContainerClassKey } from "./pageContainerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestPageContainer: PageContainerClassKey;
  }

  interface ComponentsPropsList {
    ForestPageContainer: Partial<PageContainerProps>;
  }

  interface Components {
    ForestPageContainer?: {
      defaultProps?: ComponentsPropsList["ForestPageContainer"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPageContainer"];
      variants?: ComponentsVariants["ForestPageContainer"];
    };
  }
}
