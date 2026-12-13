import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumAutocompleteProps } from "./FormEnumAutocomplete";
import { FormEnumAutocompleteClassKey } from "./formEnumAutocompleteClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumAutocomplete: FormEnumAutocompleteClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumAutocomplete: Partial<FormEnumAutocompleteProps>;
  }

  interface Components {
    ForestFormEnumAutocomplete?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumAutocomplete"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumAutocomplete"];
      variants?: ComponentsVariants["ForestFormEnumAutocomplete"];
    };
  }
}
