import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormRatingProps } from "./FormRating";
import { FormRatingClassKey } from "./formRatingClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormRating: FormRatingClassKey;
  }

  interface ComponentsPropsList {
    ForestFormRating: Partial<FormRatingProps>;
  }

  interface Components {
    ForestFormRating?: {
      defaultProps?: ComponentsPropsList["ForestFormRating"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormRating"];
      variants?: ComponentsVariants["ForestFormRating"];
    };
  }
}
