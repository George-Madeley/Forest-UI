"use client";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { Theme } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, forwardRef, useState } from "react";
import zxcvbn, { ZXCVBNScore } from "zxcvbn";

/**
 * Password field props
 */
type PasswordFieldProps = TextFieldProps & {
  /**
   * Show the password strength marks. Useful for new passwords. Strength rating
   * provided by `zxcvbn`
   */
  showStrength?: boolean;
  /**
   * THe initial visibility of the password. If true, the password is rendered
   * as text
   */
  initialVisibility?: boolean;
  /**
   * On change event fired when visibility is changed
   * @param visibility - THe new visibility of the password field
   */
  onVisibilityChange?: (visibility: boolean) => void;
};

/**
 * Password field component which provides visibility toggle and password
 * strength rating
 */
const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordFieldRef(props, ref) {
    const {
      showStrength,
      helperText,
      initialVisibility,
      onVisibilityChange,
      ...textFieldProps
    } = props;

    /**
     * toggle the password visibility
     */
    const [showPassword, setShowPassword] = useState<boolean>(
      initialVisibility ?? false
    );

    /**
     * password strength
     */
    const [passwordStrength, setPasswordStrength] = useState<ZXCVBNScore>(
      zxcvbn(String(textFieldProps.value ?? "")).score
    );

    /**
     * Handle password changes
     * @param event - The onChange event from the text field.
     */
    const handleChange = (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setPasswordStrength(zxcvbn(event.target.value).score);
      if (props.onChange) {
        props.onChange(event);
      }
    };

    /**
     * handles visibility change
     */
    const handleVisibilityChange = () => {
      setShowPassword((prev) => {
        onVisibilityChange?.(!prev);
        return !prev;
      });
    };

    /**
     * Get the associated color for the given value
     * @param theme - The MUI theme to get the color from
     * @param value - The zxcvbn score
     */
    const getColor = (theme: Theme, value: ZXCVBNScore) => {
      switch (value) {
        case 1:
          return theme.palette.error.main;
          break;
        case 2:
          return "orange";
          break;
        case 3:
          return theme.palette.warning.main;
          break;
        case 4:
          return theme.palette.success.main;
          break;
        default:
          return theme.palette.grey[500];
          break;
      }
    };

    /**
     * Helper text ID
     */
    const helperTextId =
      helperText && props.id ? `${props.id}-helper-text` : undefined;

    return (
      <TextField
        ref={ref}
        {...textFieldProps}
        helperText={
          <>
            {showStrength && (
              <Grid columns={4} container sx={{ width: "100%" }}>
                {([1, 2, 3, 4] as ZXCVBNScore[]).map(
                  (value: ZXCVBNScore, index: number) => (
                    <Grid
                      key={index}
                      size="grow"
                      sx={{
                        ml: "2px",
                        mr: "2px",
                        borderRadius: "1000000px",
                        height: "6px",
                        backgroundColor: (theme) =>
                          passwordStrength === 0 || passwordStrength >= value
                            ? getColor(theme, passwordStrength)
                            : theme.palette.grey[600],
                      }}
                    />
                  )
                )}
              </Grid>
            )}
            {helperText && (
              <FormHelperText id={helperTextId}>{helperText}</FormHelperText>
            )}
          </>
        }
        onChange={handleChange}
        slotProps={{
          input: {
            autoComplete: "new-password",
            role: "presentation",
            endAdornment: (
              <InputAdornment position="end">
                <IconButton edge="end" onClick={handleVisibilityChange}>
                  {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "&>.MuiFormHelperText-root": {
            width: "100%",
            m: 0,
          },
          "& *:-webkit-autofill": {
            WebkitBoxShadow: (theme) =>
              `0 0 0 1000px ${theme.palette.primary.dark} inset !important`,
            color: "white !important",
          },
          pb: showStrength ? "8px" : "unset",
          // This prevents Microsoft Edge from adding their own password
          // visibility toggle
          "& *::-ms-reveal": {
            display: "none !important",
          },
          "& *::-ms-clear": {
            display: "none !important",
          },
        }}
        type={showPassword ? "text" : "password"}
      />
    );
  }
);

export default PasswordField;
