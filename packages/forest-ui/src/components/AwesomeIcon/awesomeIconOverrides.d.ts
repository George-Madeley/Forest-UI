import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { AwesomeIconProps } from "./AwesomeIcon";
import { AwesomeIconClassKey } from "./awesomeIconClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestAwesomeIcon: AwesomeIconClassKey;
  }

  interface ComponentsPropsList {
    ForestAwesomeIcon: Partial<AwesomeIconProps>;
  }

  interface Components {
    ForestAwesomeIcon?: {
      defaultProps?: ComponentsPropsList["ForestAwesomeIcon"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestAwesomeIcon"];
      variants?: ComponentsVariants["ForestAwesomeIcon"];
    };
  }
}
