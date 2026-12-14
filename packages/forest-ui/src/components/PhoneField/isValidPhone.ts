import {
  CountryData,
  defaultCountries,
  getActiveFormattingMask,
  guessCountryByPartialPhoneNumber,
  ParsedCountry,
} from "react-international-phone";

/**
 * Options of {@link isValidPhone}.
 */
export interface IsValidPhoneOptions {
  /**
   * The countries a number can belong to.
   * @default defaultCountries from `react-international-phone`
   */
  countries?: CountryData[];
  /**
   * Checks the number exactly, in place of the length check, e.g. with
   * `google-libphonenumber`'s `isValidNumber`. Only called for a number with
   * a known country's dial code. A number it throws for, as a parser may for
   * a partial number, is invalid.
   * @param phone - The number in E.164 form, e.g. `+447700900123`.
   * @param country - The country its dial code belongs to.
   * @returns Whether the number is valid.
   */
  validate?: (phone: string, country: ParsedCountry) => boolean;
}

/** Most digits in an E.164 number, dial code included. */
const maxDigits = 15;

/**
 * Checks a phone number, such as `PhoneField` reports, without loading a
 * numbering-plan library: it must start with a known country's dial code and
 * have as many digits as that country's format in `PhoneField`, or 4 to 15
 * digits in all for a country without a format.
 *
 * The length check suits countries whose numbers have one length, such as
 * the UK or the US. Where lengths vary (e.g. Germany), pass `validate` with
 * a full library such as `google-libphonenumber`.
 *
 * @param phone - The number, in E.164 form or with spaces and punctuation.
 * @param options - See {@link IsValidPhoneOptions}.
 * @param options.countries - The countries a number can belong to.
 * @param options.validate - An exact check that replaces the length check.
 * @returns Whether the number is valid.
 *
 * @example
 * ```ts
 * isValidPhone("+447700900123"); // true
 * isValidPhone("+44770090012"); // false
 * ```
 */
export default function isValidPhone(
  phone: string,
  { countries = defaultCountries, validate }: IsValidPhoneOptions = {}
): boolean {
  /** The number's digits. */
  const digits = phone.replace(/\D/g, "");
  if (!phone.trim().startsWith("+") || digits.length > maxDigits) return false;
  /** The number in E.164 form. */
  const e164 = `+${digits}`;
  /** The country whose dial code the number starts with. */
  const { country, fullDialCodeMatch } = guessCountryByPartialPhoneNumber({
    phone: e164,
    countries,
  });
  if (!country || !fullDialCodeMatch) return false;
  if (validate) {
    try {
      return validate(e164, country);
    } catch {
      return false;
    }
  }
  /** The digits after the dial code. */
  const national = digits.slice(country.dialCode.length);
  /** The country's format for this number; empty when it has none. */
  const mask = getActiveFormattingMask({
    phone: e164,
    country,
    defaultMask: "",
  });
  /** Digits the format holds. */
  const required = mask.split(".").length - 1;
  return required > 0
    ? national.length === required
    : national.length > 0 && digits.length >= 4;
}
