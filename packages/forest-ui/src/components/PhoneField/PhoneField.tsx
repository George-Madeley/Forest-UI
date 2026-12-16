"use client";

import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  ChangeEvent,
  KeyboardEvent,
  Ref,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  CountryIso2,
  defaultCountries,
  FlagImage,
  parseCountry,
  usePhoneInput,
} from "react-international-phone";

import visuallyHidden from "../../styles/visuallyHidden";
import { mergeClasses } from "../../utils/classes";
import phoneFieldClasses, {
  PhoneFieldClasses,
  phoneFieldName,
} from "./phoneFieldClasses";

/** Text of `PhoneField`, for translation. */
export interface PhoneFieldLabels {
  /** Accessible name of the country select. */
  country: string;
}

/** Default text of `PhoneField`. */
export const defaultPhoneFieldLabels: PhoneFieldLabels = {
  country: "Country",
};

/**
 * Phone field props.
 *
 * Extends {@link TextFieldProps} (minus `onChange`/`value`, which are
 * replaced with the controlled phone-specific variants) with country
 * selection and dial-code prefill behaviour.
 */
export interface PhoneFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value" | "defaultValue" | "classes" | "ref"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<PhoneFieldClasses>;
  /**
   * Callback fired when the user changes the number.
   * @param event - The change event of the number input, the change event of
   * the country select when picking a country changes the number, or the
   * keydown event of an undo (Ctrl/Cmd+Z) or redo (with Shift).
   * @param value - The entered phone number, in E.164 format, or an empty
   * string if the field has been cleared.
   */
  onChange?: (
    event:
      | ChangeEvent<HTMLInputElement>
      | SelectChangeEvent<CountryIso2>
      | KeyboardEvent<HTMLElement>,
    value: string
  ) => void;
  /**
   * The value, in E.164 format, when controlled with `onChange`. Passing the
   * prop at all, even as `undefined`, controls the field; leave it out to let
   * the field keep its own value, starting from `defaultValue`.
   */
  value?: string | undefined;
  /**
   * The starting value, in E.164 format, while uncontrolled.
   *
   * @defaultValue ""
   */
  defaultValue?: string;
  /**
   * The default selected country.
   * @default "us"
   */
  defaultCountry?: CountryIso2;
  /**
   * The custom source file location for the flags.
   */
  src?: string;
  /**
   * Disables automatically prefilling the input with the default/selected
   * country's dial code when `value` is empty.
   *
   * This is particularly useful with form libraries such as React Hook Form:
   * without this flag, an empty controlled `value` (e.g. `""`) is silently
   * rewritten to something like `"+1"` on mount/reset, which marks the form
   * as dirty even though the user made no changes.
   * @default true
   */
  disableDialCodePrefill?: boolean;
  /** Replaces the default text. */
  labels?: Partial<PhoneFieldLabels>;
  /**
   * Ref to the `<input>` element.
   */
  ref?: Ref<HTMLInputElement>;
}

/**
 * Themed wrapper around MUI's `TextField`, used as the primary phone input
 * for the `PhoneField` component.
 */
const PhoneFieldInput = styled(TextField, {
  name: phoneFieldName,
  slot: "input",
})({
  width: "100%",
});

/**
 * Themed wrapper around MUI's `Select`, used to render and control the
 * country dial-code selector inside the input's start adornment.
 */
const PhoneFieldCountrySelect = styled(Select<CountryIso2>, {
  name: phoneFieldName,
  slot: "countrySelect",
})({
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
});

/** The selected country's name and dial code, for screen readers only. */
const PhoneFieldSelectedCountry = styled("span")(visuallyHidden);

/**
 * Themed wrapper around MUI's `MenuItem`, used to render a single country
 * option within the country dial-code selector's dropdown.
 */
const PhoneFieldCountryOption = styled(MenuItem, {
  name: phoneFieldName,
  slot: "countryOption",
})({});

/**
 * A country's flag. Sized here, so the field needs no stylesheet from
 * `react-international-phone`.
 */
const PhoneFieldFlag = styled(FlagImage, {
  name: phoneFieldName,
  slot: "flag",
})({
  display: "flex",
  width: 24,
  height: 24,
  boxSizing: "border-box",
});

/**
 * Phone number field component. Wraps `react-international-phone`'s
 * `usePhoneInput` hook with a themed MUI `TextField` and country dial-code
 * `Select` adornment.
 *
 * Digits typed without a leading `+` are read as a number in the selected
 * country, without its trunk prefix. The ref points at the `<input>`.
 */
