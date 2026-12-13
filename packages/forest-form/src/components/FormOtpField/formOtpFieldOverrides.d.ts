import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormOtpFieldProps } from "./FormOtpField";
import { FormOtpFieldClassKey } from "./formOtpFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormOtpField: FormOtpFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormOtpField: Partial<FormOtpFieldProps>;
  }

  interface Components {
    ForestFormOtpField?: {
      defaultProps?: ComponentsPropsList["ForestFormOtpField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormOtpField"];
      variants?: ComponentsVariants["ForestFormOtpField"];
    };
  }
}
