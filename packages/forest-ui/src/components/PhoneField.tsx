"use client";

/**
 * To render this component correctly, you will need to import or link to the
 * following css file:
 * import "react-international-phone/style.css";
 */

import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  CountryIso2,
  defaultCountries,
  FlagImage,
  parseCountry,
  usePhoneInput,
} from "react-international-phone";

/**
 * Phone field props
 */
interface PhoneFieldProps extends Omit<TextFieldProps, "onChange" | "value"> {
  /**
   * The on change callback
   * @param value - The entered phone number
   */
  onChange: (value: string) => void;
  /**
   * The controlled value
   */
  value: string | undefined;
  /**
   * Teh default selected country. Default "us"
   */
  defaultCountry?: CountryIso2;
  /**
   * The custom source file location for the flags
   */
  src?: string;
}

/**
 * Phone number field component
 */
export default function PhoneField(props: PhoneFieldProps) {
  const { value, onChange, src, ...textFieldProps } = props;

  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      defaultCountry: props.defaultCountry ?? "us",
      value: value,
      countries: defaultCountries,
      onChange: (data) => {
        // Check if the input value is empty without the country code
        const phoneValue = data.phone
          .replace(`+${data.country.dialCode}`, "")
          .trim();
        onChange(phoneValue ? data.phone : "");
      },
    });

  const handleChange = (event: SelectChangeEvent<CountryIso2>) => {
    setCountry(event.target.value);
  };

  const handleRender = (value: CountryIso2 | undefined) => (
    <FlagImage
      iso2={value}
      src={src ? `${src}/${country.iso2}.svg` : undefined}
      style={{ display: "flex", width: "25px" }}
    />
  );

  return (
    <TextField
      {...textFieldProps}
      inputRef={inputRef}
      onChange={handlePhoneValueChange}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment
              position="start"
              style={{ marginRight: "2px", marginLeft: "-8px" }}
            >
              <Select
                MenuProps={{
                  style: {
                    height: "300px",
                    width: "360px",
                    top: "10px",
                    left: "-34px",
                  },
                  transformOrigin: {
                    vertical: "top",
                    horizontal: "left",
                  },
                }}
                disabled={textFieldProps.disabled}
                onChange={handleChange}
                renderValue={handleRender}
                sx={{
                  width: "max-content",
                  // Remove default outline (display only on focus)
                  fieldset: {
                    display: "none",
                  },
                  '&.Mui-focused:has(div[aria-expanded="false"])': {
                    fieldset: {
                      display: "block",
                    },
                  },
                  // Update default spacing
                  ".MuiSelect-select": {
                    padding: "8px",
                    paddingRight: "24px !important",
                  },
                  svg: {
                    right: 0,
                  },
                }}
                value={country.iso2}
              >
                {defaultCountries.map((c) => {
                  const country = parseCountry(c);
                  return (
                    <MenuItem key={country.iso2} value={country.iso2}>
                      <FlagImage
                        iso2={country.iso2}
                        src={src ? `${src}/${country.iso2}.svg` : undefined}
                        style={{ marginRight: "8px", width: "25px" }}
                      />
                      <Typography sx={{ mr: "8px" }}>{country.name}</Typography>
                      <Typography color="gray">+{country.dialCode}</Typography>
                    </MenuItem>
                  );
                })}
              </Select>
            </InputAdornment>
          ),
        },
      }}
      value={inputValue}
    />
  );
}
