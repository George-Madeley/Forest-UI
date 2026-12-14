import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { OtpFieldProps } from "./OtpField";
import { OtpFieldClassKey } from "./otpFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestOtpField` slots for `theme.components` styling.
     */
    ForestOtpField: OtpFieldClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `OtpField` component via
     * `theme.components.ForestOtpField.defaultProps`.
     */
    ForestOtpField: Partial<OtpFieldProps>;
  }

  interface Components {
    ForestOtpField?: {
      defaultProps?: ComponentsPropsList["ForestOtpField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestOtpField"];
      variants?: ComponentsVariants["ForestOtpField"];
    };
  }
}