export function PhoneField(inProps: PhoneFieldProps) {
  /** Props merged with theme default props for `phoneFieldName`. */
  const themedProps = useThemeProps({ props: inProps, name: phoneFieldName });

  /** PhoneField-only props; `textFieldProps` is forwarded to the `TextField`. */
  const {
    value,
    defaultValue = "",
    onChange,
    src,
    disableDialCodePrefill = true,
    defaultCountry = "us",
    labels: labelsProp,
    ref,
    className,
    classes: classesProp,
    slotProps,
    ...textFieldProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(phoneFieldClasses, classesProp);
  /** The text, with the consumer's replacements. */
  const labels = { ...defaultPhoneFieldLabels, ...labelsProp };

  /**
   * Whether `value` controls the field, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  /**
   * The event being handled, which `usePhoneInput`'s `onChange` doesn't
   * pass on. Without one, the change came from the `value` prop, not the
   * user, and isn't reported.
   */
  const eventRef = useRef<
    | ChangeEvent<HTMLInputElement>
    | SelectChangeEvent<CountryIso2>
    | KeyboardEvent<HTMLElement>
    | null
  >(null);

  /** Formatted input state and country selection from `usePhoneInput`. */
  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      defaultCountry,
      value: controlled ? value : uncontrolledValue,
      countries: defaultCountries,
      // Prevents the library from auto-inserting the default/selected
      // country's dial code (e.g. "+1") when `value` is empty. Without
      // this, a controlled empty value is silently rewritten on
      // mount/reset, which marks consuming forms (e.g. React Hook Form)
      // as dirty even though the user made no changes.
      disableDialCodePrefill,
      /**
       * Reports the E.164 phone number to the consumer.
       *
       * @param data - Phone data emitted by `usePhoneInput`.
       */
      onChange: (data) => {
        if (!controlled) setUncontrolledValue(data.phone);
        if (eventRef.current) onChange?.(eventRef.current, data.phone);
      },
    });

  useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
    ref,
    () => inputRef.current,
    [inputRef]
  );

  /**
   * Passes typed text to `usePhoneInput`, reading digits typed without a
   * leading `+` as a national number in the selected country.
   *
   * @param event - The input change event.
   * @returns The phone number, as `usePhoneInput` reports it.
   */
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    /** The text in the input. */
    const raw = event.target.value;
    if (/^\s*\d/.test(raw)) {
      event.target.value = `+${country.dialCode}${raw.trim()}`;
    }
    eventRef.current = event;
    try {
      return handlePhoneValueChange(event);
    } finally {
      eventRef.current = null;
    }
  };

  /**
   * Holds the keydown event while `usePhoneInput`'s own listener on the input
   * handles it, so an undo or redo it makes is reported with it. React's
   * capture handler runs before listeners on the input itself.
   *
   * @param event - The keydown event.
   */
  const handleKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
    textFieldProps.onKeyDownCapture?.(event);
    eventRef.current = event;
    queueMicrotask(() => {
      if (eventRef.current === event) eventRef.current = null;
    });
  };

  /** The consumer's `input` slot props, when given as an object. */
  const inputSlotProps =
    typeof slotProps?.input === "object" ? slotProps.input : undefined;

  /**
   * Handles a country change from the dial-code `Select` dropdown.
   * @param event - The select change event containing the new country ISO2
   * code.
   */
  const handleChange = (event: SelectChangeEvent<CountryIso2>) => {
    eventRef.current = event;
    try {
      setCountry(event.target.value);
    } finally {
      eventRef.current = null;
    }
  };

  /**
   * Renders the selected country's flag inside the `Select`'s closed state,
   * with its name and dial code for screen readers, as the flag's `alt` is
   * empty.
   * @param value - The ISO2 code of the currently selected country.
   * @returns The flag image element for `value`, and the hidden text.
   */
  const handleRender = (value: CountryIso2 | undefined) => (
    <>
      <PhoneFieldFlag
        className={classes.flag}
        iso2={value}
        src={src ? `${src}/${country.iso2}.svg` : undefined}
      />
      <PhoneFieldSelectedCountry>
        {country.name} +{country.dialCode}
      </PhoneFieldSelectedCountry>
    </>
  );

  return (
    <PhoneFieldInput
      {...textFieldProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      inputRef={inputRef}
      onChange={handleInputChange}
      onKeyDownCapture={handleKeyDownCapture}
      slotProps={{
        ...slotProps,
        input: {
          ...inputSlotProps,
          startAdornment: (
            <InputAdornment
              className={classes.adornment}
              position="start"
              style={{ marginRight: "2px", marginLeft: "-8px" }}
            >
              <PhoneFieldCountrySelect
                MenuProps={{
                  slotProps: {
                    paper: {
                      sx: {
                        maxHeight: 300,
                        maxWidth: "min(360px, calc(100% - 32px))",
                      },
                    },
                  },
                  transformOrigin: {
                    vertical: "top",
                    horizontal: "left",
                  },
                }}
                className={classes.countrySelect}
                disabled={textFieldProps.disabled}
                inputProps={{ "aria-label": labels.country }}
                onChange={handleChange}
                renderValue={handleRender}
                value={country.iso2}
              >
                {defaultCountries.map((c) => {
                  /** Country tuple parsed into ISO2 code, name and dial code. */
                  const optionCountry = parseCountry(c);
                  return (
                    <PhoneFieldCountryOption
                      className={classes.countryOption}
                      key={optionCountry.iso2}
                      value={optionCountry.iso2}
                    >
                      <PhoneFieldFlag
                        className={classes.flag}
                        iso2={optionCountry.iso2}
                        src={
                          src ? `${src}/${optionCountry.iso2}.svg` : undefined
                        }
                        sx={{ mr: 1 }}
                      />
                      <Typography sx={{ mr: "8px" }}>
                        {optionCountry.name}
                      </Typography>
                      <Typography color="text.secondary">
                        +{optionCountry.dialCode}
                      </Typography>
                    </PhoneFieldCountryOption>
                  );
                })}
              </PhoneFieldCountrySelect>
            </InputAdornment>
          ),
        },
      }}
      value={inputValue}
    />
  );
}

export default PhoneField;
