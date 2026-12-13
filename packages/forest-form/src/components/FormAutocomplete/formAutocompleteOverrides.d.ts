import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormAutocompleteProps } from "./FormAutocomplete";
import { FormAutocompleteClassKey } from "./formAutocompleteClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormAutocomplete: FormAutocompleteClassKey;
  }

  interface ComponentsPropsList {
    ForestFormAutocomplete: Partial<FormAutocompleteProps<unknown>>;
  }

  interface Components {
    ForestFormAutocomplete?: {
      defaultProps?: ComponentsPropsList["ForestFormAutocomplete"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormAutocomplete"];
      variants?: ComponentsVariants["ForestFormAutocomplete"];
    };
  }
}
