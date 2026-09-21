import "../overrides";

import { Entry } from "../types/utility";

/**
 * Enum value type
 */
export type EnumValue = number | string;

/**
 * Enum type. A string as the key and the number or string as the value
 */
export type EnumType<TValue extends EnumValue = EnumValue> = Record<
  string,
  TValue
>;

/**
 * An object containing an enum key and value and the generated label
 */
export interface EnumDetails<TValue extends EnumValue = EnumValue> {
  /**
   * Generated enum label
   */
  label: string;
  /**
   * The enum value
   */
  value: TValue;
  /**
   * The enum key
   */
  key: string;
}

/**
 * Enum Label type. Can be index by and enums key or value. Returns the enums
 * key, value, and formatted label.
 */
export type EnumLabel<TValue extends EnumValue = EnumValue> = Record<
  TValue,
  EnumDetails<TValue>
>;

/**
 * Overwrite of part of a generated label
 */
export interface Replacements {
  /**
   * The string to search for
   */
  search: string | RegExp;
  /**
   * The string to replace the `search` string with
   */
  replacement: string | ((substring: string) => string);
}

/**
 * Overwrite of a whole generated label, found by its enum value
 */
export type Overwrites<TValue extends EnumValue = EnumValue> = Partial<
  Record<TValue, string>
>;

/**
 * Options for the `toLabel` function
 */
interface ToLabelOptions {
  /**
   * strings(s) to remove from `value`
   */
  remove?: (string | RegExp)[];
  /**
   * list of search strings and their replacements
   */
  replacements?: Replacements[];
  /**
   * Additional Units
   */
  additionalUnits?: Record<string, string>;
  /**
   * word separator
   */
  separator?: string;
}

/**
 * Options for the `getEnumLabel` function
 */
interface GetEnumLabelOptions<TValue extends EnumValue> extends ToLabelOptions {
  overwrites?: Overwrites<TValue>;
}

/**
 * Creates the functions to format strings.
 * @param overwrites - Define any formatting overwrites. This is useful
 * from acronyms that need to be capitalized.
 * @param units - Define a list of units to watch for. If any passed in string
 * is suffixed with a unit define in this record, it will be extracted and
 * returned
 * @returns Three functions for formatting:
 * - `toLabel` for general formatting of a given string.
 * - `getEnumLabel` formats an enum-object returning a new object contains each
 *    key-value key, value, and formatted label. Can be index my the enum value
 * - `getEnumLabelsByGroup` return a list of enum details of a given enum
 *    filtered by a specified grouping defined by `group` and `map`
 */
export default function createFormatLabel(
  defaultOptions: {
    replacements?: Replacements[];
    units?: Record<string, string>;
  } = {}
) {
  /**
   * Converts the given string `value` to a label into title-case.
   *
   * @param value - The string to turn into a label
   * @param options - formatting options for the label
   * @returns the label
   */
  const toLabel = (
    value: string,
    options: ToLabelOptions = {}
  ): { label: string; unit: string } => {
    const { replacements = [], separator = " ", remove = [] } = options;

    let label: string = value;

    remove.forEach((search) => (label = label.replace(search, "")));

    label = label
      .replace(/([a-z\d])([A-Z])/g, "$1" + separator + "$2")
      .replace(/([a-z])([A-Z\d])/g, "$1" + separator + "$2")
      .replace(/([A-Z]+)([A-Z][a-z\d]+)/g, "$1" + separator + "$2")
      .toLowerCase();

    label = label
      .toLowerCase()
      .replace(/^[-_]*(.)/, (_, c) => c.toUpperCase())
      .replace(/[-_]+(.)/g, (_, c) => " " + c.toUpperCase());

    const split = label.split(" ");
    let unit = split[split.length - 1];
    const additionalUnits = options.additionalUnits ?? {};
    const combinedUnits = { ...defaultOptions.units, ...additionalUnits };
    if (Object.keys(combinedUnits).includes(unit.toLowerCase())) {
      split.pop();
      label = split.join(" ");
      unit = combinedUnits[unit.toLowerCase()];
    } else {
      unit = "";
    }

    label = label.toTitleCase();

    [...(defaultOptions.replacements ?? []), ...replacements].forEach(
      ({ search, replacement }) => {
        // A type error is caused without the IF statement. I do not know why
        // given the same code is being called
        if (typeof replacement === "function")
          label = label.replace(search, replacement);
        else label = label.replace(search, replacement);
      }
    );

    return { label, unit };
  };

  /**
   * Creates an object where each values is an object consisting of a label and
   * value for the given key.
   *
   * @param object - The object to get the labels from
   */
  const getEnumLabel = <TEnum extends EnumType>(
    object: TEnum,
    options: GetEnumLabelOptions<TEnum[keyof TEnum]> = {}
  ): EnumLabel<TEnum[keyof TEnum]> => {
    const overwrites: Overwrites<TEnum[keyof TEnum]> = options.overwrites ?? {};
    return Object.explicitEntries(object).reduce(
      (
        acc: EnumLabel<TEnum[keyof TEnum]>,
        [key, value]: Entry<TEnum>
      ): EnumLabel<TEnum[keyof TEnum]> => {
        if (overwrites[value]) {
          return {
            ...acc,
            [value]: {
              label: overwrites[value],
              key,
              value,
            },
          };
        }
        const { label, unit } = toLabel(String(key), options);
        return {
          ...acc,
          [value]: {
            label: label + " " + unit,
            key,
            value,
          },
        };
      },
      {} as EnumLabel<TEnum[keyof TEnum]>
    );
  };

  /**
   * Return a list of enum details of a given enum filtered by a specified
   * grouping defined by `group` and `map`.
   *
   * @param object - The object to get the enum details from
   * @param group - The group to filter by
   * @param map - The map defining the group relationship
   * @param options - Label conversion options
   * @returns The enum details of the given enum filtered by the specified group
   */
  const getEnumLabelsByGroup = <GEnum extends EnumType, TEnum extends EnumType>(
    object: TEnum,
    group: GEnum[keyof GEnum],
    map: Map<TEnum[keyof TEnum], GEnum[keyof GEnum]>,
    options: ToLabelOptions = {}
  ): EnumDetails<TEnum[keyof TEnum]>[] => {
    const tLabels = getEnumLabel(object, options);
    const enumDetails: EnumDetails<TEnum[keyof TEnum]>[] = [];

    map.forEach((g: GEnum[keyof GEnum], t: TEnum[keyof TEnum]) => {
      if (g === group) {
        enumDetails.push(tLabels[t]);
      }
    });
    return enumDetails;
  };

  return {
    toLabel,
    getEnumLabel,
    getEnumLabelsByGroup,
  } as const;
}
